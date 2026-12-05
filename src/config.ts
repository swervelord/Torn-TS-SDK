import type { ExecutorConfig, RateLimitConfig } from "./types.ts";
import { EnvConfigError, ExecutorError, keyHint } from "./errors.ts";
import { defaultRetryPolicy } from "./generated/error-codes.ts";
import { accessLevelOrder, type AccessLevel } from "./generated/access-levels.ts";

export type ExecutorConfigInput = Partial<Omit<ExecutorConfig, "rateLimits">> & { rateLimits?: Partial<RateLimitConfig> };
/** Torn's documented per-IP limit: 5,000 requests per minute. */
export const DEFAULT_PER_IP_PER_MINUTE = 5000;
/** Package version; kept equal to package.json by tests. */
export const SDK_VERSION = "1.0.0";
export const DEFAULT_USER_AGENT = `torn-sdk-typescript/${SDK_VERSION}`;
const INSPECT = Symbol.for("nodejs.util.inspect.custom");
export function defaultRateLimitConfig(): RateLimitConfig {
  return { perKeyPerMinute: 100, perIpPerMinute: DEFAULT_PER_IP_PER_MINUTE, windowMs: 60_000 };
}
export function defaultExecutorConfig(input: ExecutorConfigInput = {}): ExecutorConfig {
  const config:ExecutorConfig = {
    baseUrlV2: "https://api.torn.com/v2", baseUrlV1: "https://api.torn.com",
    timeoutMs: 30_000, userAgent: DEFAULT_USER_AGENT, maxAttempts: defaultRetryPolicy.maxAttempts,
    networkRetryBackoffMs: defaultRetryPolicy.baseDelayMs, retryMaxDelayMs: defaultRetryPolicy.maxDelayMs,
    retryAfterCapMs: defaultRetryPolicy.retryAfterCapMs, jitter: defaultRetryPolicy.jitter,
    maxInFlight: 8, validation: "tolerant", checkAccess: false, detectKeyOwners: false, ...input,
    keyAccess: { ...input.keyAccess },
    rateLimits: { ...defaultRateLimitConfig(), ...input.rateLimits },
  };
  Object.defineProperties(config, {
    toJSON: { value: () => redactedConfig(config) },
    [INSPECT]: { value: () => redactedConfig(config) },
  });
  return config;
}
export function validateExecutorConfig(config: ExecutorConfig): void {
  for (const [field, value] of Object.entries({maxInFlight:config.maxInFlight, perKeyPerMinute:config.rateLimits.perKeyPerMinute, perIpPerMinute:config.rateLimits.perIpPerMinute, windowMs:config.rateLimits.windowMs})) {
    if (!Number.isSafeInteger(value) || value <= 0) throw new ExecutorError(`invalid executor configuration for '${field}': must be a positive safe integer`, { field });
  }
  for (const [field, value] of Object.entries({maxAttempts:config.maxAttempts,timeoutMs:config.timeoutMs,networkRetryBackoffMs:config.networkRetryBackoffMs,retryMaxDelayMs:config.retryMaxDelayMs,retryAfterCapMs:config.retryAfterCapMs})) {
    if (!Number.isSafeInteger(value) || value < 0) throw new ExecutorError(`invalid executor configuration for '${field}': must be a non-negative safe integer`, { field });
  }
  if (config.jitter !== "full" && config.jitter !== "none") throw new ExecutorError("invalid executor configuration for 'jitter': expected 'full' or 'none'", { field: "jitter" });
  if (config.validation !== "tolerant" && config.validation !== "strict") throw new ExecutorError("invalid executor configuration for 'validation': expected 'tolerant' or 'strict'", { field: "validation" });
  for (const level of Object.values(config.keyAccess)) if (!(accessLevelOrder as readonly string[]).includes(level)) throw new ExecutorError(`invalid key access level '${level}'`, { field: "keyAccess" });
}
export const ENV_API_KEYS = "TORN_API_KEYS";
export const ENV_API_KEY = "TORN_API_KEY";
export const ENV_BASE_URL_V2 = "TORN_API_BASE_URL_V2";
export const ENV_BASE_URL_V1 = "TORN_API_BASE_URL_V1";
export const ENV_HTTP_TIMEOUT_SECS = "TORN_HTTP_TIMEOUT_SECS";
export const ENV_USER_AGENT = "TORN_USER_AGENT";
export const ENV_MAX_ATTEMPTS = "TORN_MAX_ATTEMPTS";
export const ENV_NETWORK_RETRY_BACKOFF_MS = "TORN_NETWORK_RETRY_BACKOFF_MS";
export const ENV_RATE_LIMIT_PER_KEY = "TORN_RATE_LIMIT_PER_KEY_PER_MIN";
export const ENV_RATE_LIMIT_PER_IP = "TORN_RATE_LIMIT_PER_IP_PER_MIN";
export const ENV_MAX_IN_FLIGHT = "TORN_MAX_IN_FLIGHT";
export const ENV_VALIDATION = "TORN_VALIDATION";
/** When set, `fromEnv` clients get an in-memory response cache with this default TTL in seconds. */
export const ENV_CACHE_TTL_SECS = "TORN_CACHE_TTL_SECS";
const ENV_NAMES = [ENV_API_KEYS, ENV_API_KEY, ENV_BASE_URL_V2, ENV_BASE_URL_V1, ENV_HTTP_TIMEOUT_SECS, ENV_USER_AGENT, ENV_MAX_ATTEMPTS, ENV_NETWORK_RETRY_BACKOFF_MS, ENV_RATE_LIMIT_PER_KEY, ENV_RATE_LIMIT_PER_IP, ENV_MAX_IN_FLIGHT, ENV_VALIDATION, ENV_CACHE_TTL_SECS];

/**
 * The process environment on any runtime, by feature detection: `Deno.env` (only the variables the
 * SDK reads, so `--allow-env=TORN_API_KEY,...` suffices), then `process.env` (Node, Bun, Deno's Node compat). Browsers and
 * workers have no environment; pass an explicit map there.
 */
export function runtimeEnv(): Record<string, string | undefined> {
  const scope = globalThis as { Deno?: { env?: { get(name: string): string | undefined } }; process?: { env?: Record<string, string | undefined> } };
  const deno = scope.Deno?.env;
  if (deno) {
    const out: Record<string, string | undefined> = {};
    for (const name of ENV_NAMES) { try { out[name] = deno.get(name); } catch { /* permission denied: treat as unset */ } }
    return out;
  }
  return scope.process?.env ?? {};
}

/**
 * Minimal `.env` parser: `NAME=value` lines, optional `export ` prefix, `#` comments,
 * single quotes (literal) and double quotes (`\n`, `\t`, `\"`, `\\` escapes). Unquoted values end at ` #`.
 */
export function parseDotenv(text: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const raw of text.replace(/^\uFEFF/, "").split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const match = /^(?:export\s+)?([A-Za-z_][A-Za-z0-9_.-]*)\s*=\s*(.*)$/.exec(line);
    if (!match) continue;
    let value = match[2]!;
    const quote = value[0];
    if (quote === '"' || quote === "'") {
      value = value.slice(1, findClosing(value, quote));
      if (quote === '"') value = value.replace(/\\([nrt"\\])/g, (_m, c: string) => ({ n: "\n", r: "\r", t: "\t" } as Record<string, string>)[c] ?? c);
    } else value = value.replace(/\s+#.*$/, "").trim();
    out[match[1]!] = value;
  }
  return out;
}
function findClosing(value: string, quote: string): number {
  for (let i = 1; i < value.length; i++) { if (value[i] === "\\" && quote === '"') { i++; continue; } if (value[i] === quote) return i; }
  return value.length;
}
/**
 * Read `path` (default `.env` in the working directory) where the runtime has a synchronous file API (Node >= 20.16 and
 * Bun via `process.getBuiltinModule`, Deno via `Deno.readTextFileSync`); browsers, workers and missing or unreadable
 * files yield `{}`.
 */
export function readDotenv(path = ".env"): Record<string, string> {
  const scope = globalThis as { Deno?: { readTextFileSync?(path: string): string }; process?: { getBuiltinModule?(name: string): unknown } };
  try {
    if (typeof scope.Deno?.readTextFileSync === "function") return parseDotenv(scope.Deno.readTextFileSync(path));
    const fs = scope.process?.getBuiltinModule?.("node:fs") as { existsSync(path: string): boolean; readFileSync(path: string, encoding: "utf8"): string } | undefined;
    if (fs?.existsSync(path)) return parseDotenv(fs.readFileSync(path, "utf8"));
  } catch { /* no file or no permission: nothing to load */ }
  return {};
}
/** The process environment with `./.env` underneath it: a non-blank process value wins; blank values count as unset. */
export function runtimeEnvWithDotenv(path = ".env"): Record<string, string | undefined> {
  const process = runtimeEnv(), file = readDotenv(path), out: Record<string, string | undefined> = { ...process };
  for (const name of ENV_NAMES) {
    const value = process[name]?.trim() ? process[name] : file[name]?.trim() ? file[name] : undefined;
    if (value === undefined) delete out[name]; else out[name] = value;
  }
  return out;
}

export class RuntimeEnvConfig {
  #apiKeys: string[];
  readonly executorConfig: ExecutorConfig;
  /** Default response-cache TTL in ms from `TORN_CACHE_TTL_SECS`; when set, `fromEnv` clients cache responses in memory. */
  readonly cacheTtlMs?: number;
  constructor(apiKeys: string[], executorConfig: ExecutorConfig, cacheTtlMs?: number) { this.#apiKeys = [...apiKeys]; this.executorConfig = executorConfig; if (cacheTtlMs !== undefined) this.cacheTtlMs = cacheTtlMs; }
  get apiKeys(): string[] { return [...this.#apiKeys]; }
  /**
   * Read `TORN_API_KEY` / `TORN_API_KEYS` and tuning variables. Defaults to {@link runtimeEnvWithDotenv} (the
   * process environment over `./.env`); explicit maps make tests deterministic. Blank values are unset; an invalid value
   * fails with an `EnvConfigError` naming the variable (`varName`).
   */
  static fromEnv(env: Record<string, string | undefined> = runtimeEnvWithDotenv()): RuntimeEnvConfig {
    const keys = env[ENV_API_KEYS]?.split(",").map(v=>v.trim()).filter(Boolean) ?? [];
    if (!keys.length && env[ENV_API_KEY]?.trim()) keys.push(env[ENV_API_KEY]!.trim());
    if (!keys.length) throw new EnvConfigError(`no Torn API keys found; set '${ENV_API_KEYS}' or '${ENV_API_KEY}'`);
    const config = defaultExecutorConfig();
    for (const [name, field] of [[ENV_BASE_URL_V2,"baseUrlV2"],[ENV_BASE_URL_V1,"baseUrlV1"],[ENV_USER_AGENT,"userAgent"]] as const) {
      if (env[name]?.trim()) config[field] = env[name]!.trim();
    }
    const uint = (name: string, max: number): number | undefined => {
      const value = env[name]?.trim();
      if (!value) return undefined;
      if (!/^\+?\d+$/.test(value) || !Number.isSafeInteger(Number(value)) || Number(value)>max) throw new EnvConfigError(`invalid value for env var '${name}': expected unsigned integer`, { varName:name });
      return Number(value);
    };
    const timeout = uint(ENV_HTTP_TIMEOUT_SECS,Math.floor(Number.MAX_SAFE_INTEGER/1000));
    if (timeout !== undefined) config.timeoutMs=timeout*1000;
    const attempts = uint(ENV_MAX_ATTEMPTS,0xffff_ffff); if(attempts!==undefined) config.maxAttempts=attempts;
    const backoff = uint(ENV_NETWORK_RETRY_BACKOFF_MS,Number.MAX_SAFE_INTEGER); if(backoff!==undefined) config.networkRetryBackoffMs=backoff;
    const perKey=uint(ENV_RATE_LIMIT_PER_KEY,0xffff_ffff); if(perKey!==undefined) config.rateLimits.perKeyPerMinute=perKey;
    const perIp=uint(ENV_RATE_LIMIT_PER_IP,0xffff_ffff); if(perIp!==undefined) config.rateLimits.perIpPerMinute=perIp;
    const concurrency=uint(ENV_MAX_IN_FLIGHT,0xffff_ffff); if(concurrency!==undefined) config.maxInFlight=concurrency;
    const validation=env[ENV_VALIDATION]?.trim();
    if (validation) {
      if (validation !== "tolerant" && validation !== "strict") throw new EnvConfigError(`invalid value for env var '${ENV_VALIDATION}': expected 'tolerant' or 'strict'`, { varName: ENV_VALIDATION });
      config.validation = validation;
    }
    const ttl = env[ENV_CACHE_TTL_SECS]?.trim();
    let cacheTtlMs: number | undefined;
    if (ttl) {
      if (!/^\+?\d+(\.\d+)?$/.test(ttl) || !(Number(ttl) > 0) || !Number.isSafeInteger(Math.round(Number(ttl) * 1000))) throw new EnvConfigError(`invalid value for env var '${ENV_CACHE_TTL_SECS}': expected a positive number of seconds`, { varName: ENV_CACHE_TTL_SECS });
      cacheTtlMs = Math.round(Number(ttl) * 1000);
    }
    try { validateExecutorConfig(config); } catch (error) {
      const field = error instanceof ExecutorError ? String(error.details.field ?? "") : "";
      const varName = ({ perKeyPerMinute: ENV_RATE_LIMIT_PER_KEY, perIpPerMinute: ENV_RATE_LIMIT_PER_IP, maxInFlight: ENV_MAX_IN_FLIGHT } as Record<string, string>)[field];
      throw new EnvConfigError(varName ? `invalid value for env var '${varName}': must be a positive integer` : "invalid environment configuration: rate limits and concurrency must be positive", varName ? { varName } : {});
    }
    return new RuntimeEnvConfig(keys,config,cacheTtlMs);
  }
  toJSON(): object { return { apiKeys: this.#apiKeys.map(key=>keyHint(key)), executorConfig: redactedConfig(this.executorConfig), cacheTtlMs: this.cacheTtlMs }; }
  [INSPECT](): object { return this.toJSON(); }
  toString(): string { return `RuntimeEnvConfig(${this.#apiKeys.length} key(s))`; }
}
/** Config with every key replaced by a hint. */
export function redactedConfig(config: ExecutorConfig): object {
  const { hooks, keyAccess, rateLimits, ...rest } = config;
  return {
    ...rest,
    keyAccess: Object.fromEntries(Object.entries(keyAccess ?? {}).map(([key, level]) => [keyHint(key), level as AccessLevel])),
    rateLimits: { ...rateLimits, keyGroups: rateLimits.keyGroups?.map(group => group.map(key => keyHint(key))) },
    hooks: hooks ? Object.keys(hooks) : undefined,
  };
}
