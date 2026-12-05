import type { KeyInfoResponse, KeyLogResponse } from "../generated/models.ts";
import type { TornClient } from "../client.ts";
import type { HttpTransport } from "../transport.ts";
import { ResourceApi, RawSelectionBundle, type OptionsOrId } from "./runtime.ts";
import { KeyOptions } from "./options.ts";
import type { KeyInfoBundle, KeyLogBundle } from "../models/manual.ts";
export { KeyOptions } from "./options.ts";

export class KeyApi extends ResourceApi<KeyOptions, "key"> {
  static readonly SUPPORTED_SELECTIONS = ["log", "info"] as const;
  constructor(client: TornClient<HttpTransport>) { super(client, "key", KeyApi.SUPPORTED_SELECTIONS, () => new KeyOptions()); }
  async info(options: OptionsOrId<KeyOptions> = new KeyOptions()): Promise<KeyInfoResponse> {
    return this.executeTyped<KeyInfoResponse>("info", options, "KeyInfoResponse", false);
  }
  async log(options: OptionsOrId<KeyOptions> = new KeyOptions()): Promise<KeyLogResponse> {
    return this.executeTyped<KeyLogResponse>("log", options, "KeyLogResponse", false);
  }
  logRaw(options: OptionsOrId<KeyOptions> = new KeyOptions()): Promise<RawSelectionBundle> { return this.rawSelection("log", options); }
  infoRaw(options: OptionsOrId<KeyOptions> = new KeyOptions()): Promise<RawSelectionBundle> { return this.rawSelection("info", options); }
}
