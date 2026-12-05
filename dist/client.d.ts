import { RequestPlanner, PlanRequest } from "./planner.js";
import type { CapabilitiesDocument } from "./capabilities.js";
import { RequestExecutor, type ExecutorDependencies, type KeyStateInfo } from "./executor.js";
import { type ExecutorConfigInput } from "./config.js";
import { FetchTransport, type HttpTransport } from "./transport.js";
import type { KeyInfoResponse } from "./generated/models.js";
import { OperationPager, type Page, type PaginateOptions, type PagerOptions } from "./pagination.js";
import { Pagers } from "./generated/pagers.js";
import type { ApiVersion, DataRequestOptions, Decoder, ExecutionOptions, ExecutionReport, JsonObject, JsonValue, PlanRequestData, RequestPlan, TextExecutionReport } from "./types.js";
export type QueryValue = string | number | bigint | boolean | readonly (string | number | bigint)[];
export interface RawRequestOptions extends ExecutionOptions {
    /** `v2` (default) or `v1`. */
    apiVersion?: ApiVersion;
}
declare const INSPECT: unique symbol;
export declare class TornClient<T extends HttpTransport = FetchTransport> {
    #private;
    readonly planner: RequestPlanner;
    readonly executor: RequestExecutor<T>;
    constructor(planner: RequestPlanner, executor: RequestExecutor<T>);
    /**
     * Keys and tuning from the environment (process env over `./.env`), synchronously. Pass `env` for an
     * explicit map. {@link TornClient.fromEnvWithCapabilities} also reads planner capabilities from a file.
     */
    static fromEnv(env?: Record<string, string | undefined>): TornClient<FetchTransport>;
    /** Like {@link TornClient.fromEnv}, with planner capabilities read from a file. */
    static fromEnvWithCapabilities(capabilitiesPath: string, env?: Record<string, string | undefined>): Promise<TornClient<FetchTransport>>;
    static withApiKeys(apiKeys: Iterable<string>, config?: ExecutorConfigInput, deps?: ExecutorDependencies): TornClient<FetchTransport>;
    /** Use your own transport (for example the test kit's MockTransport or an instrumented fetch). */
    static withTransport<X extends HttpTransport>(transport: X, apiKeys: Iterable<string>, config?: ExecutorConfigInput, deps?: ExecutorDependencies): TornClient<X>;
    static fromCapabilities(capabilities: CapabilitiesDocument, apiKeys: Iterable<string>, config?: ExecutorConfigInput): TornClient<FetchTransport>;
    static fromCapabilitiesFile(path: string, apiKeys: Iterable<string>, config?: ExecutorConfigInput): Promise<TornClient<FetchTransport>>;
    execute(request: PlanRequestData): Promise<ExecutionReport>;
    executeWithOptions(request: PlanRequestData, options?: ExecutionOptions): Promise<ExecutionReport>;
    executePlan(plan: RequestPlan, options?: ExecutionOptions): Promise<ExecutionReport>;
    executePlanText(plan: RequestPlan, options?: ExecutionOptions): Promise<TextExecutionReport>;
    getUserData(selections: Iterable<string>, options?: DataRequestOptions): Promise<ExecutionReport>;
    getResourceData(resource: string, selections: Iterable<string>, options?: DataRequestOptions): Promise<ExecutionReport>;
    getResourceText(resource: string, selections: Iterable<string>, options?: DataRequestOptions): Promise<TextExecutionReport>;
    getResourceDataTyped<R>(resource: string, selections: Iterable<string>, options?: DataRequestOptions, decoder?: Decoder<R>): Promise<R>;
    /**
     * Raw escape hatch: GET any path (`/user/attacks`, `/v2/faction/wars`, or a v1 path with
     * `apiVersion: "v1"`) with any query and return the raw JSON. Keys are attached by the executor, never via `query`.
     */
    get(path: string, query?: Record<string, QueryValue | undefined | null>, options?: RawRequestOptions): Promise<JsonValue>;
    /** Raw GET decoded into any generated model by schema name (tolerant unless the client is `strict`). */
    getTyped<R>(path: string, schemaName: string, query?: Record<string, QueryValue | undefined | null>, options?: RawRequestOptions): Promise<R>;
    /** Typed `key/info` for the pool's next key (or `options.apiKey`). */
    keyInfo(options?: ExecutionOptions): Promise<KeyInfoResponse>;
    /** Call `key/info` for every key: record access levels and group keys of the same Torn user. */
    detectKeyAccess(options?: ExecutionOptions): Promise<void>;
    /** Redacted per-key state and remaining budget. */
    keyStates(): KeyStateInfo[];
    /**
     * Iterate pages of any paginated v2 path by following `_metadata.links.next` (or `prev`).
     * Link URLs are validated against the API host and their `key` parameter is discarded.
     */
    paginate(path: string, query?: Record<string, QueryValue | undefined | null>, options?: PaginateOptions): AsyncGenerator<Page<JsonObject>, void, undefined>;
    /**
     * Iterate the items of every page, at most `limit` in total. `field` names the list; otherwise the list path the spec
     * documents for the operation serving `path` is used, and only for paths unknown to the spec the page's only
     * array member.
     */
    paginateItems(path: string, query?: Record<string, QueryValue | undefined | null>, options?: PaginateOptions & {
        field?: string;
    }): AsyncGenerator<JsonValue, void, undefined>;
    /** Typed pager of one paginated operation (`pages()`, `items()`, `collect()`); throws for operations without links. */
    pager<P = JsonObject, I = JsonValue>(operationId: string, params?: object, options?: PagerOptions): OperationPager<P, I>;
    /** Generated typed pagers for every paginated operation (`client.pagers().getMyAttacks({ limit: 100 })`). */
    pagers(): Pagers;
    /** Typed pages of a generated paginated operation (e.g. `getMyAttacks`); every page is decoded with the operation's model. */
    paginateOperation<R>(operationId: string, params?: object, options?: PaginateOptions): AsyncGenerator<Page<R>, void, undefined>;
    toJSON(): object;
    [INSPECT](): object;
    toString(): string;
}
export declare function buildPlanRequest(resource: string, selections: Iterable<string>, options?: DataRequestOptions): PlanRequest;
export {};
