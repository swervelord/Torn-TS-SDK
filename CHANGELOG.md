# Changelog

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
