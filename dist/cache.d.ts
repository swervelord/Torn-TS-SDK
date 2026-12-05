import type { JsonValue } from "./types.js";
/** A cached successful JSON response. `expiresAt` uses the executor's scheduler clock (epoch ms). */
export interface CachedResponse {
    value: JsonValue;
    expiresAt: number;
}
/**
 * Pluggable response cache. Off by default; pass one as `TornClient.withApiKeys(keys, config, { cache })`.
 * Only successful JSON responses are stored, never errors. Cache keys contain the request URL and a non-reversible key
 * fingerprint, never a key.
 */
export interface ResponseCache {
    get(key: string): CachedResponse | undefined | Promise<CachedResponse | undefined>;
    set(key: string, entry: CachedResponse, ttlMs: number): void | Promise<void>;
    delete?(key: string): void | Promise<void>;
    clear?(): void | Promise<void>;
}
/** In-memory LRU-ish TTL cache. Expired entries are dropped on read; the oldest entries are evicted past `maxEntries`. */
export declare class MemoryCache implements ResponseCache {
    #private;
    readonly maxEntries: number;
    constructor(options?: {
        maxEntries?: number;
    });
    get(key: string): CachedResponse | undefined;
    set(key: string, entry: CachedResponse): void;
    delete(key: string): void;
    clear(): void;
    get size(): number;
    toJSON(): object;
}
