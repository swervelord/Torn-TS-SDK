/**
 * Torn API 6.22.0 contract bump: ranked war templates, the itemstats `wire_name`
 * and `type` overrides, renamed bootlegging field, enum typo fix, access changes and required parameters.
 */
import { describe, expect, test } from 'bun:test';
import spec from '../spec/torn-openapi-current.json';
import { decodeModel, decodeModelWithWarnings, operationPlan, validateModel } from '../src/generated/runtime.ts';
import { knownEnumValues } from '../src/generated/enums.ts';
import { schemas } from '../src/generated/schema-data.ts';
import { operationAccessLevels, selectionAccessLevels } from '../src/generated/access-levels.ts';
import { operationDefinitions, operationIds, componentSchemaNames } from '../src/generated/operation-data.ts';
import { SPEC_OVERRIDES } from '../src/generated/spec-overrides.ts';
import { paginatedOperationIds } from '../src/generated/pagers.ts';
import { selectionModelDefinitions, decodeSelectionBatch } from '../src/batch.ts';
import { TornApi, TornOptions } from '../src/wrapper/torn.ts';
import { mockSdk, jsonResponse } from '../src/testing.ts';
import { SPEC_VERSION } from '../src/constants.ts';
import { defaultCapabilities } from '../src/capabilities.ts';
import type { TornItemStatsResponse, TornRankedWarTemplatesResponse, UserCrimeDetailsBootlegging } from '../src/generated/models.ts';
import type { JsonValue } from '../src/types.ts';

const fixture = async <T>(name: string): Promise<T> => await Bun.file(`${import.meta.dir}/fixtures/api-6220/${name}.json`).json() as T;
// torn_rankedwartemplates was recorded live from GET /v2/torn/rankedwartemplates on 2026-12-04 (public data); torn_itemstats is the live shape the
// Python SDK recorded (2026-11-27) that proves the wire_name/type overrides.
const templates = await fixture<TornRankedWarTemplatesResponse>('torn_rankedwartemplates');
const liveItemStats = await fixture<JsonValue>('torn_itemstats');
const clone = <T>(value: T): T => structuredClone(value);

describe('6.22.0 inventory', () => {
  test('pinned version, 256 operations, 806 schemas, 220 capability selections, 74 paginated operations (6.28.0 pin)', () => {
    expect(SPEC_VERSION).toBe('6.28.0');
    expect((spec as { info: { version: string } }).info.version).toBe('6.28.0');
    expect(operationIds).toHaveLength(256);
    expect(componentSchemaNames).toHaveLength(806);
    const selections = Object.values(defaultCapabilities.resources).reduce((n, r) => n + (r.selections?.length ?? 0), 0);
    expect(selections).toBe(220);
    expect(paginatedOperationIds).toHaveLength(74);
  });
});

describe('getTornRankedWarTemplates', () => {
  test('operation, access level, selection enum and generic union', () => {
    expect(operationDefinitions.getTornRankedWarTemplates).toMatchObject({ path: '/torn/rankedwartemplates', response: 'GetTornRankedWarTemplatesResponse', access: 'public', stability: 'Unstable', paginated: false });
    expect(operationAccessLevels.getTornRankedWarTemplates).toBe('public');
    expect(selectionAccessLevels.torn?.rankedwartemplates).toBe('public');
    expect(knownEnumValues('TornSelectionNameVariant1')).toContain('rankedwartemplates');
    expect(Object.keys(schemas.GetTornGenericResponse!.properties ?? {})).toContain('rankedwartemplates');
    expect(selectionModelDefinitions.torn.rankedwartemplates).toEqual({ model: 'TornRankedWarTemplatesResponse', manual: false, inputRoots: ['rankedwartemplates'] });
  });
  test('fixture decodes strictly; null descriptions are allowed; a missing description is not', () => {
    expect(decodeModel<TornRankedWarTemplatesResponse>('TornRankedWarTemplatesResponse', clone(templates), { mode: 'strict' }).rankedwartemplates.rules[0]!.description).toBeNull();
    const broken = clone(templates) as unknown as { rankedwartemplates: { modes: Record<string, unknown>[] } };
    delete broken.rankedwartemplates.modes[0]!.description;
    expect(() => decodeModel('TornRankedWarTemplatesResponse', broken)).toThrow('$.rankedwartemplates.modes[0].description');
  });
  test('exact operation, typed resource helper and raw helper hit /v2/torn/rankedwartemplates', async () => {
    expect(operationPlan('getTornRankedWarTemplates', {}).requests[0]).toMatchObject({ path: '/torn/rankedwartemplates', access: 'public' });
    const { sdk, transport } = mockSdk(() => jsonResponse(clone(templates)), { config: { validation: 'strict' } });
    expect((await sdk.openapi().getTornRankedWarTemplates()).rankedwartemplates.modes).toHaveLength(1);
    expect((await sdk.torn().rankedwartemplates()).rankedwartemplates.modes[0]!.name).toBe('Tug of War');
    expect((await sdk.torn().rankedwartemplatesRaw()).get('rankedwartemplates')).toBeDefined();
    expect((await sdk.torn().select(['rankedwartemplates'])).rankedwartemplates.rules).toHaveLength(2);
    // The exact operation uses its path; facade helpers use the generic endpoint (rankedwartemplates is in TornSelectionName).
    expect(transport.requests.map(r => r.path)).toEqual(['/v2/torn/rankedwartemplates', '/v2/torn', '/v2/torn', '/v2/torn']);
    expect(transport.requests.slice(1).every(r => r.query.selections === 'rankedwartemplates')).toBe(true);
    expect(TornApi.SUPPORTED_SELECTIONS).toContain('rankedwartemplates');
  });
});

describe('wire_name and type overrides (TornItemStatsResponse.itemdetails sent as itemstats; TornItemStats.name is a string)', () => {
  test('the shared overrides are embedded and the generated type exposes both names', () => {
    expect(SPEC_OVERRIDES.map(o => `${o.schema}.${o.property}:${o.change}`)).toEqual(['TornItemStatsResponse.itemdetails:wire_name', 'TornItemStats.name:type', 'KeyLogResponse.is_cached:optional', 'KeyLogResponse.parameters:optional', 'KeyLogResponse.value:type', 'FactionCrimeRewardItem.uids:optional', 'TornCityStatsResponse.mails_friends:optional', 'TornCityStatsResponse.mails_coworkers:optional', 'TornCityStatsResponse.mails_spouses:optional', 'FactionCrimeRewardPayout.amount:optional', 'FactionCrimeUser.name:optional']);
    expect(schemas.TornItemStatsResponse!['x-sdk-wire-names']).toEqual({ itemdetails: 'itemstats' });
    expect(schemas.TornItemStats!.properties!.name).toMatchObject({ type: 'string' });
  });
  for (const mode of ['tolerant', 'strict'] as const) test(`the live shape decodes in ${mode} mode; both names expose the list; JSON emits itemstats`, () => {
    const warnings: never[] = [];
    const decoded = decodeModel<TornItemStatsResponse>('TornItemStatsResponse', clone(liveItemStats), { mode, warnings });
    expect(warnings).toEqual([]);
    expect(decoded.itemstats[0]!.name).toBe('Katana');
    expect(decoded.itemdetails).toBe(decoded.itemstats);
    expect(JSON.parse(JSON.stringify(decoded))).toEqual(liveItemStats as never);
  });
  for (const mode of ['tolerant', 'strict'] as const) test(`the spec name itemdetails still decodes in ${mode} mode and serializes as itemstats`, () => {
    const specShape = { itemdetails: (liveItemStats as { itemstats: JsonValue[] }).itemstats };
    const decoded = decodeModel<TornItemStatsResponse>('TornItemStatsResponse', clone(specShape), { mode });
    expect(decoded.itemstats).toEqual(decoded.itemdetails);
    expect(Object.keys(decoded)).toEqual(['itemstats']);
    expect(JSON.stringify(decoded)).toContain('"itemstats"');
  });
  test('neither name present is a decode error naming the wire name', () => {
    expect(() => decodeModel('TornItemStatsResponse', {})).toThrow("Torn sends it as 'itemstats'");
  });
  test('a non-enum item name is valid in both modes (type override applies in strict mode too)', () => {
    const item = { id: 1, uid: 2, name: 'Some Brand New Item', type: 'Weapon', sub_type: null, stats: [] };
    expect(decodeModelWithWarnings('TornItemStats', item).warnings).toEqual([]);
    expect(decodeModel('TornItemStats', item, { mode: 'strict' })).toBe(item);
    expect(() => decodeModel('TornItemStats', { ...item, name: 5 })).toThrow('$.name');
  });
  test('the facade, the exact operation and a typed batch all accept the live shape (strict client)', async () => {
    const { sdk, transport } = mockSdk(() => jsonResponse(clone(liveItemStats)), { config: { validation: 'strict' } });
    expect((await sdk.openapi().getTornItemStats({ ids: [123456] })).itemdetails[0]!.uid).toBe(123456);
    expect((await sdk.torn().itemstats(new TornOptions({ ids: '123456' }))).itemstats).toHaveLength(1);
    const batch = await sdk.torn().select(['itemstats'], new TornOptions({ ids: '123456' }));
    expect(batch.itemstats[0]!.name).toBe('Katana');
    expect(batch.itemdetails).toBe(batch.itemstats);
    expect(transport.requests.map(r => r.path)).toEqual(['/v2/torn/123456/itemstats', '/v2/torn', '/v2/torn']);
    expect(transport.requests[1]!.query).toMatchObject({ selections: 'itemstats' });
    expect(decodeSelectionBatch('torn', ['itemstats'], clone(liveItemStats), false, { mode: 'strict' }).itemstats).toHaveLength(1);
  });
});

describe('renamed and changed upstream fields', () => {
  const bootlegging = { online_store: { earnings: 1, visits: 2, customers: 3, sales: 4 }, dvd_sales: { action: 1, comedy: 1, drama: 1, fantasy: 1, horror: 1, romance: 1, thriller: 1, sci_fi: 1, total: 8, earnings: 9 }, dvds_copied: 42 };
  test('UserCrimeDetailsBootlegging.dvds_copied is typed; the old dvd_copies name is not accepted', () => {
    const decoded = decodeModel<UserCrimeDetailsBootlegging>('UserCrimeDetailsBootlegging', clone(bootlegging), { mode: 'strict' });
    expect(decoded.dvds_copied).toBe(42);
    expect(Object.keys(decoded)).not.toContain('dvd_copies');
    expect(() => decodeModel('UserCrimeDetailsBootlegging', { ...without(bootlegging, 'dvds_copied'), dvd_copies: 42 })).toThrow('$.dvds_copied');
  });
  test('FactionTerritoryWarsCategoryEnum: finsihed -> finished; the old value still decodes as an unknown enum value', () => {
    expect(knownEnumValues('FactionTerritoryWarsCategoryEnum')).toEqual(['finished', 'ongoing']);
    const warnings = decodeModelWithWarnings('FactionTerritoryWarsCategoryEnum', 'finsihed').warnings;
    expect(warnings).toContainEqual(expect.objectContaining({ kind: 'unknown_enum' }));
    expect(validateModel('FactionTerritoryWarsCategoryEnum', 'finsihed', { mode: 'strict' }).length).toBe(1);
  });
  test('UserPropertyDetailsExtendedWithRent.status, UserTrade.items and TornHalloweenUpgrade.type are gone or optional upstream', () => {
    expect(schemas.UserPropertyDetailsExtendedWithRent!.allOf!.some(branch => branch.required?.includes('status'))).toBe(false);
    expect(schemas.UserTrade!.required).not.toContain('items');
    expect(schemas.TornHalloweenUpgrade!.required ?? []).not.toContain('type');
  });
});

describe('access and parameter changes', () => {
  test('getMyGym, getMyItemModsInformation and getMyPerks need minimal; getTornHalloween is public', () => {
    expect([operationAccessLevels.getMyGym, operationAccessLevels.getMyItemModsInformation, operationAccessLevels.getMyPerks, operationAccessLevels.getTornHalloween]).toEqual(['minimal', 'minimal', 'minimal', 'public']);
    expect(selectionAccessLevels.user?.gym).toBe('minimal');
    expect(selectionAccessLevels.torn?.halloween).toBe('public');
  });
  test('getMyInventory requires cat (exact operation and resource helper)', async () => {
    expect(operationDefinitions.getMyInventory!.parameters.find(p => p.name === 'cat')?.required).toBe(true);
    expect(() => operationPlan('getMyInventory', {})).toThrow('cat');
    expect(operationPlan('getMyInventory', { cat: 'Melee' }).requests[0]!.query).toMatchObject({ cat: 'Melee' });
    const { sdk } = mockSdk([]);
    await expect(sdk.user().inventoryRaw()).rejects.toThrow("'cat'");
  });
  test('getUserDisplayCase takes a user id or a discord id', () => {
    const id = operationDefinitions.getUserDisplayCase!.parameters.find(p => p.name === 'id')!;
    expect(JSON.stringify(id.schema)).toContain('UserDiscordPathId');
    expect(operationPlan('getUserDisplayCase', { id: 1 }).requests[0]!.path).toBe('/user/1/display');
    expect(operationPlan('getUserDisplayCase', { id: '123456789012345678' }).requests[0]!.path).toBe('/user/123456789012345678/display');
  });
});

function without<T extends object, K extends keyof T>(value: T, key: K): Omit<T, K> { const { [key]: _omitted, ...rest } = value; return rest; }
