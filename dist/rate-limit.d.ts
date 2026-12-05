import type { RateLimitConfig } from "./types.js";
export type AcquireResult = {
    acquired: true;
} | {
    acquired: false;
    waitMs: number;
};
declare const INSPECT: unique symbol;
/**
 * Per-key (or per key group) budgets plus one client-wide IP budget over a rolling window
 * (default 100 requests / 60 s per key, 5000 / 60 s per IP). Keys declared in one group (same Torn user) share a budget.
 * Torn does not allow proxies, so there is exactly one IP budget.
 */
export declare class RateLimiter {
    #private;
    readonly config: RateLimitConfig;
    constructor(config?: Partial<RateLimitConfig>);
    get windowMs(): number;
    /** Declare that `keys` belong to the same Torn user and therefore share one budget. */
    setKeyGroup(keys: Iterable<string>, id?: string): void;
    /** Milliseconds until `key` may send (0 = now): the later of its key budget and the IP budget. */
    waitMs(key: string, nowMs: number): number;
    /** Requests still available to `key` in the current window. */
    remaining(key: string, nowMs: number): number;
    /** Requests still available to this client's IP in the current window. */
    remainingIp(nowMs: number): number;
    tryAcquire(key: string, nowMs: number): AcquireResult;
    /** Record a send that already happened (also used to preload state in tests). */
    record(key: string, atMs: number): void;
    /** When Torn answers code 5, the key's budget is unusable until its oldest logged send leaves the window. */
    rateLimitedUntil(key: string, nowMs: number): number;
    toJSON(): object;
    [INSPECT](): object;
}
export {};
