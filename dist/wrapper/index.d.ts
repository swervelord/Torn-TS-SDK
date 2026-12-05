import { TornClient } from "../client.js";
import type { HttpTransport } from "../transport.js";
import type { ExecutorConfigInput } from "../config.js";
import type { ExecutorDependencies, KeyStateInfo } from "../executor.js";
import type { ExecutionOptions } from "../types.js";
import type { KeyInfoResponse } from "../generated/models.js";
import { OpenApi } from "../generated/operations.js";
import type { Pagers } from "../generated/pagers.js";
import { UserApi } from "./user.js";
import { CompanyApi } from "./company.js";
import { FactionApi } from "./faction.js";
import { ForumApi } from "./forum.js";
import { KeyApi } from "./key.js";
import { MarketApi } from "./market.js";
import { PropertyApi } from "./property.js";
import { RacingApi } from "./racing.js";
import { TornApi } from "./torn.js";
export * from "./options.js";
export * from "./runtime.js";
export * from "./user.js";
export * from "./company.js";
export * from "./faction.js";
export * from "./forum.js";
export * from "./key.js";
export * from "./market.js";
export * from "./property.js";
export * from "./racing.js";
export * from "./torn.js";
export { facadeManifest } from "./manifest.js";
/** Ergonomic facade over the planner, executor, and all exact OpenAPI operations. */
export declare class TornSdk {
    private readonly underlyingClient;
    constructor(underlyingClient: TornClient<HttpTransport>);
    static new(client: TornClient<HttpTransport>): TornSdk;
    /** Keys from `TORN_API_KEY` / `TORN_API_KEYS` on Node, Bun and Deno. */
    static fromEnv(capabilitiesPath?: string, env?: Record<string, string | undefined>): Promise<TornSdk>;
    /** Synchronous {@link TornSdk.fromEnv} without a capabilities file (process env over `./.env`). */
    static fromEnvSync(env?: Record<string, string | undefined>): TornSdk;
    static withApiKeys(keys: Iterable<string>, config?: ExecutorConfigInput, dependencies?: ExecutorDependencies): TornSdk;
    /** Use a custom HttpTransport (instrumented fetch, test double, ...). */
    static withTransport(transport: HttpTransport, keys: Iterable<string>, config?: ExecutorConfigInput, dependencies?: ExecutorDependencies): TornSdk;
    /** A client with a single key (no pool): `TornSdk.withKey(process.env.TORN_API_KEY!)`. */
    static withKey(key: string, config?: ExecutorConfigInput, dependencies?: ExecutorDependencies): TornSdk;
    client(): TornClient<HttpTransport>;
    /** Generated typed pagers for every paginated operation. */
    pagers(): Pagers;
    openapi(): OpenApi;
    user(): UserApi;
    company(): CompanyApi;
    faction(): FactionApi;
    forum(): ForumApi;
    key(): KeyApi;
    market(): MarketApi;
    property(): PropertyApi;
    racing(): RacingApi;
    torn(): TornApi;
    /** Redacted per-key states. */
    keyStates(): KeyStateInfo[];
    /** Typed `key/info`. */
    keyInfo(options?: ExecutionOptions): Promise<KeyInfoResponse>;
    toJSON(): object;
    toString(): string;
}
