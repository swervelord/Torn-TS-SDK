import type { PropertyLookupResponse, PropertyPropertyResponse, TimestampResponse } from "../generated/models.js";
import type { TornClient } from "../client.js";
import type { HttpTransport } from "../transport.js";
import { ResourceApi, RawSelectionBundle, type OptionsOrId } from "./runtime.js";
import { PropertyOptions } from "./options.js";
export { PropertyOptions } from "./options.js";
export declare class PropertyApi extends ResourceApi<PropertyOptions, "property"> {
    static readonly SUPPORTED_SELECTIONS: readonly ["timestamp", "property", "lookup"];
    constructor(client: TornClient<HttpTransport>);
    property(options?: OptionsOrId<PropertyOptions>): Promise<PropertyPropertyResponse>;
    lookup(options?: OptionsOrId<PropertyOptions>): Promise<PropertyLookupResponse>;
    timestamp(options?: OptionsOrId<PropertyOptions>): Promise<TimestampResponse>;
    timestampRaw(options?: OptionsOrId<PropertyOptions>): Promise<RawSelectionBundle>;
    propertyRaw(options?: OptionsOrId<PropertyOptions>): Promise<RawSelectionBundle>;
    lookupRaw(options?: OptionsOrId<PropertyOptions>): Promise<RawSelectionBundle>;
}
