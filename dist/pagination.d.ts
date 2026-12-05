import type { ExecutionOptions, JsonObject, JsonValue, PlannedRequest } from "./types.js";
import type { OperationDefinition } from "./generated/runtime.js";
export type PageDirection = "next" | "prev";
export interface PaginateOptions extends ExecutionOptions {
    /** Stop after this many pages (default: follow links until there are none). */
    maxPages?: number;
    /** Follow `_metadata.links.next` (default) or `.prev`. */
    direction?: PageDirection;
    /** Stop after this many items in total (item iteration only). */
    limit?: number;
}
export interface Page<T = JsonObject> {
    /** 0-based page number. */
    index: number;
    data: T;
    /** Path and query of this page's request (never contains a key). */
    path: string;
    query: Record<string, string>;
}
/**
 * Turn a `_metadata.links.next|prev` URL into the next v2 request. The URL must point at the configured
 * API host and base path; any `key` parameter in it is dropped (the executor re-attaches the key as a header).
 */
export declare function requestFromLink(link: string, baseUrlV2: string, template: PlannedRequest): PlannedRequest;
/** `_metadata.links[direction]` of a page, or undefined at the end. */
export declare function pageLink(page: JsonValue, direction?: PageDirection): string | undefined;
/**
 * The list carried by a page: `field` when given, else the only array-valued top-level member besides `_metadata`, else
 * the `items` array of the only object-valued member (`display: {items}`, `bazaar: {is_open, items}`, API 6.21.0).
 */
export declare function pageItems(page: JsonValue, field?: string): JsonValue[];
/** Items of a page at the spec-known list paths: the first path that holds an array; `[]` when none does. */
export declare function itemsAtPaths(page: JsonValue, paths: readonly (readonly string[])[]): JsonValue[];
/** Options of a typed pager: execution options plus `maxPages`, `direction` (`next`/`prev`) and `limit` (total items). */
export type PagerOptions = PaginateOptions;
interface PagingClient {
    paginateOperation<R>(operationId: string, params?: object, options?: PaginateOptions): AsyncGenerator<Page<R>, void, undefined>;
}
/**
 * Typed pager of one operation: `pages()` (also the async iterator), `items()` typed with the
 * operation's list item model (nested lists such as `bazaar.items` included) and bounded by `limit`, and `collect()`.
 * Follows `_metadata.links.next` (or `prev` with `direction: "prev"`), shares the client's rate limiter and honors `signal`.
 */
export declare class OperationPager<P, I> implements AsyncIterable<Page<P>> {
    private readonly client;
    readonly operationId: string;
    readonly params: object;
    readonly options: PagerOptions;
    readonly definition: OperationDefinition;
    constructor(client: PagingClient, operationId: string, params?: object, options?: PagerOptions);
    /** Spec-known item list paths, e.g. `[["attacks"]]` or `[["bazaar","items"]]`. */
    get itemPaths(): readonly (readonly string[])[];
    pages(): AsyncGenerator<Page<P>, void, undefined>;
    [Symbol.asyncIterator](): AsyncIterator<Page<P>>;
    items(): AsyncGenerator<I, void, undefined>;
    /** Every item (bounded by `limit` / `maxPages`). */
    collect(): Promise<I[]>;
}
export {};
