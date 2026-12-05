/** The pinned OpenAPI-derived planner metadata and stable JSON field names. */
export interface CapabilitySpec {
    version?: string;
}
export interface ParameterSchema {
    [key: string]: unknown;
    type?: string | null;
    format?: string | null;
    description?: string | null;
    default?: unknown;
    minimum?: unknown;
    maximum?: unknown;
    enum?: string[];
}
export interface ParameterCapability {
    name: string;
    in?: string;
    required?: boolean;
    schema?: ParameterSchema | null;
}
export interface SelectionCapability {
    name: string;
    standalone_only?: boolean;
    can_use_generic_endpoint?: boolean;
    requires_direct_endpoint_only?: boolean;
    fallback_to_v1?: boolean;
    unavailable_in_v2?: boolean;
    endpoints?: string[];
    query_parameters?: string[];
    required_path_parameters?: string[];
    response_schema_refs?: string[];
    response_top_level_fields?: string[];
    response_field_paths?: string[];
    notes?: string[];
}
export interface EndpointCapability {
    path: string;
    method?: string;
    operation_id?: string | null;
    selection_hint?: string | null;
    standalone_only?: boolean;
    parameters?: ParameterCapability[];
    response_schema_refs?: string[];
    response_top_level_fields?: string[];
    response_field_paths?: string[];
}
export interface ResourceCapabilities {
    generic_path?: string | null;
    generic_parameters?: ParameterCapability[];
    generic_filter_parameters?: ParameterCapability[];
    selections?: SelectionCapability[];
    endpoints?: EndpointCapability[];
}
export interface CapabilitiesDocument {
    spec?: CapabilitySpec;
    resources: Record<string, ResourceCapabilities>;
}
export declare const defaultCapabilities: CapabilitiesDocument;
/** Parse JSON, accepting an optional leading byte order mark. */
export declare function capabilitiesFromJson(content: string): CapabilitiesDocument;
/** Companion utility for the resource metadata selection accessor. */
export declare const ResourceCapabilities: {
    selection(resource: ResourceCapabilities, name: string): SelectionCapability | undefined;
};
/**
 * Read a text file on any runtime: http(s) URLs via fetch, `Deno.readTextFile`, otherwise
 * `node:fs/promises` (Node, Bun). The specifier is computed so browser bundlers do not try to resolve it.
 */
export declare function readTextFile(path: string | URL): Promise<string>;
export declare function capabilitiesFromPath(path: string | URL): Promise<CapabilitiesDocument>;
/** Static helpers are also exposed under the public type's name. */
export declare const CapabilitiesDocument: {
    fromJsonStr: typeof capabilitiesFromJson;
    fromPath: typeof capabilitiesFromPath;
};
