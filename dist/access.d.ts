import { type AccessLevel } from "./generated/access-levels.js";
import type { OperationPagination } from "./generated/runtime.js";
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
/** Every operation of the pinned spec (249 at Torn API 6.22.0), in spec path order. */
export declare function operations(): readonly OperationInfo[];
/** Look an operation up by its operationId. */
export declare function operation(operationId: string): OperationInfo | undefined;
/**
 * The operation serving a concrete request path (`/user/123/attacks`, `/v2/torn/1,2/items`, a full API URL, or a path
 * with a query string). Literal segments win over `{parameters}`, so `/user/attacks` is `getMyAttacks`, not
 * `getUserGeneric`-style templates.
 */
export declare function operationForPath(path: string): OperationInfo | undefined;
/**
 * Required key access for a resource selection request: the strictest level among the selections. Selections with
 * `custom` access (Torn checks those itself) or no documented level are skipped; they never disable the check for the
 * other selections. Undefined when no selection has a level.
 */
export declare function requiredAccess(resource: string, selections: Iterable<string>): AccessLevel | undefined;
