/**
 * Client behavior: strict mode on every call path, raw bodies on decode errors, redaction,
 * per-key attempts, CSV reroutes, deadlines, hooks, owner-scoped caching, key states, access lookups, typed pagers,
 * batch failure lists, the test kit, helpers and `.env` loading. Requirement ids are in the test names.
 */
import { afterEach, describe, expect, test } from 'bun:test';
import { inspect } from 'node:util';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  ApiError, CancelledError, DeadlineExceededError, DecodeError, EnvConfigError, HttpError, NoUsableKeysError, PlannerError, SdkError, TimeoutError, TransportError, ValidationError, AccessLevelError,
  errorKind, DataRequestOptions, ExecutionOptions, MemoryCache, DEFAULT_CACHE_TTL_MS, RequestExecutor, TornClient, TornSdk, runtimeV1Fallback, retryAfterMs,
  operations, operation, operationForPath, requiredAccess, paginatedOperationIds, Pagers, SPEC_OVERRIDES, OperationPager,
  tornUrls, tctNow, nextTctMidnight, msUntilTctMidnight, parseDotenv, readDotenv, runtimeEnvWithDotenv, RuntimeEnvConfig, redactedConfig, defaultExecutorConfig,
  decodeManualModel, DEFAULT_PER_IP_PER_MINUTE,
} from '../src/index.ts';
import { MockTransport, VirtualScheduler, mockSdk, mockClient, jsonResponse, tornError, fixtureResponse, networkErrorResponse, loadFixture, loadJsonFixture } from '../src/testing.ts';
import type { HttpTransport, TransportRequest } from '../src/transport.ts';
import type { ErrorEvent, JsonValue, RequestEvent, RetryEvent } from '../src/types.ts';
import type { GetMyAttacksResponse } from '../src/generated/models.ts';
import { sampleSchema } from '../tools/schema-samples.ts';
import { schemas } from '../src/generated/schema-data.ts';

const SECRET = 'SECRETKEY1234567';
const OTHER = 'OTHERKEY76543210';
const profile = { profile: { id: 1, name: 'Test', level: 10, gender: 'Male', status: { description: 'Okay', details: null, state: 'Okay', color: 'green', until: null } } };
const outputs = (value: unknown): string[] => [JSON.stringify(value) ?? '', inspect(value, { depth: 10 }), String(value), `${value}`];
async function rejection<E>(promise: Promise<unknown>): Promise<E> { return promise.then(() => { throw new Error('expected a rejection'); }, (error: unknown) => error as E); }
const keyInfo = (owner: number, type = 'Full Access') => jsonResponse({ info: { user: { id: owner, faction_id: null, company_id: null }, access: { level: 4, type, faction: false, company: false, log: { custom_permissions: false, available: [] } } } });

describe('strict mode on every call path (manual facade models included)', () => {
  test('manual facade helper: undeclared property is kept by default and rejected by a strict client', async () => {
    const tolerant = mockSdk([jsonResponse({ timestamp: 5, brand_new: 1 })]);
    expect((await tolerant.sdk.torn().timestamp()).timestamp).toBe(5);
    const strict = mockSdk([jsonResponse({ timestamp: 5, brand_new: 1 })], { config: { validation: 'strict' } });
    const error = await rejection<DecodeError>(strict.sdk.torn().timestamp());
    expect(error).toBeInstanceOf(DecodeError);
    expect(error.jsonPath).toBe('$.brand_new');
    expect(error.message).toContain('unknown property');
  });
  test('nested generated models inside manual models use the same mode', () => {
    const value = { donator_status: 'Brand new status' } as unknown as JsonValue;
    expect(() => decodeManualModel('UserProfile', value)).not.toThrow();
    expect(() => decodeManualModel('UserProfile', value, { mode: 'strict' })).toThrow(DecodeError);
  });
  test('typed batches with manual selections are strict too', async () => {
    const strict = mockSdk([jsonResponse({ timestamp: 5, brand_new: 1 })], { config: { validation: 'strict' } });
    await expect(strict.sdk.torn().select(['timestamp'])).rejects.toBeInstanceOf(DecodeError);
  });
  test('TORN_VALIDATION=strict is the client-wide default', () => {
    expect(RuntimeEnvConfig.fromEnv({ TORN_API_KEY: SECRET, TORN_VALIDATION: 'strict' }).executorConfig.validation).toBe('strict');
    expect(() => RuntimeEnvConfig.fromEnv({ TORN_API_KEY: SECRET, TORN_VALIDATION: 'loose' })).toThrow('TORN_VALIDATION');
  });
});

describe('raw bodies on decode errors', () => {
  test('a non-JSON 2xx body is kept verbatim on DecodeError.rawBody (excerpt redacted)', async () => {
    const body = '<html>maintenance key=ABCDEFGH12345678</html>';
    const { client } = mockSdk([{ status: 200, body }]);
    const error = await rejection<DecodeError>(client.get('/user/basic'));
    expect(error).toBeInstanceOf(DecodeError);
    expect(error.rawBody).toBe(body);
    expect(error.excerpt).not.toContain('ABCDEFGH12345678');
    expect(Object.keys(error)).not.toContain('rawText');
    expect(JSON.stringify(error)).not.toContain('</html>');
  });
  test('manual-model decode errors carry the excerpt of the offending value', () => {
    const error = (() => { try { decodeManualModel('TornTimestampBundle', { timestamp: 'soon' }); } catch (caught) { return caught as DecodeError; } throw new Error('no error'); })();
    expect(error.jsonPath).toBe('$.timestamp');
    expect(error.excerpt).toBe('"soon"');
    expect(error.raw).toEqual({ timestamp: 'soon' });
  });
});

describe('redaction of every key-holding type (DataRequestOptions, ExecutionOptions, proxies, test-kit records)', () => {
  test('DataRequestOptions and ExecutionOptions never print a key', () => {
    const options = new DataRequestOptions({ id: '1', filters: { key: SECRET, cat: 'all' }, executionOptions: { apiKey: SECRET, maxAttempts: 2 } });
    const execution = new ExecutionOptions({ apiKey: SECRET, deadlineMs: 5 });
    for (const output of [...outputs(options), ...outputs(execution)]) expect(output).not.toContain(SECRET);
    expect(JSON.stringify(options)).toContain('***4567');
    expect(JSON.stringify(execution)).toContain('"deadlineMs":5');
  });
  test('one client-wide IP budget, default 5000 / 60 s, and no proxy configuration', () => {
    const client = TornClient.withApiKeys([SECRET]);
    expect(client.executor.config.rateLimits.perIpPerMinute).toBe(5000);
    expect(DEFAULT_PER_IP_PER_MINUTE).toBe(5000);
    expect(client.executor.rateLimiter.remainingIp(0)).toBe(5000);
    expect(JSON.stringify(client.executor.config)).not.toContain('proxy');
    expect(JSON.stringify(client.executor.transport)).not.toContain('proxy');
  });
  test('test-kit request records hide the key from every formatting path but keep it readable', async () => {
    const { client, transport } = mockClient([jsonResponse(profile)], { keys: [SECRET] });
    await client.get('/user/basic');
    const recorded = transport.requests[0]!;
    expect(recorded.apiKey).toBe(SECRET);
    for (const output of [...outputs(recorded), JSON.stringify({ ...recorded }), JSON.stringify(Object.entries(recorded)), inspect(transport.requests)]) expect(output).not.toContain(SECRET);
  });
});

describe('maxAttempts counts sends per key', () => {
  test('retries spread over the pool are counted per key, not per logical request', async () => {
    // Round-robin sends retry 1 on the other key; with a per-request count the second 17 would already exhaust maxAttempts 2.
    const { client, transport } = mockSdk([tornError(17), tornError(17), jsonResponse(profile)], { keys: [SECRET, OTHER], config: { maxAttempts: 2 } });
    const report = await client.getResourceData('user', ['basic']);
    expect(report.calls[0]!.keyHint).toBe('***4567');
    expect(transport.requests.map(r => r.apiKey)).toEqual([SECRET, OTHER, SECRET]);
  });
  test('a rotated-to key starts its own count', async () => {
    const { client, transport } = mockSdk([tornError(2), tornError(17), jsonResponse(profile)], { keys: [SECRET, OTHER], config: { maxAttempts: 2 } });
    await client.getResourceData('user', ['basic']);
    expect(transport.requests.map(r => r.apiKey)).toEqual([SECRET, OTHER, OTHER]);
  });
  test('the budget is still enforced on one key', async () => {
    const { client, transport } = mockSdk([tornError(17), tornError(17)], { keys: [SECRET], config: { maxAttempts: 2 } });
    expect((await rejection<ApiError>(client.getResourceData('user', ['basic']))).code).toBe(17);
    expect(transport.requests).toHaveLength(2);
  });
});

describe('reroutes keep id and selections on every path', () => {
  test('the CSV/text path re-plans on code 22 (a 200 JSON envelope is an error, not CSV)', async () => {
    const { client, transport } = mockSdk([tornError(22), { status: 200, body: 'a,b\n1,2\n' }]);
    const report = await client.executePlanText({ resource: 'user', requests: [{ resource: 'user', path: '/user', method: 'GET', query: { selections: 'snapshot', id: '7' }, selections: ['snapshot'], strategy: 'generic-single', fallbackSplit: [], apiVersion: 'v2' }] });
    expect(report.body).toBe('a,b\n1,2\n');
    expect(report.calls[0]).toMatchObject({ apiVersion: 'v1', fallback: true });
    expect(transport.requests.map(r => [r.apiVersion, r.path, r.query.selections])).toEqual([['v2', '/v2/user', 'snapshot'], ['v1', '/user/7', 'snapshot']]);
  });
  test('exact path operations carry their selection and id from the path', () => {
    const error = new ApiError('only v1', { path: '/user/5/bounties', status: 200, code: 22 });
    const rerouted = runtimeV1Fallback({ resource: 'user', path: '/user/5/bounties', method: 'GET', query: { comment: 'x' }, selections: [], strategy: 'direct-endpoint', apiVersion: 'v2', operation: 'getUserBounties' }, error);
    expect(rerouted).toMatchObject({ apiVersion: 'v1', path: '/user/5', selections: ['bounties'], query: { selections: 'bounties', comment: 'x' } });
    const self = runtimeV1Fallback({ resource: 'user', path: '/user/bounties', method: 'GET', query: {}, selections: [], strategy: 'direct-endpoint', apiVersion: 'v2' }, error);
    expect(self).toMatchObject({ path: '/user/', selections: ['bounties'] });
  });
});

describe('overall deadline (kind timeout)', () => {
  test('a backoff wait that would end after the deadline fails with DeadlineExceededError, not a transport error', async () => {
    const { client, transport, clock } = mockSdk([tornError(17), jsonResponse(profile)]);
    const error = await rejection<DeadlineExceededError>(client.getResourceData('user', ['basic'], { executionOptions: { deadlineMs: 100 } }));
    expect(error).toBeInstanceOf(DeadlineExceededError);
    expect(error.errorKind).toBe('timeout');
    expect(errorKind(error)).toBe('timeout');
    expect(transport.requests).toHaveLength(1);
    expect(clock.now()).toBe(0);
  });
  test('rate-limit waits are bounded too', async () => {
    const { client, transport } = mockSdk([jsonResponse(profile)], { config: { rateLimits: { perKeyPerMinute: 1 } } });
    client.executor.rateLimiter.record('TEST_KEY_0000001', 0);
    await expect(client.get('/user/basic', {}, { deadlineMs: 1_000 })).rejects.toBeInstanceOf(DeadlineExceededError);
    expect(transport.requests).toHaveLength(0);
  });
  test('an in-flight send is aborted at the deadline', async () => {
    const hanging: HttpTransport = { execute: (request: TransportRequest) => new Promise((_resolve, reject) => request.signal?.addEventListener('abort', () => reject(request.signal!.reason), { once: true })) };
    const client = TornClient.withTransport(hanging, [SECRET]);
    const started = Date.now();
    const error = await rejection<SdkError>(client.get('/user/basic', {}, { deadlineMs: 30 }));
    expect(error).toBeInstanceOf(DeadlineExceededError);
    expect(Date.now() - started).toBeLessThan(2_000);
  });
  test('a per-send timeout stays a retried transport error, and a deadline within budget succeeds', async () => {
    expect(new TimeoutError('x').errorKind).toBe('transport');
    const { client } = mockSdk([{ networkError: 'reset' }, jsonResponse(profile)]);
    expect(await client.get('/user/basic', {}, { deadlineMs: 60_000 })).toEqual(profile);
    expect(() => new ExecutionOptions().withDeadline(5)).not.toThrow();
  });
  test('the user signal still maps to cancelled', async () => {
    const controller = new AbortController(); controller.abort(new Error('stop'));
    const { client } = mockSdk([jsonResponse(profile)]);
    expect(errorKind(await rejection(client.get('/user/basic', {}, { signal: controller.signal, deadlineMs: 1_000 })))).toBe('cancelled');
  });
});

describe('hook payloads', () => {
  test('attempt is 1-based on every event and errorCode is on every event that has one', async () => {
    const events: [string, RequestEvent][] = [];
    const hooks = { onRequest: (e: RequestEvent) => events.push(['request', e]), onResponse: (e: RequestEvent) => events.push(['response', e]), onRetry: (e: RetryEvent) => events.push(['retry', e]), onError: (e: ErrorEvent) => events.push(['error', e]) };
    const { client } = mockSdk([tornError(17), tornError(6)], { config: { hooks } });
    await client.getResourceData('user', ['basic']).catch(() => undefined);
    expect(events.map(([name, e]) => [name, e.attempt, e.errorCode])).toEqual([['request', 1, undefined], ['response', 1, 17], ['retry', 1, 17], ['request', 2, undefined], ['response', 2, 6], ['error', 2, 6]]);
  });
  test('onError fires when no key can be acquired (NoUsableKeys before any send)', async () => {
    const errors: ErrorEvent[] = [];
    const { client, transport } = mockSdk([tornError(2), tornError(2)], { keys: [SECRET], config: { hooks: { onError: e => errors.push(e) } } });
    await client.get('/user/basic').catch(() => undefined);
    const error = await rejection<NoUsableKeysError>(client.get('/user/basic'));
    expect(error).toBeInstanceOf(NoUsableKeysError);
    expect(transport.requests).toHaveLength(1);
    expect(errors).toHaveLength(2);
    expect(errors[1]!.attempt).toBe(1);
    expect(errors[1]!.errorCode).toBe(2);
  });
});

describe('owner-scoped cache', () => {
  test('responses are scoped to the sending key; a cache hit reports the key it would have used', async () => {
    const cache = new MemoryCache();
    const { client, transport } = mockSdk([jsonResponse({ n: 1 }), jsonResponse({ n: 2 })], { keys: [SECRET, OTHER], dependencies: { cache } });
    const plan = { resource: 'user', requests: [{ resource: 'user', path: '/user/basic', method: 'GET' as const, query: {}, selections: [], strategy: 'direct-endpoint' as const, fallbackSplit: [], apiVersion: 'v2' as const }] };
    const a = await client.executePlan(plan), b = await client.executePlan(plan), c = await client.executePlan(plan);
    // Without owner information every key is its own identity: B never receives A's response.
    expect([a.mergedJson, b.mergedJson, c.mergedJson]).toEqual([{ n: 1 }, { n: 2 }, { n: 1 }]);
    expect(transport.requests.map(r => r.apiKey)).toEqual([SECRET, OTHER]);
    expect(c.calls[0]).toMatchObject({ cached: true, keyHint: '***4567' });
  });
  test('keys of the same owner share cached responses; default TTL is the spec\'s 29 s', async () => {
    expect(DEFAULT_CACHE_TTL_MS).toBe(29_000);
    const cache = new MemoryCache();
    const { client, transport, clock } = mockSdk([keyInfo(1), keyInfo(1), jsonResponse({ n: 1 }), jsonResponse({ n: 2 })], { keys: [SECRET, OTHER], dependencies: { cache }, config: { detectKeyOwners: true } });
    expect(await client.get('/user/basic')).toEqual({ n: 1 });
    const hit = await client.executePlan({ resource: 'user', requests: [{ resource: 'user', path: '/user/basic', method: 'GET', query: {}, selections: [], strategy: 'direct-endpoint', fallbackSplit: [], apiVersion: 'v2', operation: 'GET /user/basic' }] });
    expect(hit.calls[0]!.cached).toBe(true);
    expect(transport.requests).toHaveLength(3);
    clock.advance(29_001);
    expect(await client.get('/user/basic')).toEqual({ n: 2 });
    expect(client.keyStates().map(s => s.ownerId)).toEqual(['1', '1']);
  });
  test('raw paths get the documented TTL of the operation serving them', async () => {
    const cache = new MemoryCache();
    const { client, transport, clock } = mockSdk([jsonResponse({ bounties: [] }), jsonResponse({ bounties: [1] })], { dependencies: { cache } });
    await client.get('/torn/bounties'); clock.advance(60_000); await client.get('/torn/bounties');
    expect(transport.requests).toHaveLength(1);
  });
});

describe('key owner detection retries keys that failed', () => {
  test('a key whose key/info failed stays ungrouped, does not fail the request, and is detected later', async () => {
    const { client, transport } = mockSdk([keyInfo(1), tornError(17), jsonResponse(profile), keyInfo(2), jsonResponse(profile)], { keys: [SECRET, OTHER], config: { detectKeyOwners: true, maxAttempts: 1 } });
    await client.get('/user/basic');
    expect(client.keyStates().map(s => s.ownerId)).toEqual(['1', undefined]);
    await client.get('/user/basic');
    expect(client.keyStates().map(s => [s.index, s.ownerId])).toEqual([[0, '1'], [1, '2']]);
    expect(transport.requests.map(r => r.path)).toEqual(['/v2/key/info', '/v2/key/info', '/v2/user/basic', '/v2/key/info', '/v2/user/basic']);
  });
});

describe('key states', () => {
  test('index, redacted hint, state, remaining, access and owner', async () => {
    const { client, sdk } = mockSdk([keyInfo(42, 'Limited Access')], { keys: [SECRET] });
    await client.detectKeyAccess();
    expect(sdk.keyStates()).toEqual([{ index: 0, key: '***4567', keyHint: '***4567', state: 'healthy', remaining: 99, access: 'limited', ownerId: '42' }]);
    expect(JSON.stringify(sdk.keyStates())).not.toContain(SECRET);
  });
});

describe('Retry-After', () => {
  test('seconds and HTTP-date both parse', () => {
    expect(retryAfterMs({ headers: { 'retry-after': '3' } }, 0)).toBe(3_000);
    expect(retryAfterMs({ headers: { 'retry-after': new Date(10_000).toUTCString() } }, 4_000)).toBe(6_000);
    expect(retryAfterMs({ headers: { 'retry-after': 'soon' } }, 0)).toBeUndefined();
  });
  test('an HTTP-date Retry-After on a 503 is honored', async () => {
    const { client, clock } = mockSdk([{ status: 503, body: '', headers: { 'Retry-After': new Date(7_000).toUTCString() } }, jsonResponse(profile)]);
    await client.get('/user/basic');
    expect(clock.sleeps).toEqual([7_000]);
  });
  test('a Retry-After on a code 5 response extends the key\'s rate-limited window', async () => {
    const { client } = mockSdk([{ status: 200, body: { error: { code: 5, error: 'Too many requests' } }, headers: { 'retry-after': '90' } }, jsonResponse(profile)], { keys: [SECRET, OTHER] });
    await client.get('/user/basic');
    expect(client.keyStates()[0]).toMatchObject({ state: 'rate_limited', until: 90_000 });
  });
});

describe('error kinds', () => {
  test('every error class maps to one of the eight names', () => {
    const cases: [unknown, string][] = [
      [new ApiError('x', { path: '/', status: 200, code: 2 }), 'api'], [new HttpError('x', { path: '/', status: 503 }), 'http'], [new TransportError('x'), 'transport'],
      [new TimeoutError('x'), 'transport'], [new DecodeError('x'), 'decode'], [new ValidationError('x'), 'validation'], [new AccessLevelError('t', 'full', 'public'), 'validation'],
      [new PlannerError('x'), 'validation'], [new EnvConfigError('x'), 'validation'], [new NoUsableKeysError(), 'no_usable_keys'], [new DeadlineExceededError(5), 'timeout'], [new CancelledError(new Error('r')), 'cancelled'],
    ];
    for (const [error, kind] of cases) { expect((error as SdkError).errorKind).toBe(kind as never); expect(errorKind(error)).toBe(kind as never); }
    expect(errorKind(new Error('plain'))).toBeUndefined();
  });
});

describe('access lookups', () => {
  test('operations by id and by path, with access, pagination and stability', () => {
    expect(operations()).toHaveLength(256);
    expect(operation('getMyAttacks')).toMatchObject({ path: '/user/attacks', access: 'limited', paginated: true, stability: 'Stable', pagination: { generic: false, items: [['attacks']] } });
    expect(operationForPath('/user/attacks')?.operationId).toBe('getMyAttacks');
    expect(operationForPath('/v2/user/123/forumposts?limit=5')?.operationId).toBe('getUserForumPosts');
    expect(operationForPath('https://api.torn.com/v2/torn/1,2/items')?.operationId).toBe('getTornItemsSpecific');
    expect(operationForPath('/torn/rankedwartemplates')).toMatchObject({ access: 'public', stability: 'Unstable', paginated: false });
    expect(operationForPath('/nope/x/y/z')).toBeUndefined();
  });
  test('requiredAccess skips custom/unknown selections instead of disabling the check', async () => {
    expect(requiredAccess('user', ['basic', 'attacks'])).toBe('limited');
    expect(requiredAccess('user', ['attacks', 'brand_new_selection'])).toBe('limited');
    expect(requiredAccess('user', ['brand_new_selection'])).toBeUndefined();
    const { client, transport } = mockSdk([], { config: { checkAccess: true, keyAccess: { TEST_KEY_0000001: 'public' } } });
    await expect(client.getResourceData('user', ['attacks', 'brand_new_selection'])).rejects.toBeInstanceOf(AccessLevelError);
    expect(transport.requests).toHaveLength(0);
  });
});

describe('typed pagers', () => {
  const attack = sampleSchema(schemas.Attack!, schemas, { nonemptyArrays: true }) as Record<string, JsonValue>;
  const page = (n: number, next?: string, prev?: string): JsonValue => ({ attacks: [{ ...attack, id: n * 10 + 1 }, { ...attack, id: n * 10 + 2 }], _metadata: { links: { next: next ?? null, prev: prev ?? null } } } as JsonValue);
  test('one generated pager per paginated operation (74 at 6.28.0, generic ops included)', () => {
    expect(paginatedOperationIds).toHaveLength(74);
    const methods = Object.getOwnPropertyNames(Pagers.prototype).filter(name => name !== 'constructor');
    expect(methods).toHaveLength(74);
    for (const id of paginatedOperationIds) { const info = operation(id)!; expect(info.paginated).toBe(true); expect(info.pagination!.items.length).toBeGreaterThan(0); }
    expect(operations().filter(info => info.pagination?.generic)).toHaveLength(7);
  });
  test('typed items follow links across pages, bounded by a total-item limit', async () => {
    const { sdk, transport } = mockSdk([jsonResponse(page(1, 'https://api.torn.com/v2/user/attacks?limit=2&to=5&key=LEAKED')), jsonResponse(page(2))]);
    const pager = sdk.pagers().getMyAttacks({ limit: 2 }, { limit: 3 });
    const items = await pager.collect();
    expect(items.map(item => item.id)).toEqual([11, 12, 21]);
    expect(transport.requests.map(r => r.query)).toEqual([{ limit: '2' }, { limit: '2', to: '5' }]);
  });
  test('pages iterate with maxPages and backwards with direction prev', async () => {
    const { sdk, transport } = mockSdk([jsonResponse(page(3, undefined, 'https://api.torn.com/v2/user/attacks?from=9')), jsonResponse(page(2, undefined, 'https://api.torn.com/v2/user/attacks?from=1')), jsonResponse(page(1))]);
    const pages: GetMyAttacksResponse[] = [];
    for await (const p of sdk.pagers().getMyAttacks({}, { direction: 'prev', maxPages: 2 })) pages.push(p.data);
    expect(pages.map(p => p.attacks[0]!.id)).toEqual([31, 21]);
    expect(transport.requests).toHaveLength(2);
  });
  test('nested list paths (bazaar.items) and generic pagers use the spec-known lists', async () => {
    const bazaar = sampleSchema(schemas.GetMyBazaarResponse!, schemas, { nonemptyArrays: true }) as { bazaar: { items: JsonValue[] }; _metadata: JsonValue };
    bazaar._metadata = { links: { next: null, prev: null } } as JsonValue;
    const { client } = mockSdk(() => jsonResponse(bazaar));
    expect(await client.pager('getMyBazaar').collect()).toEqual(bazaar.bazaar.items as never);
    const report = sampleSchema(schemas.Report!, schemas, { nonemptyArrays: true }) as JsonValue;
    // A second top-level array (an unknown field) must not confuse item extraction: the spec says reports.
    const generic = { unrelated: [1, 2, 3], reports: [report], _metadata: { links: { next: null, prev: null } } };
    const { client: other } = mockSdk(() => jsonResponse(generic));
    expect(await other.pager('getUserGeneric', { selections: ['reports'] }).collect()).toEqual([report]);
    const items: JsonValue[] = [];
    for await (const item of other.paginateItems('/user/reports')) items.push(item);
    expect(items).toEqual([report]);
  });
  test('non-paginated operations are rejected', async () => {
    const { client } = mockSdk([]);
    expect(() => client.pager('getTornRankedWarTemplates')).toThrow('not paginated');
    await expect(client.paginateOperation('getMyProfile').next()).rejects.toThrow('not paginated');
    expect(() => new OperationPager(client, 'nope')).toThrow(ValidationError);
  });
});

describe('batch reports: failures, field, decodeField', () => {
  test('split failures are listed per selection with their own error; field/decodeField read single selections', async () => {
    const { client, transport } = mockSdk([tornError(4), tornError(7), jsonResponse(profile)], { keys: [SECRET, OTHER] });
    const report = await client.getResourceData('user', ['bars', 'basic']);
    expect(report.failures.map(f => [f.selections, f.code])).toEqual([[['bars'], 7]]);
    expect(report.field('profile')).toEqual(profile.profile);
    expect(report.decodeField<{ name: string }>('profile', v => v as { name: string }).name).toBe('Test');
    expect(report.decodeField<{ name: string }>('profile', 'UserBasic').name).toBe('Test');
    expect(() => report.decodeField('bars')).toThrow(DecodeError);
    // The split requests stay on the key that sent the combined request.
    expect(transport.requests.map(r => r.apiKey)).toEqual([SECRET, SECRET, SECRET]);
  });
  test('decodeField decodes with a generated schema in the client mode', async () => {
    const { client } = mockSdk([jsonResponse({ profile: { ...profile.profile, brand_new: 1 } })], { config: { validation: 'strict' } });
    const report = await client.get('/user/basic').then(() => client.executor.executePlan({ resource: 'user', requests: [] }));
    expect(report.failures).toEqual([]);
    const strict = mockSdk([jsonResponse({ profile: { ...profile.profile, brand_new: 1 } })], { config: { validation: 'strict' } });
    const raw = await strict.client.getResourceData('user', ['basic']);
    expect(() => raw.decodeField('profile', 'UserBasic')).toThrow('unknown property');
    const tolerant = mockSdk([jsonResponse({ profile: { ...profile.profile, brand_new: 1 } })]);
    expect((await tolerant.client.getResourceData('user', ['basic'])).decodeField<{ id: number }>('profile', 'UserBasic').id).toBe(1);
  });
});

describe('test kit', () => {
  const directory = mkdtempSync(join(tmpdir(), 'torn-kit-'));
  afterEach(() => undefined);
  test('JSON, Torn error, network error and fixture replies; remaining; request assertions; virtual clock', async () => {
    const path = join(directory, 'basic.json');
    writeFileSync(path, JSON.stringify(profile));
    const transport = new MockTransport().respondTornError(17).respondNetworkError().respondFixture(path, 200, { 'X-Test': '1' }).respondJson({ ok: 1 });
    expect(transport.remaining()).toBe(4);
    const clock = new VirtualScheduler(1_000).advance(500);
    expect(clock.now()).toBe(1_500);
    expect(clock.set(10).now()).toBe(10);
    const client = TornClient.withTransport(transport, [SECRET], { jitter: 'none' }, { scheduler: clock });
    expect(await client.get('/user/basic', { comment: 'kit' })).toEqual(profile);
    expect(await client.get('/torn/bounties')).toEqual({ ok: 1 });
    expect(transport.remaining()).toBe(0);
    transport.assertRequest(0, '/v2/user/basic');
    transport.assertQuery(0, { comment: 'kit' });
    expect(() => transport.assertQuery(0, { comment: 'other' })).toThrow('query');
    expect(() => transport.assertRequest(3, '/v2/torn/bounties')).not.toThrow();
    expect(fixtureResponse(path)).toMatchObject({ fixture: path });
    expect(networkErrorResponse('x')).toEqual({ networkError: 'x' });
  });
  test('loadFixture returns text, loadJsonFixture parses losslessly', async () => {
    const path = join(directory, 'big.json');
    writeFileSync(path, '{"id": 9007199254740993}');
    expect(await loadFixture(path)).toBe('{"id": 9007199254740993}');
    expect(await loadJsonFixture<{ id: bigint }>(path)).toEqual({ id: 9007199254740993n });
  });
  test('mockClient and mockSdk factories; TornSdk.withKey; SPEC_OVERRIDES export', () => {
    expect(mockClient().client).toBeInstanceOf(TornClient);
    expect(TornSdk.withKey(SECRET).keyStates()).toHaveLength(1);
    expect(SPEC_OVERRIDES.length).toBe(11);
    rmSync(directory, { recursive: true, force: true });
  });
});

describe('helpers', () => {
  test('canonical cross-SDK URLs', () => {
    expect(tornUrls.company(5)).toBe('https://www.torn.com/joblist.php#/p=corpinfo&ID=5');
    expect(tornUrls.property(9)).toBe('https://www.torn.com/properties.php#/p=propertyinfo&ID=9');
    expect(tornUrls.userSearch('Duke & co')).toBe('https://www.torn.com/page.php?sid=UserList&searchname=Duke%20%26%20co');
    expect(tornUrls.itemMarket(206)).toBe('https://www.torn.com/page.php?sid=ItemMarket#/market/view=search&itemID=206');
    expect(tornUrls.trade(3)).toBe('https://www.torn.com/trade.php#step=view&ID=3');
    expect(tornUrls.forumThread(1, 2)).toBe('https://www.torn.com/forums.php#/p=threads&f=1&t=2');
    expect(tornUrls.bazaar(4)).toBe('https://www.torn.com/bazaar.php?userId=4');
    expect(tornUrls.sendMessage(4)).toBe('https://www.torn.com/messages.php?p=compose&XID=4');
  });
  test('tctNow (seconds), nextTctMidnight, ms until midnight', () => {
    expect(tctNow(1_700_000_000_999)).toBe(1_700_000_000);
    expect(nextTctMidnight(Date.UTC(2026, 10, 30, 23, 59)).toISOString()).toBe('2026-12-01T00:00:00.000Z');
    expect(nextTctMidnight(Date.UTC(2026, 10, 30)).toISOString()).toBe('2026-12-01T00:00:00.000Z');
    expect(msUntilTctMidnight(Date.UTC(2026, 10, 30, 23))).toBe(3_600_000);
  });
});

describe('fromEnv and .env', () => {
  test('parseDotenv: export prefix, comments, quotes and escapes', () => {
    expect(parseDotenv('# c\nexport TORN_API_KEY=abc # trailing\nTORN_USER_AGENT="a \\"b\\"\\n"\nQ=\'lit # x\'\nBAD LINE\nEMPTY=\n')).toEqual({ TORN_API_KEY: 'abc', TORN_USER_AGENT: 'a "b"\n', Q: 'lit # x', EMPTY: '' });
  });
  test('the process environment wins over .env; blank values are unset; a missing file is ignored', () => {
    const directory = mkdtempSync(join(tmpdir(), 'torn-env-'));
    const file = join(directory, '.env');
    writeFileSync(file, 'TORN_API_KEY=FROMDOTENV0000001\nTORN_USER_AGENT=dotenv-agent\nTORN_MAX_IN_FLIGHT=3\n');
    const saved = { key: process.env.TORN_API_KEY, keys: process.env.TORN_API_KEYS, agent: process.env.TORN_USER_AGENT };
    try {
      process.env.TORN_API_KEY = ''; delete process.env.TORN_API_KEYS; process.env.TORN_USER_AGENT = 'process-agent';
      expect(readDotenv(file).TORN_API_KEY).toBe('FROMDOTENV0000001');
      const env = runtimeEnvWithDotenv(file);
      expect(env.TORN_API_KEY).toBe('FROMDOTENV0000001');
      expect(env.TORN_USER_AGENT).toBe('process-agent');
      const config = RuntimeEnvConfig.fromEnv(env);
      expect(config.apiKeys).toEqual(['FROMDOTENV0000001']);
      expect(config.executorConfig.maxInFlight).toBe(3);
      expect(readDotenv(join(directory, 'missing.env'))).toEqual({});
    } finally {
      for (const [name, value] of [['TORN_API_KEY', saved.key], ['TORN_API_KEYS', saved.keys], ['TORN_USER_AGENT', saved.agent]] as const) if (value === undefined) delete process.env[name]; else process.env[name] = value;
      rmSync(directory, { recursive: true, force: true });
    }
  });
  test('invalid values name the variable', () => {
    const error = (() => { try { RuntimeEnvConfig.fromEnv({ TORN_API_KEY: SECRET, TORN_MAX_IN_FLIGHT: '0' }); } catch (caught) { return caught as EnvConfigError; } throw new Error('no error'); })();
    expect(error.message).toContain('TORN_MAX_IN_FLIGHT');
    expect(error.details.varName).toBe('TORN_MAX_IN_FLIGHT');
    expect(() => RuntimeEnvConfig.fromEnv({ TORN_API_KEY: SECRET, TORN_MAX_ATTEMPTS: 'x' })).toThrow('TORN_MAX_ATTEMPTS');
  });
  test('TORN_CACHE_TTL_SECS turns on an in-memory cache; TORN_PROXY_URL is ignored; blanks are unset', async () => {
    const env = { TORN_API_KEY: SECRET, TORN_PROXY_URL: 'http://user:hunter2@proxy.example:8080', TORN_CACHE_TTL_SECS: '45' };
    const runtime = RuntimeEnvConfig.fromEnv(env);
    expect(runtime.cacheTtlMs).toBe(45_000);
    for (const output of outputs(runtime)) { expect(output).not.toContain('hunter2'); expect(output).not.toContain('proxy.example'); }
    const client = TornClient.fromEnv(env);
    expect(client.executor.cache).toBeInstanceOf(MemoryCache);
    expect(client.executor.cacheDefaultTtlMs).toBe(45_000);
    expect(JSON.stringify(client.executor.transport)).not.toContain('proxy');
    const capabilities = await TornClient.fromEnvWithCapabilities(new URL('../spec/capabilities.json', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'), env);
    expect(capabilities.executor.cache).toBeInstanceOf(MemoryCache);
    const blank = TornClient.fromEnv({ TORN_API_KEY: SECRET, TORN_CACHE_TTL_SECS: '' });
    expect(blank.executor.cache).toBeUndefined();
    expect(RuntimeEnvConfig.fromEnv({ TORN_API_KEY: SECRET, TORN_CACHE_TTL_SECS: '0.5' }).cacheTtlMs).toBe(500);
    for (const [name, value] of [['TORN_CACHE_TTL_SECS', '0'], ['TORN_CACHE_TTL_SECS', '-5'], ['TORN_CACHE_TTL_SECS', 'soon']] as const) {
      const error = (() => { try { RuntimeEnvConfig.fromEnv({ TORN_API_KEY: SECRET, [name]: value }); } catch (caught) { return caught as EnvConfigError; } throw new Error(`${name}=${value} accepted`); })();
      expect(error.details.varName).toBe(name);
      expect(error.message).toContain(name);
    }
  });
  test('TornClient.fromEnv returns a client synchronously; the capabilities form is a separate async method', async () => {
    const client = TornClient.fromEnv({ TORN_API_KEY: SECRET });
    expect(client).toBeInstanceOf(TornClient);
    expect(TornSdk.fromEnvSync({ TORN_API_KEY: SECRET })).toBeInstanceOf(TornSdk);
    expect(TornClient.fromEnvWithCapabilities('spec/capabilities.json', { TORN_API_KEY: SECRET })).toBeInstanceOf(Promise);
    expect(await TornClient.fromEnvWithCapabilities(new URL('../spec/capabilities.json', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'), { TORN_API_KEY: SECRET })).toBeInstanceOf(TornClient);
  });
});

describe('executor defaults stay valid', () => {
  test('defaultExecutorConfig still validates and RequestExecutor accepts deadlines', () => {
    expect(() => new RequestExecutor(new MockTransport(), [SECRET], defaultExecutorConfig())).not.toThrow();
  });
});

describe('open unions', () => {
  test('a union shape the spec does not know decodes in tolerant mode with a warning and fails in strict mode', async () => {
    const { decodeModel, decodeModelWithWarnings } = await import('../src/generated/runtime.ts');
    const payload = { competition: { name: 'Winter Games', snowballs: 7 } };
    const { value, warnings } = decodeModelWithWarnings('UserCompetitionResponse', payload);
    expect(value).toEqual(payload);
    expect(warnings.some(warning => warning.kind === 'unknown_variant' && warning.path === '$.competition')).toBe(true);
    expect(() => decodeModel('UserCompetitionResponse', payload, { mode: 'strict' })).toThrow('matches no union variant');
  });
});

describe('typed options', () => {
  test('generated enum values and nanostamp feed the options builder', async () => {
    const { BaseOptions } = await import('../src/wrapper/options.ts');
    const cat: import('../src/generated/models.ts').UserListEnum = 'Friends';
    const options = new BaseOptions().withCat(cat).withLimit(5).withNanostamp(1733270400000000000n).intoDataRequestOptions();
    expect(options.filters).toMatchObject({ cat: 'Friends', limit: '5', nanostamp: '1733270400000000000' });
  });
});
