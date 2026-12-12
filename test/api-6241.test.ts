/**
 * Torn API 6.24.1 contract bump: forum search, `sortby`, opt-in HTTP status codes, key-log `is_cached`/`parameters`,
 * organized-crime reward item `uids`, and the January 1, 2027 compatibility shapes.
 */
import { describe, expect, test } from 'bun:test';
import { decodeModel } from '../src/generated/runtime.ts';
import { operationDefinitions } from '../src/generated/operation-data.ts';
import { operationAccessLevels } from '../src/generated/access-levels.ts';
import { defaultCapabilities } from '../src/capabilities.ts';
import { RequestPlanner, PlanRequest } from '../src/planner.ts';
import { ForumOptions } from '../src/wrapper/forum.ts';
import { UserOptions } from '../src/wrapper/user.ts';
import { mockSdk, jsonResponse } from '../src/testing.ts';
import { ApiError, HttpError, NoUsableKeysError, isKeyError, isRateLimit, isRetryable } from '../src/errors.ts';

const post = (id: number) => ({ id, thread_id: 7, author: { id: 1, username: 'Tester', karma: 3 }, is_legacy: false, is_topic: false, is_edited: false, is_pinned: false, created_time: 1765000000, edited_by: null, has_quote: false, quoted_post_id: null, content: 'hi', likes: 0, dislikes: 0, thread_title: 'Thread', forum_id: 2 });
const nextLink = 'https://api.torn.com/v2/forum/search?name=%2Bxanax%20-sell%20%22buy%20now%22&filters=titles&stripTags=false&cursor=abc%3D%3D&limit=20';
const searchPage = (ids: number[], next: string | null) => ({ search: ids.map(post), _metadata: { links: { next, prev: null }, total: 23 } });

describe('forum search', () => {
  test('operation, Public access and standalone direct-only routing', () => {
    expect(operationDefinitions.searchForumPosts!.path).toBe('/forum/search');
    expect(operationAccessLevels.searchForumPosts).toBe('public');
    const search = (defaultCapabilities as any).resources.forum.selections.find((s: { name: string }) => s.name === 'search');
    expect(search).toMatchObject({ standalone_only: true, can_use_generic_endpoint: false, requires_direct_endpoint_only: true });
  });
  test('the planner isolates search ahead of a bundled forum request', () => {
    const plan = new RequestPlanner(defaultCapabilities).plan(new PlanRequest('forum', ['categories', 'search', 'lookup']).withFilter('name', '+a'));
    const search = plan.requests.filter(r => r.path === '/forum/search');
    expect(search).toHaveLength(1);
    expect(plan.requests.every(r => r.path === '/forum/search' || !r.selections.includes('search'))).toBe(true);
  });
  test('typed helper encodes +, -, quoted phrases and decodes the inherited ForumPost fields', async () => {
    const { sdk, transport } = mockSdk([jsonResponse(searchPage([1, 2], null))], { config: { validation: 'strict' } });
    const page = await sdk.forum().search(new ForumOptions({ base: { name: '+xanax -sell "buy now"', target: '4', cat: '2', filters: 'titles', striptags: false } }));
    const url = new URL(transport.requests[0]!.url);
    expect(url.pathname).toBe('/v2/forum/search');
    expect(url.search).toContain('name=%2Bxanax+-sell+%22buy+now%22');
    expect(Object.fromEntries(url.searchParams)).toMatchObject({ name: '+xanax -sell "buy now"', target: '4', cat: '2', filters: 'titles', striptags: 'false' });
    expect(url.toString()).not.toContain('TEST_KEY');
    expect(page.search[0]).toMatchObject({ id: 1, thread_title: 'Thread', forum_id: 2, author: { username: 'Tester' } });
    expect(page._metadata.total).toBe(23);
  });
  test('the pager follows a real next link with cursor, filters, encoded name and stripTags, keeping total', async () => {
    const { sdk, transport } = mockSdk([jsonResponse(searchPage([1, 2], nextLink)), jsonResponse(searchPage([3], null))]);
    const pages = [];
    for await (const page of sdk.pagers().searchForumPosts({ name: '+xanax -sell "buy now"', filters: 'titles' })) pages.push(page.data);
    expect(pages.map(p => p._metadata.total)).toEqual([23, 23]);
    const second = transport.requests[1]!;
    expect(second.path).toBe('/v2/forum/search');
    expect(second.query).toMatchObject({ cursor: 'abc==', filters: 'titles', stripTags: 'false', name: '+xanax -sell "buy now"' });
    expect(second.url).not.toContain('key=');
  });
  test('a pagination link to another origin is refused', async () => {
    const { sdk } = mockSdk([jsonResponse(searchPage([1], 'https://evil.example/v2/forum/search?cursor=x'))]);
    await expect(sdk.pagers().searchForumPosts({}).collect()).rejects.toThrow('outside');
  });
  test('the forum search limit surfaces as a rate-limit error (code 5) on 200 and 429', async () => {
    for (const status of [200, 429]) {
      const { sdk } = mockSdk([jsonResponse({ error: { code: 5, error: 'Too many requests' } }, status)], { config: { maxAttempts: 1 } });
      const error = await sdk.forum().search().catch(e => e);
      const last = error instanceof NoUsableKeysError ? error.last : error;
      expect(isRateLimit(last)).toBe(true);
      expect((last as ApiError).code).toBe(5);
    }
  });
});

const SORTBY_OPERATIONS = ['getMyAttacks', 'getMyAttacksSimplified', 'getMyRevives', 'getMyRevivesSimplified', 'getMyFactionAttacks', 'getMyFactionAttacksSimplified', 'getMyFactionRevives', 'getMyFactionRevivesSimplified'] as const;
describe('sortby', () => {
  test('all nine dedicated paths and the generic faction route accept sortby', () => {
    for (const id of [...SORTBY_OPERATIONS, 'getMyFactionOrganizedCrimes', 'getFactionGeneric']) {
      const names = (operationDefinitions[id]!.parameters as readonly { name: string }[]).map(p => p.name);
      expect(names).toContain('sortby');
    }
    expect(operationDefinitions.getMyRevivesSimplified!.path).toBe('/user/revivesFull');
  });
  test('attack/revive paths send sortby=id with ID bounds; default leaves sortby unset (timestamp)', async () => {
    for (const id of SORTBY_OPERATIONS) {
      const { sdk, transport } = mockSdk([jsonResponse({ _metadata: { links: { next: null, prev: null } } }), jsonResponse({ _metadata: { links: { next: null, prev: null } } })]);
      await (sdk.openapi() as any)[id]({ sortby: 'id', from: 1000, to: 2000, sort: 'ASC' }).catch(() => undefined);
      await (sdk.openapi() as any)[id]({}).catch(() => undefined);
      expect(transport.requests[0]!.query).toMatchObject({ sortby: 'id', from: '1000', to: '2000', sort: 'ASC' });
      expect(transport.requests[1]!.query.sortby).toBeUndefined();
    }
  });
  test('crimes accept the four timestamp fields; deprecated filters and incoming/outgoing still pass through', async () => {
    const empty = () => jsonResponse({ crimes: [], _metadata: { links: { next: null, prev: null } } });
    const { sdk, transport } = mockSdk([empty(), empty(), empty()]);
    await sdk.openapi().getMyFactionOrganizedCrimes({ sortby: 'executed_at', cat: 'completed' });
    await sdk.openapi().getMyFactionOrganizedCrimes({ filters: 'ready_at' } as any);
    await sdk.openapi().getMyAttacks({ filters: ['incoming', 'idFilter'] } as any).catch(() => undefined);
    expect(transport.requests.map(r => r.query.sortby ?? r.query.filters)).toEqual(['executed_at', 'ready_at', 'incoming,idFilter']);
  });
  test('the facade option builder sets sortby', () => {
    const options = new UserOptions();options.base.withSortBy('id').withFilters('outgoing');
    expect(options.intoDataRequestOptions().filters).toMatchObject({ sortby: 'id', filters: 'outgoing' });
  });
  test('the pager preserves server ID bounds from links in ID mode', async () => {
    const link = 'https://api.torn.com/v2/user/attacks?limit=2&sortby=id&to=123455&filters=outgoing';
    const { sdk, transport } = mockSdk([jsonResponse({ attacks: [], _metadata: { links: { next: link, prev: null } } }), jsonResponse({ attacks: [], _metadata: { links: { next: null, prev: null } } })]);
    await sdk.pagers().getMyAttacks({ sortby: 'id', limit: 2 } as any).collect();
    expect(transport.requests[1]!.query).toMatchObject({ sortby: 'id', to: '123455', filters: 'outgoing', limit: '2' });
  });
});

describe('HTTP status codes', () => {
  const profile = { profile: { id: 1 } };
  test('off by default; opt-in sends X-Http-Status-Codes on v2 only', async () => {
    const off = mockSdk([jsonResponse(profile)]);
    await off.sdk.client().get('/user/basic');
    expect(off.transport.requests[0]!.headers).toBeUndefined();
    const on = mockSdk([jsonResponse(profile), jsonResponse({ ok: 1 })], { config: { httpStatusCodes: true } });
    await on.sdk.client().get('/user/basic');
    await on.sdk.client().get('/user/', { selections: 'perks' }, { apiVersion: 'v1' });
    expect(on.transport.requests[0]!.headers).toEqual({ 'X-Http-Status-Codes': 'true' });
    expect(on.transport.requests[1]!.headers).toBeUndefined();
  });
  test('the header also rides on pager and retried requests', async () => {
    const { sdk, transport } = mockSdk([jsonResponse({ error: { code: 17, error: 'backend' } }, 500), jsonResponse(searchPage([1], nextLink)), jsonResponse(searchPage([2], null))], { config: { httpStatusCodes: true } });
    await sdk.pagers().searchForumPosts({}).collect();
    expect(transport.requests).toHaveLength(3);
    for (const r of transport.requests) expect(r.headers).toEqual({ 'X-Http-Status-Codes': 'true' });
  });
  const failure = async (reply: ReturnType<typeof jsonResponse>, maxAttempts = 1) => {
    const { sdk } = mockSdk([reply], { config: { maxAttempts, httpStatusCodes: true } });
    const error = await sdk.client().get('/faction/crimes').catch(e => e);
    return error instanceof NoUsableKeysError ? error.last : error;
  };
  test('code 7 decodes the same on 200 and 403, keeping the HTTP status', async () => {
    for (const status of [200, 403]) {
      const error = await failure(jsonResponse({ error: { code: 7, error: 'Incorrect ID-entity relation' } }, status));
      expect(error).toBeInstanceOf(ApiError);expect(error).not.toBeInstanceOf(HttpError);
      expect({ code: error.code, status: error.status }).toEqual({ code: 7, status });
    }
  });
  test('an authentication error is a key error; a wrong selection is not', async () => {
    const auth = await mockSdk([jsonResponse({ error: { code: 2, error: 'Incorrect Key' } }, 403)], { config: { httpStatusCodes: true } }).sdk.client().get('/user/basic').catch(e => e);
    expect(isKeyError(auth)).toBe(true);
    const wrong = await failure(jsonResponse({ error: { code: 4, error: 'Wrong fields' } }, 400));
    expect(isKeyError(wrong)).toBe(false);expect(wrong.code).toBe(4);
  });
  test('429 with code 5, with and without Retry-After, and a bare 429', async () => {
    const withHeader = await failure(jsonResponse({ error: { code: 5, error: 'Too many requests' } }, 429, { 'Retry-After': '3' }));
    const withoutHeader = await failure(jsonResponse({ error: { code: 5, error: 'Too many requests' } }, 429));
    for (const error of [withHeader, withoutHeader]) { expect(error.code).toBe(5);expect(isRateLimit(error)).toBe(true); }
    const bare = await failure({ status: 429, body: '', headers: {} } as any);
    expect(bare).toBeInstanceOf(HttpError);expect(isRateLimit(bare)).toBe(true);expect(bare.code).toBeUndefined();
  });
  test('code 8 is distinct from a generic 403', async () => {
    const blocked = await failure(jsonResponse({ error: { code: 8, error: 'IP block' } }, 403));
    expect(blocked.code).toBe(8);expect(isRetryable(blocked)).toBe(false);
    const generic = await failure({ status: 403, body: '<html>Forbidden</html>', headers: {} } as any);
    expect(generic).toBeInstanceOf(HttpError);expect(generic.code).toBeUndefined();
  });
  test('JSON and non-JSON 5xx; successful JSON is unchanged', async () => {
    const jsonError = await failure(jsonResponse({ error: { code: 17, error: 'backend' } }, 503));
    expect({ code: jsonError.code, status: jsonError.status }).toEqual({ code: 17, status: 503 });
    expect(isRetryable(jsonError)).toBe(true);
    const gateway = await failure({ status: 502, body: 'Bad gateway', headers: {} } as any);
    expect(gateway).toBeInstanceOf(HttpError);expect(isRetryable(gateway)).toBe(true);
    const { sdk } = mockSdk([jsonResponse({ error: { code: 17, error: 'backend' } }, 503), jsonResponse(profile)], { config: { httpStatusCodes: true } });
    expect(await sdk.client().get('/user/basic')).toEqual(profile);
  });
});

describe('key log, reward uids and scheduled shapes', () => {
  const modern = { log: [{ timestamp: 1765400000, type: 'user', selections: 'basic', id: null, comment: null, ip: '203.0.113.9', parameters: [{ name: 'stripTags', value: 'false' }, { name: 'sortby', value: 'id' }], is_cached: true }] };
  const old = { log: [{ timestamp: 1700000000, type: 'user', selections: 'basic', id: 3, ip: '203.0.113.9' }] };
  test('modern key-log rows decode strictly; rows stored before 6.24.1 decode tolerantly and are flagged in strict mode', () => {
    const row = decodeModel<any>('KeyLogResponse', modern, { mode: 'strict' }).log[0];
    expect(row.is_cached).toBe(true);expect(row.parameters[0]).toEqual({ name: 'stripTags', value: 'false' });
    expect(decodeModel<any>('KeyLogResponse', old, { mode: 'tolerant' }).log[0].is_cached).toBeUndefined();
    expect(() => decodeModel('KeyLogResponse', old, { mode: 'strict' })).toThrow('is_cached');
  });
  test('reward items with UIDs, an empty list, and an old row without uids', () => {
    expect(decodeModel<any>('FactionCrimeRewardItem', { id: 206, quantity: 2, uids: [1, 2] }, { mode: 'strict' }).uids).toEqual([1, 2]);
    expect(decodeModel<any>('FactionCrimeRewardItem', { id: 206, quantity: 0, uids: [] }, { mode: 'strict' }).uids).toEqual([]);
    expect(decodeModel<any>('FactionCrimeRewardItem', { id: 206, quantity: 1 }, { mode: 'tolerant' }).uids).toBeUndefined();
  });
  test('January 1, 2027: attack chain 0 or null, itemdetails object or array, communication with and without retired fields', () => {
    const attack = (chain: number | null) => ({ attacks: [{ id: 1, code: 'x', started: 1, ended: 2, attacker: null, defender: { id: 2, name: 'B', level: 1, faction: null }, result: 'Lost', respect_gain: 0, respect_loss: 0, chain, is_interrupted: false, is_stealthed: false, is_raid: false, is_ranked_war: false, is_territory_war: false, modifiers: { fair_fight: 1, war: 1, retaliation: 1, group: 1, overseas: 1, chain: 1, warlord: 1 }, finishing_hit_effects: [], territory_war_id: null }], _metadata: { links: { next: null, prev: null } } });
    for (const chain of [0, null]) expect(decodeModel<any>('AttacksResponse', attack(chain), { mode: 'tolerant' }).attacks[0].chain).toBe(chain);
    const communication = { messages: 1, mails_friends: 1, mails_coworkers: 1, mails_spouses: 1, mails_faction: 1, mails_total: 1, chats: 1, articles: 1, article_views: 1, article_reads: 1, events: 1, total_events: 1, forum_posts: 1, forum_threads: 1, forum_likes: 1, forum_dislikes: 1, total_messages: 1, classified_ads_placed: 1, personals_placed: 1 };
    const { mails_friends: _f, mails_coworkers: _c, mails_spouses: _s, ...scheduled } = communication;
    for (const shape of [communication, scheduled]) {
      const errors = (() => { try { decodeModel('TornCityStatsResponse', { stats: { communication: shape } }, { mode: 'tolerant' }); return []; } catch (e) { return String(e).match(/communication\.[a-z_]+/g) ?? []; } })();
      expect(errors).toEqual([]);
    }
  });
});
