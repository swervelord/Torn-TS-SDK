# Torn-TS-SDK

Typed TypeScript client for the [Torn](https://www.torn.com) API: every v2 endpoint typed, several selections per
request, pagination, multi-key pools, rate limiting and retries handled for you.

- **Supports Torn API v2 6.24.1** (all 250 endpoints); the few selections only v1 serves are routed to v1 automatically.
- **Runs on** Node.js 20+, Bun, Deno 2, browsers, Cloudflare Workers and userscripts. No runtime dependencies.
- Compiled ESM with `.d.ts` types; `strict` TypeScript with `module: nodenext` or `bundler` works out of the box.

## Install

The package is not on npm yet. Install the tagged release straight from GitHub:

```sh
npm install github:swervelord/Torn-TS-SDK#v1.1.0
bun add github:swervelord/Torn-TS-SDK#v1.1.0
```

The compiled `dist/` is part of the tag, so nothing is built on install. Each GitHub release also has the packed
tarball attached:
`npm install https://github.com/swervelord/Torn-TS-SDK/releases/download/v1.1.0/torn-ts-sdk-1.1.0.tgz`.

**Deno:** run one of the commands above in your project folder, then import `torn-ts-sdk` as usual
(`deno run --allow-env --allow-read --allow-net main.ts`).

**Browsers and userscripts:** the Torn API accepts cross-origin requests with the `Authorization` header, so the SDK
works from a web page. Bundle it into your page or userscript (Vite, esbuild, webpack); the build contains no Node
built-ins. Pass the key explicitly there, and never ship your own key in a public page: ask each user for theirs.

Entry points: `torn-ts-sdk` (everything), `torn-ts-sdk/models` (types only), `torn-ts-sdk/generated` (endpoint
operations and schemas), `torn-ts-sdk/testing` (mocks for your own tests).

## Quickstart

Create an API key at <https://www.torn.com/preferences.php#tab=api> (a Public key is enough here), then:

```sh
export TORN_API_KEY=your_key   # or put TORN_API_KEY=... in a .env file
```

```ts
import { TornSdk } from "torn-ts-sdk";

const sdk = await TornSdk.fromEnv(); // reads TORN_API_KEY (or TORN_API_KEYS) from the environment or ./.env
const { profile } = await sdk.user().profile(); // no id: the key's owner
console.log(`${profile.name} [${profile.id}], level ${profile.level}: ${profile.status.description}`);
```

Pass an id to look up someone else: `sdk.user().profile(4)`.

## Authentication & keys

- Keys are sent in the `Authorization: ApiKey <key>` header, never in the URL. They never appear in errors, hook
  events, `JSON.stringify` or `console.log` output; at most `***` plus the last four characters is shown.
- Without the environment, pass keys directly. Several keys form a pool: requests rotate across healthy keys, and a key
  Torn rejects is taken out of rotation while the others carry on.

```ts
import { TornSdk } from "torn-ts-sdk";

const one = TornSdk.withKey("your-key");
const pool = TornSdk.withApiKeys(["key-a", "key-b"]);
console.log(one.keyStates(), pool.keyStates()); // per key: redacted hint, healthy / rate_limited / disabled, budget left
```

`fromEnv()` also reads `TORN_API_KEYS` (comma-separated), `TORN_MAX_ATTEMPTS`, `TORN_HTTP_TIMEOUT_SECS`,
`TORN_MAX_IN_FLIGHT`, `TORN_VALIDATION` (`tolerant` or `strict`), `TORN_CACHE_TTL_SECS` and a few more; see
[`.env.example`](.env.example). The process environment wins over `.env`, and blank values count as unset.

## Typed calls

There are two typed layers; both return decoded, typed responses.

- **Resource helpers** mirror Torn's selections: `sdk.user()`, `.faction()`, `.company()`, `.market()`, `.torn()`,
  `.racing()`, `.forum()`, `.property()`, `.key()`. Pass an id, an options object, or nothing for "my own".
- **Endpoint methods** on `sdk.openapi()` map one-to-one to the v2 endpoints, with typed parameters
  (`getUserProfile({ id })`, `getFactionMembers({ id })`, `getMarketItemMarketItem({ id })`). Editor tooltips show each
  endpoint's description and required key access.

```ts
import { TornSdk } from "torn-ts-sdk";

const sdk = await TornSdk.fromEnv();

// Faction members: your own faction, or pass a faction id.
const { members } = await sdk.faction().members();
for (const member of members) console.log(member.name, member.level, member.status.state, member.last_action.relative);

// Item market listings for an item (206 = Xanax).
const { itemmarket } = await sdk.market().itemmarket(206);
console.log(itemmarket.item.name, itemmarket.listings.slice(0, 3).map(listing => listing.price));

// The same endpoint through its endpoint method, with its own parameters.
const page = await sdk.openapi().getMarketItemMarketItem({ id: 206, limit: 10 });
console.log(page.itemmarket.item.average_price);
```

Ids too large for a JavaScript number arrive as `bigint`, so integer fields are typed `number | bigint`.

## Batching

Torn lets you request several selections of one resource in a single call. `select()` does that and infers the exact
type of the combined result; asking for a selection that cannot be combined is a compile error.

```ts
import { TornSdk } from "torn-ts-sdk";

const sdk = await TornSdk.fromEnv();
const data = await sdk.user().select(["profile", "bars", "money"]); // one HTTP request, needs a Limited key
console.log(data.profile.name, data.bars.energy.current, data.money.wallet);
```

`selectWithReport()` also returns the HTTP calls made. Selections Torn only serves from their own endpoint are sent as
separate requests automatically, and if Torn refuses a combination the SDK splits it once and requests each selection
on its own. `selectSettled()` keeps the selections that worked when one of them fails. Details:
[docs/BATCHING.md](docs/BATCHING.md).

## Pagination

Endpoints that return pages (attacks, logs, news, revives, item market and others) have a pager under `sdk.pagers()`.
`items()` yields typed items across pages, `pages()` yields whole pages and `collect()` gathers all items.

```ts
import { TornSdk } from "torn-ts-sdk";

const sdk = await TornSdk.fromEnv();

// Your latest 250 attacks (needs a Limited key), 100 per request.
for await (const attack of sdk.pagers().getMyAttacks({ limit: 100 }, { limit: 250 }).items()) {
  console.log(attack.id, attack.attacker?.name ?? "someone", "->", attack.defender.name, attack.result);
}

// Your faction's attack news, at most 5 pages.
const news = await sdk.pagers().getMyFactionNews({ cat: "attack" }, { maxPages: 5 }).collect();
console.log(news.length);

// Attacks by ID instead of timestamp: with sortby "id", from/to are attack IDs.
const byId = await sdk.pagers().getMyAttacks({ sortby: "id", from: 1_000_000, sort: "ASC" }, { maxPages: 2 }).collect();
console.log(byId.length);

// Forum search (Public key): 20 posts per page, at most 20 searches per player per minute.
for await (const post of sdk.pagers().searchForumPosts({ name: '+xanax -sell "buy now"', filters: "titles" }, { maxPages: 2 }).items()) {
  console.log(post.thread_title, post.author.username);
}
```

Pagers share the client's rate limiter and stop at `maxPages`, `limit`, an `AbortSignal` or a `deadlineMs`.

## Errors

Every error extends `SdkError`. Errors returned by Torn are `ApiError` with Torn's `code`; `TornErrorCode` names them.

| Code | Meaning | What the SDK does |
| --- | --- | --- |
| 2 | Incorrect key | Disables that key for the client's lifetime and retries with the next key |
| 5 | Too many requests | Marks the key rate-limited, then uses another key or waits for its window |
| 8 | IP blocked | Fails immediately |
| 13 | Key disabled due to owner inactivity | Disables the key and tries the next one |
| 14 | Daily read limit reached | Disables the key until the next UTC midnight |
| 16 | Access level of the key too low | Tries another key; fails if none can make the call |
| 18 | Key paused by its owner | Disables the key and tries the next one |
| 12, 17, 24 | Temporary Torn errors | Retried with backoff |

When no usable key is left the call fails with `NoUsableKeysError`, which carries the last Torn error.

```ts
import { ApiError, NoUsableKeysError, TornErrorCode, TornSdk } from "torn-ts-sdk";

const sdk = await TornSdk.fromEnv();
try {
  await sdk.user().money();
} catch (error) {
  if (error instanceof NoUsableKeysError) console.error("No working key left:", error.last?.message);
  else if (error instanceof ApiError && error.code === TornErrorCode.AccessLevelTooLow) console.error("This key needs Limited access");
  else if (error instanceof ApiError) console.error(`Torn error ${error.code}: ${error.message}`);
  else throw error;
}
```

Torn currently answers errors with HTTP 200. Pass `httpStatusCodes: true` to opt in to real HTTP statuses
(`X-Http-Status-Codes: true`, v2 only); Torn plans this as the v2 default on June 1, 2027. Either way the JSON error body
is decoded into `ApiError` with `code` and `status`.

Other errors: `HttpError` (non-2xx without a Torn error body), `TransportError` / `TimeoutError` (network),
`DecodeError` (the response did not match the expected shape; it holds the JSON path and the raw body),
`AccessLevelError` (refused before sending, see below), `DeadlineExceededError` and `CancelledError`. `isRetryable`,
`isKeyError`, `isRateLimit` and `isAccessError` classify any thrown value. `error.errorKind` (or `errorKind(error)` for any
thrown value) is a stable, coarse kind: `api`, `http`, `transport`, `decode`, `validation`, `no_usable_keys`, `timeout`
or `cancelled`.

## Rate limits & retries

- Torn allows **100 requests per user per rolling 60 seconds**, shared by all keys of that player, and **5,000 per IP
  per rolling 60 seconds**. Each request ages out on its own; there is no fixed-minute reset. The SDK tracks a
  rolling 60-second window per key and waits rather than send a request Torn would reject. Tell it which keys belong to
  the same player with `rateLimits: { keyGroups: [["key-a", "key-b"]] }`, or let it find out with `detectKeyOwners: true`.
- A client-wide rolling budget of 5,000 requests covers Torn's per-IP limit (`rateLimits.perIpPerMinute`). Budgets are
  local to this client: other processes or services sharing the same key owner or IP are invisible to it. When key
  ownership is unknown, each key is budgeted on its own.
- Torn logs requests it serves from its own cache (`is_cached` in `/key/log`), but those do not use key quota. Responses
  served from the SDK's optional cache make no request at all.
- If Torn still answers code 5, that key waits out its window and another key with budget is used right away.
- Temporary failures (codes 12, 17, 24, HTTP 429 and 5xx, network errors) are retried with exponential backoff and
  jitter (500 ms doubling up to 30 s), honoring `Retry-After`. `maxAttempts` (default 4) caps the sends per key.
- An `AbortSignal` cancels waits and requests; `deadlineMs` bounds the whole call, including waits and retries.

```ts
import { TornSdk } from "torn-ts-sdk";

const sdk = TornSdk.withApiKeys(["key-a", "key-b"], { maxAttempts: 3, rateLimits: { keyGroups: [["key-a", "key-b"]] } });
const someone = await sdk.openapi().getUserProfile({ id: 4 }, { signal: AbortSignal.timeout(10_000), deadlineMs: 8_000 });
console.log(someone.profile.name);
```

Torn does not allow routing API traffic through proxies, so the SDK has no proxy option.

## Access levels

Torn keys are Public, Minimal, Limited, Full or Custom, and each selection needs a minimum level. For example
`profile` and `basic` work with any key, `bars` and faction `news` need Minimal, `attacks` and `money` need Limited, and
`log` needs Full. Each endpoint's tooltip names its level, and it is available at runtime:

```ts
import { operation, requiredAccess } from "torn-ts-sdk";

console.log(operation("getMyAttacks")?.access); // "limited"
console.log(requiredAccess("user", ["profile", "bars", "log"])); // "full"
```

With `checkAccess: true` and known key levels (`keyAccess`, or `sdk.client().detectKeyAccess()`, which asks Torn), a
call no key can make fails before sending with an `AccessLevelError` naming the required level.

## Forward compatibility

Torn adds fields and enum values without notice. By default the SDK keeps working:

- Unknown fields and enum values decode and are preserved; enum types are open (`"Male" | ... | (string & {})`).
- Unknown selections and parameters are passed through to Torn unchanged.
- A few known mistakes in Torn's spec are corrected when decoding; the list is exported as `SPEC_OVERRIDES`.

Set `validation: "strict"` (or `TORN_VALIDATION=strict`) to turn unexpected data into a `DecodeError` instead, which is
useful in tests. `decodeModelWithWarnings()` shows what tolerant decoding let through.

## Caching

Off by default. Pass a cache (the built-in `MemoryCache` or your own store) to reuse responses for as long as Torn
itself caches them (per-endpoint cache notes from the spec, otherwise 29 seconds). Errors are never cached, and a cached
response is only served to keys of the same player.

```ts
import { MemoryCache, TornSdk } from "torn-ts-sdk";

const sdk = TornSdk.withApiKeys(["key-a"], {}, { cache: new MemoryCache({ maxEntries: 500 }) });
```

`TORN_CACHE_TTL_SECS` turns on an in-memory cache for `fromEnv()` clients.

## Hooks

Observe every request for logging or metrics. Events never contain a key, and an exception thrown by a hook never
breaks a request.

```ts
import { TornSdk } from "torn-ts-sdk";

const sdk = TornSdk.withApiKeys(["key-a"], {
  hooks: {
    onResponse: event => console.log(event.operation, event.status, event.durationMs),
    onRetry: event => console.warn("retrying", event.operation, "attempt", event.attempt),
  },
});
```

## Testing

`torn-ts-sdk/testing` lets you test your bot or app without network access or real waits: a scripted transport, canned
Torn responses and errors, and a virtual clock.

```ts
import { jsonResponse, mockSdk, tornError } from "torn-ts-sdk/testing";

const status = { description: "Okay", details: null, state: "Okay", color: "green", until: null };
const { sdk, transport } = mockSdk([
  tornError(17), // backend error: retried
  jsonResponse({ profile: { id: 1, name: "Tester", level: 5, gender: "Male", status } }),
]);
const { profile } = await sdk.user().basic();
console.log(profile.name, transport.requests.length); // "Tester" 2
```

## Raw access

For anything the typed layer does not cover, including selections newer than this SDK:

```ts
import { TornSdk } from "torn-ts-sdk";

const sdk = await TornSdk.fromEnv();
const basic = await sdk.client().get("/user/basic"); // any v2 path, raw JSON
const stocks = await sdk.client().get("/torn/", { selections: "stocks" }, { apiVersion: "v1" });
console.log(basic, stocks);
```

The HTTP layer (`HttpTransport`) can be replaced entirely, for example with a userscript manager's request function.

## Helpers

`tornUrls` builds links to Torn pages (`tornUrls.profile(4)`, `tornUrls.attack(4)`, `tornUrls.faction(9)`,
`tornUrls.itemMarket(206)`, ...). `fromTornTimestamp` / `toTornTimestamp` convert Torn's Unix-second timestamps to and
from `Date`; `tctNow`, `formatTct`, `nextTctMidnight` and `msUntilTctMidnight` work in Torn City Time (UTC).
`SDK_VERSION` and `SPEC_VERSION` report the package and Torn API versions.

## Versioning

Semantic versioning. Supporting a new Torn API spec without breaking your code is a minor release; anything that
breaks existing code is a major release. [CHANGELOG.md](CHANGELOG.md) lists each release and the Torn API version it
supports.

## Regenerating from a new Torn API spec

For maintainers; needs [Bun](https://bun.sh) 1.4.4 or newer.

```sh
bun install --frozen-lockfile
bun tools/refresh.ts          # download the current spec (or --spec FILE); updates capabilities and spec/metadata.json
bun run generate              # regenerate src/generated from the spec
bun run check                 # typecheck, tests, generator drift checks and the build (rewrites dist/)
bun run typing-gap-report     # which selections are fully typed
```

When Torn adds endpoints, add their access levels to `spec/shared/access-levels.json` (the generator stops with an
error naming the missing operation). New selections also need a helper in `src/wrapper/` and an entry in
`src/wrapper/manifest.ts`; `bun run generate:manual` and `bun run generate:batch` then rebuild the facade types. Commit the rebuilt `dist/` with the
sources; CI fails when it is stale. `bun run smoke:pack` installs the packed tarball into fresh Node, Bun, Deno and
`tsc` projects.

## License

MIT. See [LICENSE](LICENSE).
