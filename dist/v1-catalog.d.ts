export interface V1ResourceSpec {
    name: string;
    path_segment: string;
    selections: readonly string[];
    hasSelection(selection: string): boolean;
}
/** Query parameters Torn v1 understands. `comment` is forwarded on v1 as well as v2. */
export declare const V1_ALLOWED_FILTERS: readonly ["cat", "comment", "filters", "from", "limit", "offset", "sort", "stat", "striptags", "timestamp", "to"];
export declare const isAllowedV1Filter: (name: string) => boolean;
export declare const V1_RESOURCES: Record<string, V1ResourceSpec>;
export declare class V1Catalog {
    resource(resource: string): V1ResourceSpec | undefined;
    hasSelection(resource: string, selection: string): boolean;
    /** `/user/55`, or `/user` / `/user/` (`canonical`, Torn's documented v1 form) without an id. */
    buildGenericPath(resource: string, id?: string, canonical?: boolean): string | undefined;
}
