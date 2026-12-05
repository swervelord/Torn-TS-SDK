import type { KeyInfoResponse, KeyLogResponse } from "../generated/models.js";
import type { TornClient } from "../client.js";
import type { HttpTransport } from "../transport.js";
import { ResourceApi, RawSelectionBundle, type OptionsOrId } from "./runtime.js";
import { KeyOptions } from "./options.js";
export { KeyOptions } from "./options.js";
export declare class KeyApi extends ResourceApi<KeyOptions, "key"> {
    static readonly SUPPORTED_SELECTIONS: readonly ["log", "info"];
    constructor(client: TornClient<HttpTransport>);
    info(options?: OptionsOrId<KeyOptions>): Promise<KeyInfoResponse>;
    log(options?: OptionsOrId<KeyOptions>): Promise<KeyLogResponse>;
    logRaw(options?: OptionsOrId<KeyOptions>): Promise<RawSelectionBundle>;
    infoRaw(options?: OptionsOrId<KeyOptions>): Promise<RawSelectionBundle>;
}
