import { defaultRateLimitConfig } from "./config.ts";
import type { RateLimitConfig } from "./types.ts";

export type AcquireResult = { acquired: true } | { acquired: false; waitMs: number };
const INSPECT = Symbol.for("nodejs.util.inspect.custom");

/** Rolling log of send times; entries older than the window are discarded. */
class SlidingLog {
  #times: number[] = [];
  prune(now: number, windowMs: number): void { while (this.#times.length && this.#times[0]! <= now - windowMs) this.#times.shift(); }
  count(now: number, windowMs: number): number { this.prune(now, windowMs); return this.#times.length; }
  /** Milliseconds until one more send fits under `limit`. */
  waitFor(now: number, windowMs: number, limit: number): number {
    const used = this.count(now, windowMs);
    if (used < limit) return 0;
    return Math.max(1, this.#times[used - limit]! + windowMs - now);
  }
  oldest(now: number, windowMs: number): number | undefined { this.prune(now, windowMs); return this.#times[0]; }
  /** Move another log's entries into this one (used when keys are grouped after they already sent). */
  absorb(other: SlidingLog): void { for (const time of other.#times) this.add(time); other.#times = []; }
  add(time: number): void {
    let index = this.#times.length;
    while (index > 0 && this.#times[index - 1]! > time) index--;
    this.#times.splice(index, 0, time);
  }
  get size(): number { return this.#times.length; }
}

/**
 * Per-key (or per key group) budgets plus one client-wide IP budget over a rolling window
 * (default 100 requests / 60 s per key, 5000 / 60 s per IP). Keys declared in one group (same Torn user) share a budget.
 * Torn does not allow proxies, so there is exactly one IP budget.
 */
export class RateLimiter {
  readonly config: RateLimitConfig;
  #keys = new Map<string, SlidingLog>();
  #ip = new SlidingLog();
  #groupOf = new Map<string, string>();
  constructor(config: Partial<RateLimitConfig> = {}) {
    this.config = { ...defaultRateLimitConfig(), ...config };
    for (const [index, group] of (config.keyGroups ?? []).entries()) for (const key of group) this.#groupOf.set(key, `group:${index}`);
  }
  get windowMs(): number { return this.config.windowMs; }
  /** Declare that `keys` belong to the same Torn user and therefore share one budget. */
  setKeyGroup(keys: Iterable<string>, id = `group:${[...new Set(this.#groupOf.values())].length + 1}`): void {
    for (const key of keys) {
      const previous = this.#budget(key);
      this.#groupOf.set(key, id);
      const target = this.#budget(key);
      if (previous !== target) target.absorb(previous);
    }
  }
  #budget(key: string): SlidingLog {
    const id = this.#groupOf.get(key) ?? `key:${key}`;
    let log = this.#keys.get(id); if (!log) this.#keys.set(id, log = new SlidingLog());
    return log;
  }
  /** Milliseconds until `key` may send (0 = now): the later of its key budget and the IP budget. */
  waitMs(key: string, nowMs: number): number {
    return Math.max(this.#budget(key).waitFor(nowMs, this.windowMs, this.config.perKeyPerMinute), this.#ip.waitFor(nowMs, this.windowMs, this.config.perIpPerMinute));
  }
  /** Requests still available to `key` in the current window. */
  remaining(key: string, nowMs: number): number { return Math.max(0, this.config.perKeyPerMinute - this.#budget(key).count(nowMs, this.windowMs)); }
  /** Requests still available to this client's IP in the current window. */
  remainingIp(nowMs: number): number { return Math.max(0, this.config.perIpPerMinute - this.#ip.count(nowMs, this.windowMs)); }
  tryAcquire(key: string, nowMs: number): AcquireResult {
    const waitMs = this.waitMs(key, nowMs);
    if (waitMs > 0) return { acquired: false, waitMs };
    this.record(key, nowMs);
    return { acquired: true };
  }
  /** Record a send that already happened (also used to preload state in tests). */
  record(key: string, atMs: number): void { this.#budget(key).add(atMs); this.#ip.add(atMs); }
  /** When Torn answers code 5, the key's budget is unusable until its oldest logged send leaves the window. */
  rateLimitedUntil(key: string, nowMs: number): number {
    const oldest = this.#budget(key).oldest(nowMs, this.windowMs);
    return (oldest ?? nowMs) + this.windowMs;
  }

  toJSON(): object { return { config: { ...this.config, keyGroups: this.config.keyGroups ? `${this.config.keyGroups.length} group(s)` : undefined }, budgets: this.#keys.size }; }
  [INSPECT](): object { return this.toJSON(); }
}
