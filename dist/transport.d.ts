import type { ApiVersion, HttpMethod } from "./types.js";
export { sanitizeErrorMessage } from "./redact.js";
export interface TransportRequest {
    baseUrl: string;
    path: string;
    method: HttpMethod;
    query: Record<string, string>;
    /** Sent as `Authorization: ApiKey <key>` on v2 and v1 alike; never in the URL. */
    apiKey: string;
    apiVersion?: ApiVersion;
    timeoutMs?: number;
    signal?: AbortSignal;
    /** Extra request headers set by the SDK (for example `X-Http-Status-Codes` on v2). Custom transports should send them. */
    headers?: Record<string, string>;
}
export interface TransportResponse {
    status: number;
    body: string;
    /** Response headers with lower-cased names (used for `Retry-After`). */
    headers?: Record<string, string>;
}
export interface HttpTransport {
    execute(request: TransportRequest): Promise<TransportResponse>;
}
/** Minimal `fetch` signature so any WHATWG-compatible implementation (undici, node-fetch, a test double) can be injected. */
export type FetchLike = (input: URL | string, init: RequestInit & Record<string, unknown>) => Promise<Response>;
export interface FetchTransportOptions {
    timeoutMs?: number;
    userAgent?: string;
    /** Custom fetch (default: `globalThis.fetch`), for example a test double or an instrumented fetch. */
    fetch?: FetchLike;
}
/**
 * Builds the request URL. No key ever travels in a URL, so a `key` query entry is dropped (keys are sent only
 * in the Authorization header).
 */
export declare function buildUrl(baseUrl: string, path: string, query: Record<string, string>): URL;
/**
 * Portable `fetch` transport for Node >= 20, Bun, Deno, browsers and workers. The SDK has no proxy
 * support: Torn does not allow API traffic to be routed through proxies.
 * Browsers ignore the `User-Agent` header (it is a forbidden header there).
 */
export declare class FetchTransport implements HttpTransport {
    #private;
    readonly timeoutMs: number;
    readonly userAgent: string;
    constructor(timeoutMs?: number, userAgent?: string);
    constructor(options: FetchTransportOptions);
    execute(request: TransportRequest): Promise<TransportResponse>;
    toJSON(): object;
}
