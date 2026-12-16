/**
 * Torn API 6.28.0 contract bump: player lists, referrals, blood type, company income chart, item bonuses,
 * the faction news `nanostamp` cursor, and crime payout amounts.
 */
import { describe, expect, test } from 'bun:test';
import { decodeModel } from '../src/generated/runtime.ts';
import { operationAccessLevels } from '../src/generated/access-levels.ts';
import { mockSdk, jsonResponse } from '../src/testing.ts';
import { FactionOptions } from '../src/wrapper/faction.ts';
import { TornOptions } from '../src/wrapper/torn.ts';
import { UserOptions } from '../src/wrapper/user.ts';

const bloodType = {"bloodtype":{"type":"AB-","bag":{"id":739,"name":"Blood Bag : AB-"},"compatible_bags":[{"id":739,"name":"Blood Bag : AB-"}]}};
const incomeChart = {"incomechart":{"chart":[{"timestamp":1765756800,"income":500,"stock":[{"id":1,"income":500,"amount":5}]}],"totals":{"income":500,"amount":5,"stock":[{"id":1,"income":500,"amount":5}]}}};
const itemBonuses = {"itembonuses":[{"id":1,"name":"Achilles","description":"Increased foot damage","type":"Weapon","items":[1,2]}]};
const referrals = {"referrals":[{"id":1,"name":"A","level":5,"status":{"description":"Okay","details":null,"state":"Okay","color":"green","until":null},"signed_up":1,"last_action":{"status":"Offline","timestamp":1,"relative":"1 hour ago"}}],"_metadata":{"links":{"next":null,"prev":null},"total":1}};
const news = {"news":[],"_metadata":{"links":{"next":null,"prev":null},"nanostamp":"1765756800000000001"}};
const nextLink = "https://api.torn.com/v2/user/playerlists?cat=targets&limit=1&offset=1";
const players = (next: string | null) => ({"playerlists":[{"id":1,"name":"A","level":5,"faction_id":null,"description":null,"status":{"description":"Okay","details":null,"state":"Okay","color":"green","until":null},"last_action":{"status":"Offline","timestamp":1,"relative":"1 hour ago"}}],"_metadata":{"links":{"next":next,"prev":null}}});

describe('6.28.0 selections', () => {
  test('helpers decode strict spec payloads', async () => {
    const { sdk } = mockSdk([bloodType, { bloodtype: null }, referrals, incomeChart, itemBonuses].map(body => jsonResponse(body)), { config: { validation: 'strict' } });
    expect((await sdk.user().bloodtype()).bloodtype?.type).toBe('AB-');
    expect((await sdk.user().bloodtype()).bloodtype).toBeNull();
    expect((await sdk.user().referrals()).referrals[0]!.signed_up).toBe(1);
    expect((await sdk.company().incomechart()).incomechart.totals.income).toBe(500);
    expect((await sdk.torn().itembonuses()).itembonuses[0]!.items).toEqual([1, 2]);
  });
  test('access levels', () => {
    expect(operationAccessLevels).toMatchObject({ getMyBloodType: 'minimal', getMyReferrals: 'minimal', getMyPlayerLists: 'limited', getMyCompanyIncomeChart: 'limited', getTornItemBonuses: 'public' });
  });
  test('player lists send cat and page through the next link', async () => {
    const { sdk, transport } = mockSdk([jsonResponse(players(nextLink)), jsonResponse(players(null)), jsonResponse(players(null))]);
    const names: string[] = [];
    for await (const player of sdk.pagers().getMyPlayerLists({ cat: 'targets' }).items()) names.push(player.name);
    expect(names).toEqual(['A', 'A']);
    expect(transport.requests[0]!.query).toMatchObject({ cat: 'targets' });
    expect(transport.requests[1]!.query).toMatchObject({ offset: '1' });
    expect((await sdk.user().playerlists(new UserOptions({ base: { cat: 'friends' } }))).playerlists[0]!.description).toBeNull();
    expect(transport.requests[2]!.query).toMatchObject({ cat: 'friends' });
  });
  test('item bonuses accept ids; faction news carries the nanostamp cursor both ways', async () => {
    const { sdk, transport } = mockSdk([jsonResponse(itemBonuses), jsonResponse(news)]);
    await sdk.torn().itembonuses(new TornOptions({ ids: '1,2' }));
    expect(decodeURIComponent(transport.requests[0]!.url)).toContain('1,2');
    const options = new FactionOptions({ base: { cat: 'main' } });
    options.base = options.base.withNanostamp('1765756800000000001');
    const page = await sdk.faction().news(options);
    expect(transport.requests[1]!.query).toMatchObject({ nanostamp: '1765756800000000001' });
    expect(page._metadata.nanostamp).toBe('1765756800000000001');
  });
  test('key-log parameter values are strings or integers', () => {
    const log = {"log":[{"timestamp":1,"type":"user","selections":"log","id":null,"comment":null,"ip":"203.0.113.9","parameters":[{"name":"limit","value":2},{"name":"cat","value":"main"}],"is_cached":false}]};
    expect(decodeModel<any>('KeyLogResponse', log, { mode: 'strict' }).log[0].parameters.map((item: { value: unknown }) => item.value)).toEqual([2, 'main']);
  });
  test('crime payout amount: money, items (null) and payloads stored before 6.28.0', () => {
    const stored = {"type":"balance","percentage":80,"paid_by":1,"paid_at":2};
    expect(decodeModel<any>('FactionCrimeRewardPayout', { ...stored, amount: 5_000_000_000 }, { mode: 'strict' }).amount).toBe(5_000_000_000);
    expect(decodeModel<any>('FactionCrimeRewardPayout', { ...stored, amount: null }, { mode: 'strict' }).amount).toBeNull();
    expect(decodeModel<any>('FactionCrimeRewardPayout', stored, { mode: 'tolerant' }).amount).toBeUndefined();
    expect(() => decodeModel('FactionCrimeRewardPayout', stored, { mode: 'strict' })).toThrow('amount');
  });
});
