/**
 * Consumer test kit, published as `torn-ts-sdk/testing`: a scripted mock transport with request
 * assertions, a virtual clock, and fixture loading. No network, no real waits.
 */
import { TornClient } from "./client.js";
import { TornSdk } from "./wrapper/index.js";
import { type HttpTransport, type TransportRequest, type TransportResponse } from "./transport.js";
import type { ExecutorConfigInput } from "./config.js";
import type { ExecutorDependencies } from "./executor.js";
import type { ApiVersion, JsonValue, Scheduler } from "./types.js";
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
export declare class MockTransport implements HttpTransport {
    #private;
    readonly requests: RecordedRequest[];
    constructor(script?: ScriptedResponse[] | Responder);
    /** Queue more replies. */
    enqueue(...responses: ScriptedResponse[]): this;
    /** Queue a JSON reply. */
    respondJson(body: unknown, status?: number, headers?: Record<string, string>): this;
    /** Queue a Torn error envelope reply. */
    respondTornError(code: number, message?: string, headers?: Record<string, string>): this;
    /** Queue a network failure. */
    respondNetworkError(message?: string): this;
    /** Queue a reply whose body is a fixture file (read when answered). */
    respondFixture(path: string | URL, status?: number, headers?: Record<string, string>): this;
    /** Replies still queued. */
    get pending(): number;
    /** Replies still queued (same as `pending`). */
    remaining(): number;
    execute(request: TransportRequest): Promise<TransportResponse>;
    /** Throw unless request `index` matches the expectation (path exact; query values as a subset). */
    expectRequest(index: number, expected: {
        path?: string;
        query?: Record<string, string>;
        absentQuery?: string[];
        apiKey?: string;
        apiVersion?: ApiVersion;
    }): RecordedRequest;
    /** Throw unless request `index` (0-based) went to `path` (for example `/v2/user/attacks`). */
    assertRequest(index: number, path: string): RecordedRequest;
    /** Throw unless request `index` carried every `subset` query value. */
    assertQuery(index: number, subset: Record<string, string | number | boolean>): RecordedRequest;
    /** Throw if replies remain queued. */
    assertDone(): void;
}
/** JSON reply helper. */
export declare const jsonResponse: (body: unknown, status?: number, headers?: Record<string, string>) => ScriptedResponse;
/** Torn error envelope reply helper. */
export declare const tornError: (code: number, message?: string) => ScriptedResponse;
/** Virtual clock: `sleep` advances time instantly; every sleep is recorded. */
export declare class VirtualScheduler implements Scheduler {
    time: number;
    readonly sleeps: number[];
    constructor(startMs?: number);
    now(): number;
    /** Move the clock forward by `ms`. */
    advance(ms: number): this;
    /** Set the clock to `ms` (epoch ms). */
    set(ms: number): this;
    sleep(ms: number, signal?: AbortSignal): Promise<void>;
}
export interface MockSdkOptions {
    keys?: string[];
    config?: ExecutorConfigInput;
    dependencies?: ExecutorDependencies;
    startMs?: number;
}
/** A `TornSdk` wired to a MockTransport and a VirtualScheduler (deterministic retries: `jitter: "none"`). */
export declare function mockSdk(script?: ScriptedResponse[] | Responder, options?: MockSdkOptions): {
    sdk: TornSdk;
    client: TornClient<MockTransport>;
    transport: MockTransport;
    clock: VirtualScheduler;
};
/** A Torn error envelope reply (alias of {@link tornError}). */
export declare const tornErrorResponse: (code: number, message?: string) => ScriptedResponse;
/** A network failure reply. */
export declare const networkErrorResponse: (message?: string) => ScriptedResponse;
/** A reply whose body is a fixture file. */
export declare const fixtureResponse: (path: string | URL, status?: number, headers?: Record<string, string>) => ScriptedResponse;
/** A mock client (no facade) on a MockTransport and VirtualScheduler. */
export declare function mockClient(script?: ScriptedResponse[] | Responder, options?: MockSdkOptions): {
    client: TornClient<MockTransport>;
    transport: MockTransport;
    clock: VirtualScheduler;
};
/** Load a fixture's text (file path, file URL or http(s) URL); use {@link loadJsonFixture} for JSON. */
export declare function loadFixture(path: string | URL): Promise<string>;
/** Load a JSON fixture losslessly (int64 values stay exact). */
export declare function loadJsonFixture<T = JsonValue>(path: string | URL): Promise<T>;
