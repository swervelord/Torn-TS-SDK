import type { AccessLevel } from "./generated/access-levels.js";
import type { ValidationMode } from "./schema.js";
/** JSON values are deliberately distinct from `any` and arbitrary JS objects. */
/** Unsafe integral JSON tokens use bigint; ordinary API numbers remain number. */
export type Integer = number | bigint;
export type JsonValue = null | boolean | number | bigint | string | JsonValue[] | JsonObject;
export interface JsonObject {
    [key: string]: JsonValue;
}
export type ApiVersion = "v1" | "v2";
export type HttpMethod = "GET";
export type RequestStrategy = "generic-combined" | "generic-single" | "direct-endpoint" | "version-fallback";
export interface ExecutionOptions {
    /** Total HTTP sends allowed for each planned request. */
    maxAttempts?: number;
    requestTimeoutMs?: number;
    /** Aborts quota waits, retry sleeps and in-flight requests. */
    signal?: AbortSignal;
    /** Use this key for the request instead of the pool (sent in the Authorization header on v2). */
    apiKey?: string;
    /** Skip the response cache for this call. */
    noCache?: boolean;
    /**
     * Overall time budget for the whole call in ms: bounds rate-limit waits, retry backoff and in-flight
     * sends across every retry, rotation and split. Exceeding it fails with `DeadlineExceededError` (kind `timeout`),
     * unlike `requestTimeoutMs`, which bounds one send and is retried as a transport error.
     */
    deadlineMs?: number;
}
export interface DataRequestOptions {
    id?: string;
    filters?: Record<string, string>;
    pathArgs?: Record<string, string>;
    legacySelections?: string[];
    executionOptions?: ExecutionOptions;
}
/** Optional builder syntax alongside ordinary typed object literals. Durations are milliseconds. */
export declare const ExecutionOptions: {
    new (options?: ExecutionOptions): {
        maxAttempts?: number;
        requestTimeoutMs?: number;
        signal?: AbortSignal;
        apiKey?: string;
        noCache?: boolean;
        deadlineMs?: number;
        withMaxAttempts(value: number): /*elided*/ any;
        withRequestTimeout(value: number): /*elided*/ any;
        withSignal(value: AbortSignal): /*elided*/ any;
        withDeadline(ms: number): /*elided*/ any;
        toJSON(): object;
    };
    default(): {
        maxAttempts?: number;
        requestTimeoutMs?: number;
        signal?: AbortSignal;
        apiKey?: string;
        noCache?: boolean;
        deadlineMs?: number;
        withMaxAttempts(value: number): /*elided*/ any;
        withRequestTimeout(value: number): /*elided*/ any;
        withSignal(value: AbortSignal): /*elided*/ any;
        withDeadline(ms: number): /*elided*/ any;
        toJSON(): object;
    };
};
export declare const DataRequestOptions: {
    new (options?: DataRequestOptions): {
        id?: string;
        filters: Record<string, string>;
        pathArgs: Record<string, string>;
        legacySelections: string[];
        executionOptions: ExecutionOptions;
        withId(value: string | Integer): /*elided*/ any;
        withFilter(name: string, value: string): /*elided*/ any;
        withPathArg(name: string, value: string): /*elided*/ any;
        withLegacySelection(value: string): /*elided*/ any;
        withExecutionOptions(value: ExecutionOptions): /*elided*/ any;
        withMaxAttempts(value: number): /*elided*/ any;
        withRequestTimeout(value: number): /*elided*/ any;
        withDeadline(ms: number): /*elided*/ any;
        /** The execution options' `apiKey` is redacted in JSON and inspect output. */
        toJSON(): object;
        toString(): string;
    };
    default(): {
        id?: string;
        filters: Record<string, string>;
        pathArgs: Record<string, string>;
        legacySelections: string[];
        executionOptions: ExecutionOptions;
        withId(value: string | Integer): /*elided*/ any;
        withFilter(name: string, value: string): /*elided*/ any;
        withPathArg(name: string, value: string): /*elided*/ any;
        withLegacySelection(value: string): /*elided*/ any;
        withExecutionOptions(value: ExecutionOptions): /*elided*/ any;
        withMaxAttempts(value: number): /*elided*/ any;
        withRequestTimeout(value: number): /*elided*/ any;
        withDeadline(ms: number): /*elided*/ any;
        /** The execution options' `apiKey` is redacted in JSON and inspect output. */
        toJSON(): object;
        toString(): string;
    };
};
export interface PlanRequestData {
    resource: string;
    selections: string[];
    id?: string;
    filters?: Record<string, string>;
    pathArgs?: Record<string, string>;
    legacySelections?: string[];
}
export interface PlannedRequest {
    resource: string;
    path: string;
    method: HttpMethod;
    query: Record<string, string>;
    selections: string[];
    strategy: RequestStrategy;
    fallbackSplit: SplitRequest[];
    apiVersion: ApiVersion;
    /** Generated operationId for exact `openapi()` requests. */
    operation?: string;
    /** Required key access level when known. */
    access?: AccessLevel;
    /** Response-cache TTL from the spec's cache notes; used only when a cache is configured. */
    cacheTtlMs?: number;
}
export type SplitRequest = Omit<PlannedRequest, "fallbackSplit">;
export interface RequestPlan {
    resource: string;
    requests: PlannedRequest[];
}
export interface ExecutedCall {
    apiVersion: ApiVersion;
    resource: string;
    path: string;
    method: HttpMethod;
    query: Record<string, string>;
    selections: string[];
    strategy: RequestStrategy;
    /** Credential used for the call. Deliberately redacted by SDK inspect/JSON output. */
    readonly keyUsed: string;
    /** `***` + last four characters of the key. */
    readonly keyHint: string;
    status: number;
    fallback: boolean;
    /** Served from the response cache; no HTTP send happened. */
    cached?: boolean;
}
export interface ExecutionReport {
    mergedJson: JsonValue;
    calls: ExecutedCall[];
    /** Selections whose per-selection request still failed after a code-4 split; the rest are merged. */
    selectionErrors?: Record<string, Error>;
    /** The per-selection failure list: empty when every selection was served. */
    failures: SelectionFailure[];
    deserialize<T>(decoder?: Decoder<T>): T;
    /** Raw JSON of one top-level field (for example one selection of a batch). */
    field(name: string): JsonValue | undefined;
    /**
     * Decode one top-level field: with a generated schema name (in the client's validation mode), a decoder function, or
     * as a JSON copy. A missing field is a `DecodeError`; other fields are unaffected.
     */
    decodeField<T>(name: string, decoder?: string | Decoder<T>): T;
}
/** One failed request of a split batch: its selections and its own error. */
export interface SelectionFailure {
    selections: string[];
    code?: number;
    message: string;
    error: Error;
}
export interface TextExecutionReport {
    body: string;
    calls: ExecutedCall[];
}
export type Decoder<T> = (value: JsonValue) => T;
export interface RateLimitConfig {
    /** Requests per key (or key group) per rolling window. Default 100. */
    perKeyPerMinute: number;
    /** Requests from this client's IP per rolling window, across every key. Default 5000. */
    perIpPerMinute: number;
    /** Rolling window length in milliseconds. Default 60 000. */
    windowMs: number;
    /** Keys owned by the same Torn user share one budget. */
    keyGroups?: string[][];
}
/** Redacted per-request lifecycle data handed to hooks. Never contains a full key. */
export interface RequestEvent {
    /** operationId, or `resource:selections` for planner requests. */
    operation: string;
    method: HttpMethod;
    apiVersion: ApiVersion;
    /** Request URL without any key. */
    url: string;
    /** 1-based send number for this planned request, on every event. */
    attempt: number;
    keyHint: string;
    status?: number;
    durationMs?: number;
    /** Torn error code of the response / retry / failure, on every event that has one. */
    errorCode?: number;
}
export interface RetryEvent extends RequestEvent {
    delayMs: number;
    reason: string; /** Same as `errorCode`. */
    code?: number;
}
export interface ErrorEvent extends RequestEvent {
    error: Error;
}
export interface ClientHooks {
    onRequest?(event: RequestEvent): void;
    onResponse?(event: RequestEvent): void;
    onRetry?(event: RetryEvent): void;
    onError?(event: ErrorEvent): void;
}
export interface ExecutorConfig {
    baseUrlV2: string;
    baseUrlV1: string;
    timeoutMs: number;
    userAgent: string;
    /**
     * Opt in to Torn's v2 HTTP status codes (`X-Http-Status-Codes: true`, default false). Torn then answers errors with
     * their real status (403, 429, ...) instead of 200; the JSON error envelope is decoded either way. Torn announced
     * this becomes the v2 default on June 1, 2027. Never sent to v1.
     */
    httpStatusCodes?: boolean;
    /**
     * Sends per key for one planned request: backoff, HTTP and network retries on the same key (default 4).
     * Key rotations (`rotate_key`, code 5 moving to another key) do not count; they are bounded by the pool.
     */
    maxAttempts: number;
    /** Base backoff delay in ms: `base * 2^(n-1)` (default 500). */
    networkRetryBackoffMs: number;
    /** Backoff cap in ms (default 30 000). */
    retryMaxDelayMs: number;
    /** Upper bound for a server `Retry-After` (default 120 000 ms). */
    retryAfterCapMs: number;
    /** `full` jitter (default) draws each delay uniformly from [0, backoff]; `none` is deterministic. */
    jitter: "full" | "none";
    rateLimits: RateLimitConfig;
    maxInFlight: number;
    /** Response decoding mode for exact operations and facades (default `tolerant`). */
    validation: ValidationMode;
    /** Fail before sending when the configured keys' access level is known to be too low. */
    checkAccess: boolean;
    /** Known access level per key (filled by `TornClient.detectKeyAccess()` or declared up front). */
    keyAccess: Record<string, AccessLevel>;
    /** Detect each key's owner and access via `key/info` before the first request (for key grouping). */
    detectKeyOwners: boolean;
    hooks?: ClientHooks;
}
/** Injectable timing makes quota, retry, and cancellation behavior testable without real waits. */
export interface Scheduler {
    now(): number;
    sleep(ms: number, signal?: AbortSignal): Promise<void>;
}
