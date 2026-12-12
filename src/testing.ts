/**
 * Consumer test kit, published as `torn-ts-sdk/testing`: a scripted mock transport with request
 * assertions, a virtual clock, and fixture loading. No network, no real waits.
 */
import { TornClient } from "./client.ts";
import { TornSdk } from "./wrapper/index.ts";
import { TransportError, keyHint } from "./errors.ts";
import { buildUrl, type HttpTransport, type TransportRequest, type TransportResponse } from "./transport.ts";
import { readTextFile } from "./capabilities.ts";
import { parseLosslessJson, stringifyLosslessJson } from "./json.ts";
import type { ExecutorConfigInput } from "./config.ts";
import type { ExecutorDependencies } from "./executor.ts";
import type { ApiVersion, JsonValue, Scheduler } from "./types.ts";

/** One scripted reply. `body` objects are serialized as JSON; strings are sent verbatim. */
export interface ScriptedResponse {
  status?: number;
  body?: unknown;
  headers?: Record<string, string>;
  /** Simulate a network failure instead of a response. */
  networkError?: boolean | string;
  /** Reply with the text of this fixture file (path, file URL or http(s) URL), read when the request is answered. */
  fixture?: string | URL;
}
export interface RecordedRequest {
  method: string;
  apiVersion: ApiVersion;
  /** Path relative to the API base, e.g. `/v2/user` or `/user/`. */
  path: string;
  query: Record<string, string>;
  /** Extra request headers the SDK set (never the Authorization header). */
  headers?: Record<string, string>;
  /** Full URL without any key. */
  url: string;
  /**
   * The key the SDK authenticated with (always the Authorization header). Non-enumerable: spreads,
   * `Object.entries`, `JSON.stringify`, `util.inspect` and `String()` never show it; read it directly.
   */
  readonly apiKey: string;
}
export type Responder = (request: RecordedRequest) => ScriptedResponse | undefined;

/** Deterministic HTTP transport: replies from a queue (or a responder function) and records every request. */
export class MockTransport implements HttpTransport {
  readonly requests: RecordedRequest[] = [];
  #queue: ScriptedResponse[] = [];
  #responder?: Responder;
  constructor(script: ScriptedResponse[] | Responder = []) {
    if (typeof script === "function") this.#responder = script; else this.#queue.push(...script);
  }
  /** Queue more replies. */
  enqueue(...responses: ScriptedResponse[]): this { this.#queue.push(...responses); return this; }
  /** Queue a JSON reply. */
  respondJson(body: unknown, status = 200, headers: Record<string, string> = {}): this { return this.enqueue({ status, body, headers }); }
  /** Queue a Torn error envelope reply. */
  respondTornError(code: number, message = "error", headers: Record<string, string> = {}): this { return this.enqueue({ ...tornError(code, message), headers }); }
  /** Queue a network failure. */
  respondNetworkError(message = "mock network error"): this { return this.enqueue({ networkError: message }); }
  /** Queue a reply whose body is a fixture file (read when answered). */
  respondFixture(path: string | URL, status = 200, headers: Record<string, string> = {}): this { return this.enqueue({ status, fixture: path, headers }); }
  /** Replies still queued. */
  get pending(): number { return this.#queue.length; }
  /** Replies still queued (same as `pending`). */
  remaining(): number { return this.#queue.length; }
  async execute(request: TransportRequest): Promise<TransportResponse> {
    request.signal?.throwIfAborted();
    const v1 = request.apiVersion === "v1";
    const url = buildUrl(request.baseUrl, request.path, request.query);
    const recorded = { method: request.method, apiVersion: v1 ? "v1" : "v2", path: url.pathname, query: { ...request.query }, ...(request.headers ? { headers: { ...request.headers } } : {}), url: url.toString() } as RecordedRequest;
    Object.defineProperty(recorded, "apiKey", { value: request.apiKey, enumerable: false });
    const safe = () => ({ ...recorded, apiKey: keyHint(request.apiKey) });
    Object.defineProperty(recorded, "toJSON", { value: safe });
    Object.defineProperty(recorded, Symbol.for("nodejs.util.inspect.custom"), { value: safe });
    Object.defineProperty(recorded, "toString", { value: () => `RecordedRequest(${recorded.method} ${recorded.path})` });
    this.requests.push(recorded);
    const reply = this.#responder?.(recorded) ?? this.#queue.shift();
    if (!reply) throw new Error(`MockTransport: no scripted response for request #${this.requests.length} (${recorded.path})`);
    if (reply.networkError) throw new TransportError(typeof reply.networkError === "string" ? reply.networkError : "mock network error");
    const body = reply.fixture !== undefined ? await readTextFile(reply.fixture) : typeof reply.body === "string" ? reply.body : reply.body === undefined ? "" : stringifyLosslessJson(reply.body as JsonValue);
    const headers = Object.fromEntries(Object.entries(reply.headers ?? {}).map(([name, value]) => [name.toLowerCase(), value]));
    return { status: reply.status ?? 200, body, headers };
  }
  /** Throw unless request `index` matches the expectation (path exact; query values as a subset). */
  expectRequest(index: number, expected: { path?: string; query?: Record<string, string>; absentQuery?: string[]; apiKey?: string; apiVersion?: ApiVersion }): RecordedRequest {
    const request = this.requests[index];
    if (!request) throw new Error(`MockTransport: expected request #${index + 1}, only ${this.requests.length} were sent`);
    const fail = (what: string) => { throw new Error(`MockTransport: request #${index + 1} ${what}`); };
    if (expected.path !== undefined && request.path !== expected.path) fail(`path ${request.path} !== ${expected.path}`);
    if (expected.apiVersion !== undefined && request.apiVersion !== expected.apiVersion) fail(`apiVersion ${request.apiVersion} !== ${expected.apiVersion}`);
    if (expected.apiKey !== undefined && request.apiKey !== expected.apiKey) fail(`used key ${keyHint(request.apiKey)}, expected ${keyHint(expected.apiKey)}`);
    for (const [name, value] of Object.entries(expected.query ?? {})) if (request.query[name] !== value) fail(`query ${name}=${request.query[name]} !== ${value}`);
    for (const name of expected.absentQuery ?? []) if (Object.hasOwn(request.query, name)) fail(`unexpectedly carries query '${name}'`);
    return request;
  }
  /** Throw unless request `index` (0-based) went to `path` (for example `/v2/user/attacks`). */
  assertRequest(index: number, path: string): RecordedRequest { return this.expectRequest(index, { path }); }
  /** Throw unless request `index` carried every `subset` query value. */
  assertQuery(index: number, subset: Record<string, string | number | boolean>): RecordedRequest {
    return this.expectRequest(index, { query: Object.fromEntries(Object.entries(subset).map(([name, value]) => [name, String(value)])) });
  }
  /** Throw if replies remain queued. */
  assertDone(): void { if (this.#queue.length) throw new Error(`MockTransport: ${this.#queue.length} scripted response(s) were not used`); }
}
/** JSON reply helper. */
export const jsonResponse = (body: unknown, status = 200, headers: Record<string, string> = {}): ScriptedResponse => ({ status, body, headers });
/** Torn error envelope reply helper. */
export const tornError = (code: number, message = "error"): ScriptedResponse => ({ status: 200, body: { error: { code, error: message } } });

/** Virtual clock: `sleep` advances time instantly; every sleep is recorded. */
export class VirtualScheduler implements Scheduler {
  time: number;
  readonly sleeps: number[] = [];
  constructor(startMs = 0) { this.time = startMs; }
  now(): number { return this.time; }
  /** Move the clock forward by `ms`. */
  advance(ms: number): this { if (!(ms >= 0)) throw new RangeError("advance() needs a non-negative duration"); this.time += ms; return this; }
  /** Set the clock to `ms` (epoch ms). */
  set(ms: number): this { this.time = ms; return this; }
  async sleep(ms: number, signal?: AbortSignal): Promise<void> { signal?.throwIfAborted(); this.sleeps.push(ms); this.time += ms; }
}

export interface MockSdkOptions {
  keys?: string[];
  config?: ExecutorConfigInput;
  dependencies?: ExecutorDependencies;
  startMs?: number;
}
/** A `TornSdk` wired to a MockTransport and a VirtualScheduler (deterministic retries: `jitter: "none"`). */
export function mockSdk(script: ScriptedResponse[] | Responder = [], options: MockSdkOptions = {}): { sdk: TornSdk; client: TornClient<MockTransport>; transport: MockTransport; clock: VirtualScheduler } {
  const transport = new MockTransport(script), clock = new VirtualScheduler(options.startMs ?? 0);
  const client = TornClient.withTransport(transport, options.keys ?? ["TEST_KEY_0000001"], { jitter: "none", ...options.config }, { scheduler: clock, ...options.dependencies });
  return { sdk: new TornSdk(client), client, transport, clock };
}
/** A Torn error envelope reply (alias of {@link tornError}). */
export const tornErrorResponse = tornError;
/** A network failure reply. */
export const networkErrorResponse = (message = "mock network error"): ScriptedResponse => ({ networkError: message });
/** A reply whose body is a fixture file. */
export const fixtureResponse = (path: string | URL, status = 200, headers: Record<string, string> = {}): ScriptedResponse => ({ status, fixture: path, headers });
/** A mock client (no facade) on a MockTransport and VirtualScheduler. */
export function mockClient(script: ScriptedResponse[] | Responder = [], options: MockSdkOptions = {}): { client: TornClient<MockTransport>; transport: MockTransport; clock: VirtualScheduler } {
  const { client, transport, clock } = mockSdk(script, options);
  return { client, transport, clock };
}
/** Load a fixture's text (file path, file URL or http(s) URL); use {@link loadJsonFixture} for JSON. */
export async function loadFixture(path: string | URL): Promise<string> {
  return readTextFile(path);
}
/** Load a JSON fixture losslessly (int64 values stay exact). */
export async function loadJsonFixture<T = JsonValue>(path: string | URL): Promise<T> {
  return parseLosslessJson(await readTextFile(path)) as T;
}
