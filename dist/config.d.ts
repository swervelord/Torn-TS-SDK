import type { ExecutorConfig, RateLimitConfig } from "./types.js";
export type ExecutorConfigInput = Partial<Omit<ExecutorConfig, "rateLimits">> & {
    rateLimits?: Partial<RateLimitConfig>;
};
/** Torn's documented per-IP limit: 5,000 requests per minute. */
export declare const DEFAULT_PER_IP_PER_MINUTE = 5000;
/** Package version; kept equal to package.json by tests. */
export declare const SDK_VERSION = "1.0.0";
export declare const DEFAULT_USER_AGENT = "torn-sdk-typescript/1.0.0";
declare const INSPECT: unique symbol;
export declare function defaultRateLimitConfig(): RateLimitConfig;
export declare function defaultExecutorConfig(input?: ExecutorConfigInput): ExecutorConfig;
export declare function validateExecutorConfig(config: ExecutorConfig): void;
export declare const ENV_API_KEYS = "TORN_API_KEYS";
export declare const ENV_API_KEY = "TORN_API_KEY";
export declare const ENV_BASE_URL_V2 = "TORN_API_BASE_URL_V2";
export declare const ENV_BASE_URL_V1 = "TORN_API_BASE_URL_V1";
export declare const ENV_HTTP_TIMEOUT_SECS = "TORN_HTTP_TIMEOUT_SECS";
export declare const ENV_USER_AGENT = "TORN_USER_AGENT";
export declare const ENV_MAX_ATTEMPTS = "TORN_MAX_ATTEMPTS";
export declare const ENV_NETWORK_RETRY_BACKOFF_MS = "TORN_NETWORK_RETRY_BACKOFF_MS";
export declare const ENV_RATE_LIMIT_PER_KEY = "TORN_RATE_LIMIT_PER_KEY_PER_MIN";
export declare const ENV_RATE_LIMIT_PER_IP = "TORN_RATE_LIMIT_PER_IP_PER_MIN";
export declare const ENV_MAX_IN_FLIGHT = "TORN_MAX_IN_FLIGHT";
export declare const ENV_VALIDATION = "TORN_VALIDATION";
/** When set, `fromEnv` clients get an in-memory response cache with this default TTL in seconds. */
export declare const ENV_CACHE_TTL_SECS = "TORN_CACHE_TTL_SECS";
/**
 * The process environment on any runtime, by feature detection: `Deno.env` (only the variables the
 * SDK reads, so `--allow-env=TORN_API_KEY,...` suffices), then `process.env` (Node, Bun, Deno's Node compat). Browsers and
 * workers have no environment; pass an explicit map there.
 */
export declare function runtimeEnv(): Record<string, string | undefined>;
/**
 * Minimal `.env` parser: `NAME=value` lines, optional `export ` prefix, `#` comments,
 * single quotes (literal) and double quotes (`\n`, `\t`, `\"`, `\\` escapes). Unquoted values end at ` #`.
 */
export declare function parseDotenv(text: string): Record<string, string>;
/**
 * Read `path` (default `.env` in the working directory) where the runtime has a synchronous file API (Node >= 20.16 and
 * Bun via `process.getBuiltinModule`, Deno via `Deno.readTextFileSync`); browsers, workers and missing or unreadable
 * files yield `{}`.
 */
export declare function readDotenv(path?: string): Record<string, string>;
/** The process environment with `./.env` underneath it: a non-blank process value wins; blank values count as unset. */
export declare function runtimeEnvWithDotenv(path?: string): Record<string, string | undefined>;
export declare class RuntimeEnvConfig {
    #private;
    readonly executorConfig: ExecutorConfig;
    /** Default response-cache TTL in ms from `TORN_CACHE_TTL_SECS`; when set, `fromEnv` clients cache responses in memory. */
    readonly cacheTtlMs?: number;
    constructor(apiKeys: string[], executorConfig: ExecutorConfig, cacheTtlMs?: number);
    get apiKeys(): string[];
    /**
     * Read `TORN_API_KEY` / `TORN_API_KEYS` and tuning variables. Defaults to {@link runtimeEnvWithDotenv} (the
     * process environment over `./.env`); explicit maps make tests deterministic. Blank values are unset; an invalid value
     * fails with an `EnvConfigError` naming the variable (`varName`).
     */
    static fromEnv(env?: Record<string, string | undefined>): RuntimeEnvConfig;
    toJSON(): object;
    [INSPECT](): object;
    toString(): string;
}
/** Config with every key replaced by a hint. */
export declare function redactedConfig(config: ExecutorConfig): object;
export {};
