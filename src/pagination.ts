import { ValidationError, isJsonObject } from "./errors.ts";
import type { ExecutionOptions, JsonObject, JsonValue, PlannedRequest } from "./types.ts";
import { operationDefinitions } from "./generated/operation-data.ts";
import type { OperationDefinition } from "./generated/runtime.ts";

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
export function requestFromLink(link: string, baseUrlV2: string, template: PlannedRequest): PlannedRequest {
  let url: URL, base: URL;
  try { url = new URL(link); base = new URL(baseUrlV2); }
  catch { throw new ValidationError("pagination link is not an absolute URL", { link: "[unparseable]" }); }
  const basePath = base.pathname.replace(/\/+$/, "");
  if (url.protocol !== base.protocol || url.host !== base.host || !(url.pathname === basePath || url.pathname.startsWith(`${basePath}/`)))
    throw new ValidationError(`pagination link points outside ${base.origin}${basePath}; refusing to follow it`, { host: url.host });
  const query: Record<string, string> = {};
  for (const [name, value] of url.searchParams) if (name !== "key") query[name] = value;
  return { ...template, path: url.pathname.slice(basePath.length) || "/", query, fallbackSplit: [], strategy: "direct-endpoint", apiVersion: "v2" };
}
/** `_metadata.links[direction]` of a page, or undefined at the end. */
export function pageLink(page: JsonValue, direction: PageDirection = "next"): string | undefined {
  if (!isJsonObject(page) || !isJsonObject(page._metadata) || !isJsonObject(page._metadata.links)) return undefined;
  const link = page._metadata.links[direction];
  return typeof link === "string" && link ? link : undefined;
}
/**
 * The list carried by a page: `field` when given, else the only array-valued top-level member besides `_metadata`, else
 * the `items` array of the only object-valued member (`display: {items}`, `bazaar: {is_open, items}`, API 6.21.0).
 */
export function pageItems(page: JsonValue, field?: string): JsonValue[] {
  if (!isJsonObject(page)) return [];
  if (field !== undefined) { const value = page[field]; return Array.isArray(value) ? value : []; }
  const members = Object.entries(page).filter(([name]) => name !== "_metadata");
  const arrays = members.filter(([, value]) => Array.isArray(value));
  if (arrays.length === 1) return arrays[0]![1] as JsonValue[];
  if (arrays.length || members.length !== 1) return [];
  const wrapper = members[0]![1];
  return isJsonObject(wrapper) && Array.isArray(wrapper.items) ? wrapper.items : [];
}
/** Items of a page at the spec-known list paths: the first path that holds an array; `[]` when none does. */
export function itemsAtPaths(page: JsonValue, paths: readonly (readonly string[])[]): JsonValue[] {
  for (const path of paths) {
    let current: JsonValue | undefined = page;
    for (const key of path) current = isJsonObject(current) ? current[key] : undefined;
    if (Array.isArray(current)) return current;
  }
  return [];
}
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
export class OperationPager<P, I> implements AsyncIterable<Page<P>> {
  readonly definition: OperationDefinition;
  constructor(private readonly client: PagingClient, readonly operationId: string, readonly params: object = {}, readonly options: PagerOptions = {}) {
    const definition = operationDefinitions[operationId];
    if (!definition) throw new ValidationError(`Unknown operation '${operationId}'`);
    if (!definition.paginated || !definition.pagination) throw new ValidationError(`operation '${operationId}' is not paginated (its response has no _metadata.links)`);
    this.definition = definition;
  }
  /** Spec-known item list paths, e.g. `[["attacks"]]` or `[["bazaar","items"]]`. */
  get itemPaths(): readonly (readonly string[])[] { return this.definition.pagination!.items; }
  pages(): AsyncGenerator<Page<P>, void, undefined> { return this.client.paginateOperation<P>(this.operationId, this.params, this.options); }
  [Symbol.asyncIterator](): AsyncIterator<Page<P>> { return this.pages(); }
  async *items(): AsyncGenerator<I, void, undefined> {
    const limit = this.options.limit;
    if (limit !== undefined && (!Number.isSafeInteger(limit) || limit < 0)) throw new ValidationError("limit must be a non-negative safe integer");
    let count = 0;
    if (limit === 0) return;
    for await (const page of this.pages()) for (const item of itemsAtPaths(page.data as JsonValue, this.itemPaths)) {
      yield item as I;
      if (limit !== undefined && ++count >= limit) return;
    }
  }
  /** Every item (bounded by `limit` / `maxPages`). */
  async collect(): Promise<I[]> { const out: I[] = []; for await (const item of this.items()) out.push(item); return out; }
}
