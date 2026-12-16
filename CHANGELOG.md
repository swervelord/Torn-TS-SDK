# Changelog

## 1.2.0 — 2026-12-15

- Supports Torn API v2 6.28.0 (256 operations, 806 schemas).
- New selections, with typed and raw helpers (and pagers for the paged ones): `user/playerlists`, `user/referrals`, `user/bloodtype`, `company/incomechart` (director only) and `torn/itembonuses` (all bonuses, or by ID).
- `torn/{stockId}/stocks` takes `cat` (`hour`, `day`, `week`, `month`, `year`, `full`) for the chart period.
- `faction/news` takes the `nanostamp` cursor and returns it in `_metadata`. Set it with `withNanostamp`, without `to`, to page past 100 entries in one second.
- Organized crimes: slot users gain `name` and payouts gain `amount` (null when the rewards included items). Both are optional in tolerant decoding so payloads stored earlier still decode; strict mode reports them as missing.
- Fixed: the batch planner dropped `nanostamp` on `user/log`, so `withNanostamp` had no effect there. It now forwards every filter that a requested selection documents.
- Fixed: `key/log` failed to decode when Torn sent a numeric parameter value (`limit`, `from`, `id`, `log`), because the spec documents only strings. The value is now a string or an integer, so typed code that reads it must handle both.
- `user/search` accepts the `isOkay` and `notIsOkay` filters.
- Deprecated by Torn: `user/list`, replaced by `user/playerlists` and removed on June 1, 2027. The same date now applies to crime `filters=<field>` and attack/revive `filters=idFilter`.
- Compatibility note: faction news now has its own response type, `FactionNewsResponse` (previously `NewsResponse`). Company news is unchanged.

## 1.1.0 — 2026-12-12

Supports Torn API v2 6.24.1 (250 endpoints).

- `sdk.forum().search()` / `searchRaw()` and the `searchForumPosts` endpoint method and pager for `GET /v2/forum/search`
  (Public key). It is standalone: batches send it as its own request. Up to 20 posts per page; Torn allows 20 searches
  per player per minute (code 5). Pagers follow Torn's links, including `cursor`, `filters` and `stripTags`.
- `sortby` on faction crimes (`created_at`, `executed_at`, `ready_at`, `expired_at`) and on user and faction `attacks`,
  `attacksfull`, `revives` and `revivesFull` (`timestamp` or `id`; with `id`, `from`/`to` are IDs). Facade options gain
  `withSortBy()`. Crime `filters=<field>` and attack/revive `filters=idFilter` still work but are deprecated; the current
  spec removes them on July 1, 2027 (Torn's December 8 post said June 1).
- `httpStatusCodes: true` sends `X-Http-Status-Codes: true` on v2 requests (off by default). Torn errors decode from
  the JSON envelope on 200 and non-2xx alike, keeping `code` and the real `status`. Torn plans this as the v2 default
  on June 1, 2027. `TransportRequest.headers` carries it to custom transports.
- Key-log rows gain `is_cached` and `parameters`; organized-crime reward items gain `uids`. These are optional in
  tolerant decoding so payloads stored earlier still decode; strict mode reports them as missing.
- `torn/stats` communication accepts the January 1, 2027 shape without `mails_friends`, `mails_coworkers` and
  `mails_spouses` in tolerant mode. Attack `chain: null` and the array form of `itemdetails` were already accepted.

Compatibility notes: `mails_friends`, `mails_coworkers` and `mails_spouses` on `torn/stats` communication are now
optional in the generated types, so strict TypeScript code that reads them must handle `undefined`. Torn removes them on
January 1, 2027. Nothing else changes for existing callers.

## 1.0.0 — 2026-12-05

First public release. Supports Torn API v2 6.22.0.

- Typed access to all 249 Torn API v2 endpoints (`sdk.openapi()`), plus resource helpers for every selection
  (`sdk.user()`, `sdk.faction()`, `sdk.market()`, `sdk.torn()`, ...). Selections only v1 serves are routed to v1.
- Several selections in one request with an inferred result type (`select`, `selectWithReport`, `selectSettled`);
  refused combinations are split and retried automatically.
- Typed pagers for every paginated endpoint (`sdk.pagers()`: `items()`, `pages()`, `collect()`).
- Key pools with failover on key errors (codes 2, 13, 14, 18 and others), per-key rolling rate limits of 100 requests
  per minute with key groups, a per-IP budget, retries with backoff for temporary failures, `AbortSignal` and
  per-call deadlines.
- Typed errors with Torn's error codes (`ApiError`, `NoUsableKeysError`, `DecodeError`, ...); keys are never exposed
  in URLs, errors, logs or hook events.
- Required key access level for every endpoint and selection, with optional checking before a request is sent.
- Tolerant decoding by default (unknown fields and enum values are kept), strict decoding on request.
- Optional response cache, request hooks, a test kit (`torn-ts-sdk/testing`), raw access to any path, Torn URL and
  time helpers.
- Runs on Node.js 20+, Bun, Deno 2, browsers, workers and userscripts; compiled ESM with TypeScript declarations.
