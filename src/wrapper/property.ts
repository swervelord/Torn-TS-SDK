import type { PropertyLookupResponse, PropertyPropertyResponse, TimestampResponse } from "../generated/models.ts";
import type { TornClient } from "../client.ts";
import type { HttpTransport } from "../transport.ts";
import { ResourceApi, RawSelectionBundle, type OptionsOrId } from "./runtime.ts";
import { PropertyOptions } from "./options.ts";
import type { PropertyBundle, PropertyLookupBundle, PropertyTimestampBundle } from "../models/manual.ts";
export { PropertyOptions } from "./options.ts";

export class PropertyApi extends ResourceApi<PropertyOptions, "property"> {
  static readonly SUPPORTED_SELECTIONS = ["timestamp", "property", "lookup"] as const;
  constructor(client: TornClient<HttpTransport>) { super(client, "property", PropertyApi.SUPPORTED_SELECTIONS, () => new PropertyOptions()); }
  async property(options: OptionsOrId<PropertyOptions> = new PropertyOptions()): Promise<PropertyPropertyResponse> {
    return this.executeTyped<PropertyPropertyResponse>("property", options, "PropertyPropertyResponse", false);
  }
  async lookup(options: OptionsOrId<PropertyOptions> = new PropertyOptions()): Promise<PropertyLookupResponse> {
    return this.executeTyped<PropertyLookupResponse>("lookup", options, "PropertyLookupResponse", false);
  }
  async timestamp(options: OptionsOrId<PropertyOptions> = new PropertyOptions()): Promise<TimestampResponse> {
    return this.executeTyped<TimestampResponse>("timestamp", options, "TimestampResponse", false);
  }
  timestampRaw(options: OptionsOrId<PropertyOptions> = new PropertyOptions()): Promise<RawSelectionBundle> { return this.rawSelection("timestamp", options); }
  propertyRaw(options: OptionsOrId<PropertyOptions> = new PropertyOptions()): Promise<RawSelectionBundle> { return this.rawSelection("property", options); }
  lookupRaw(options: OptionsOrId<PropertyOptions> = new PropertyOptions()): Promise<RawSelectionBundle> { return this.rawSelection("lookup", options); }
}
