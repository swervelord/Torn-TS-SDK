import { type ExecutorConfigInput } from "./config.js";
import { RateLimiter } from "./rate-limit.js";
import { FetchTransport, type HttpTransport, type TransportResponse } from "./transport.js";
import { type AccessLevel } from "./generated/access-levels.js";
import type { ResponseCache } from "./cache.js";
import type { RequestPlanner } from "./planner.js";
import type { ExecutionOptions, ExecutionReport, ExecutorConfig, JsonValue, PlannedRequest, PlanRequestData, RequestPlan, Scheduler, SplitRequest, TextExecutionReport } from "./types.js";
declare const INSPECT: unique symbol;
export declare const defaultScheduler: Scheduler;
/** Calls and waits on this client's single IP budget in one calendar minute (metrics). */
export interface IpUsage {
    minuteIndex: number;
    calls: number;
    waits: number;
    limit: number;
}
export interface ExecutorDependencies {
    scheduler?: Scheduler;
    onIpUsage?: (usage: IpUsage) => void;
    /** Source of jitter in [0,1) (default Math.random). */
    random?: () => number;
    /** Optional response cache; off unless supplied. */
    cache?: ResponseCache;
    /**
     * Cache TTL for requests the spec documents no cache metadata for (ms). Default {@link DEFAULT_CACHE_TTL_MS}: the spec's
     * global note "Every response is cached for 29 seconds".
     */
    cacheDefaultTtlMs?: number;
}
/** Upstream global response cache (Torn OpenAPI info: "Every response is cached for 29 seconds"), the fallback cache TTL. */
export declare const DEFAULT_CACHE_TTL_MS = 29000;
/** Key states. */
export type KeyStateName = "healthy" | "rate_limited" | "disabled";
export interface KeyStateInfo {
    /** 0-based position of the key in the configured pool. */
    index: number;
    /** `***` + last four characters. */
    key: string;
    /** Same as `key`: the redacted hint. */
    keyHint: string;
    state: KeyStateName;
    /** Epoch ms when a rate-limited / temporarily disabled key becomes usable again. */
    until?: number;
    reason?: string;
    code?: number;
    /** Requests left in the key's (group's) rolling window. */
    remaining: number;
    access?: AccessLevel;
    /** Torn user id owning the key, once known from `key/info` (detectKeyOwners / detectKeyAccess). */
    ownerId?: string;
}
/** Next UTC midnight after `now` (code 14 disables a key until then). */
export declare function nextUtcMidnight(now: number): number;
/** `Retry-After` as delay-seconds or an HTTP-date (relative to `now`), in ms; undefined when absent/invalid. */
export declare function retryAfterMs(response: Pick<TransportResponse, "headers">, now: number): number | undefined;
/**
 * Sequential plan execution; independent concurrent calls share the same semaphore, key pool and quota state.
 * Retry, failover and rate-limit policy is driven by `spec/shared/error-codes.json`.
 */
export declare class RequestExecutor<T extends HttpTransport = FetchTransport> {
    #private;
    readonly transport: T;
    readonly config: ExecutorConfig;
    readonly rateLimiter: RateLimiter;
    constructor(transport: T, apiKeys: Iterable<string>, input?: ExecutorConfigInput, deps?: ExecutorDependencies);
    static withDefaultTransport(apiKeys: Iterable<string>, input?: ExecutorConfigInput, deps?: ExecutorDependencies): RequestExecutor<FetchTransport>;
    get scheduler(): Scheduler;
    /** The configured response cache, or undefined when caching is off. */
    get cache(): ResponseCache | undefined;
    /** Fallback TTL (ms) for responses without spec cache metadata. */
    get cacheDefaultTtlMs(): number;
    /** Per-key index, redacted id, state, remaining budget, access level and owner id (when known). */
    keyStates(): KeyStateInfo[];
    /** Look up the state of one configured key (by full key). */
    keyState(key: string): KeyStateInfo | undefined;
    /** Re-enable every disabled key (for example after fixing a paused key). */
    resetKeyStates(): void;
    /**
     * Call `key/info` for every key, group keys of the same Torn user into one rate budget and record
     * each key's access level. Runs automatically before the first request when `detectKeyOwners` is enabled.
     */
    detectKeyOwners(options?: ExecutionOptions, onlyUndetected?: boolean): Promise<void>;
    /** Torn user id owning `key`, when detected. */
    keyOwner(key: string): string | undefined;
    planAndExecute(planner: RequestPlanner, request: PlanRequestData): Promise<ExecutionReport>;
    planAndExecuteWithOptions(planner: RequestPlanner, request: PlanRequestData, options?: ExecutionOptions): Promise<ExecutionReport>;
    planAndExecuteTextWithOptions(planner: RequestPlanner, request: PlanRequestData, options?: ExecutionOptions): Promise<TextExecutionReport>;
    executePlan(plan: RequestPlan): Promise<ExecutionReport>;
    executePlanWithOptions(plan: RequestPlan, options?: ExecutionOptions): Promise<ExecutionReport>;
    executePlanTextWithOptions(plan: RequestPlan, options?: ExecutionOptions): Promise<TextExecutionReport>;
    flushMetrics(): void;
    toJSON(): object;
    [INSPECT](): object;
    toString(): string;
}
/**
 * Whether a combined request should be split into single selections: Torn code 4 ("wrong fields") on a combined request.
 * Classification is by code only.
 */
export declare function isSelectionCombinationError(error: unknown): boolean;
/**
 * Re-plan a request on the other API version after code 22 (only in v1) or 23 (only in v2).
 * Returns undefined when the error is not a version error or the resource has no route on the other version.
 */
export declare function runtimeV1Fallback(request: PlannedRequest | SplitRequest, error: unknown): PlannedRequest | undefined;
/** Object members merge recursively; later arrays/scalars replace earlier values. */
export declare function mergeJson(target: JsonValue, incoming: JsonValue): JsonValue;
export {};
