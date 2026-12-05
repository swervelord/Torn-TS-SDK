/**
 * Access lookups: every generated operation by id or by request path, with its
 * required key access level, pagination flag and upstream stability, and the access a (resource, selections) request needs.
 */
import { operationDefinitions } from "./generated/operation-data.ts";
import { accessLevelOrder, selectionAccessLevels, type AccessLevel } from "./generated/access-levels.ts";
import type { OperationPagination } from "./generated/runtime.ts";

export interface OperationInfo {
  operationId: string;
  /** Spec path template, e.g. `/user/{id}/attacks`. */
  path: string;
  method: "GET";
  /** Required key access level (from `access-levels.json`), or undefined when the spec documents none. */
  access?: AccessLevel;
  /** The response carries `_metadata.links`. */
  paginated: boolean;
  /** Item list paths of a paginated operation. */
  pagination?: OperationPagination;
  /** Upstream `x-stability` value (`Stable`, `Unstable`, ...), verbatim. */
  stability?: string;
  /** Generated response model name. */
  response: string;
  /** CSV/text response. */
  text: boolean;
  summary?: string;
}
let cache: OperationInfo[] | undefined;
/** Every operation of the pinned spec (249 at Torn API 6.22.0), in spec path order. */
export function operations(): readonly OperationInfo[] {
  cache ??= Object.entries(operationDefinitions).map(([operationId, d]) => Object.freeze({
    operationId, path: d.path, method: "GET" as const, ...(d.access ? { access: d.access } : {}), paginated: d.paginated,
    ...(d.pagination ? { pagination: d.pagination } : {}), ...(d.stability ? { stability: d.stability } : {}),
    response: d.response, text: d.text, ...(d.summary ? { summary: d.summary } : {}),
  }));
  return cache;
}
/** Look an operation up by its operationId. */
export function operation(operationId: string): OperationInfo | undefined {
  return operations().find(info => info.operationId === operationId);
}
/**
 * The operation serving a concrete request path (`/user/123/attacks`, `/v2/torn/1,2/items`, a full API URL, or a path
 * with a query string). Literal segments win over `{parameters}`, so `/user/attacks` is `getMyAttacks`, not
 * `getUserGeneric`-style templates.
 */
export function operationForPath(path: string): OperationInfo | undefined {
  let clean = path;
  try { if (/^https?:\/\//i.test(clean)) clean = new URL(clean).pathname; } catch { return undefined; }
  clean = clean.split(/[?#]/)[0]!.replace(/^\/?v2(?=\/)/, "").replace(/\/+$/, "");
  if (!clean.startsWith("/")) clean = `/${clean}`;
  const segments = clean.split("/").filter(Boolean);
  let best: { info: OperationInfo; score: number } | undefined;
  for (const info of operations()) {
    const template = info.path.split("/").filter(Boolean);
    if (template.length !== segments.length) continue;
    let score = 0, ok = true;
    for (const [index, part] of template.entries()) {
      if (part.startsWith("{") && part.endsWith("}")) { if (!segments[index]) { ok = false; break; } }
      else if (part === segments[index]) score++;
      else { ok = false; break; }
    }
    if (ok && (!best || score > best.score)) best = { info, score };
  }
  return best?.info;
}
/**
 * Required key access for a resource selection request: the strictest level among the selections. Selections with
 * `custom` access (Torn checks those itself) or no documented level are skipped; they never disable the check for the
 * other selections. Undefined when no selection has a level.
 */
export function requiredAccess(resource: string, selections: Iterable<string>): AccessLevel | undefined {
  let best: AccessLevel | undefined;
  for (const selection of selections) {
    const level = selectionAccessLevels[resource]?.[selection];
    if (level === undefined || level === "custom") continue;
    if (best === undefined || accessLevelOrder.indexOf(level) > accessLevelOrder.indexOf(best)) best = level;
  }
  return best;
}
