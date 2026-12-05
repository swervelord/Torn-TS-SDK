import type { RacingCarUpgradesResponse, RacingCarsResponse, RacingLookupResponse, RacingRaceDetailsResponse, RacingRacesResponse, RacingTrackRecordsResponse, RacingTracksResponse, TimestampResponse } from "../generated/models.js";
import type { TornClient } from "../client.js";
import type { HttpTransport } from "../transport.js";
import { ResourceApi, RawSelectionBundle, type OptionsOrId } from "./runtime.js";
import { RacingOptions } from "./options.js";
export { RacingOptions } from "./options.js";
export declare class RacingApi extends ResourceApi<RacingOptions, "racing"> {
    static readonly SUPPORTED_SELECTIONS: readonly ["records", "races", "tracks", "timestamp", "carupgrades", "cars", "race", "lookup"];
    constructor(client: TornClient<HttpTransport>);
    race(options?: OptionsOrId<RacingOptions>): Promise<RacingRaceDetailsResponse>;
    races(options?: OptionsOrId<RacingOptions>): Promise<RacingRacesResponse>;
    records(options?: OptionsOrId<RacingOptions>): Promise<RacingTrackRecordsResponse>;
    tracks(options?: OptionsOrId<RacingOptions>): Promise<RacingTracksResponse>;
    cars(options?: OptionsOrId<RacingOptions>): Promise<RacingCarsResponse>;
    carupgrades(options?: OptionsOrId<RacingOptions>): Promise<RacingCarUpgradesResponse>;
    lookup(options?: OptionsOrId<RacingOptions>): Promise<RacingLookupResponse>;
    timestamp(options?: OptionsOrId<RacingOptions>): Promise<TimestampResponse>;
    recordsRaw(options?: OptionsOrId<RacingOptions>): Promise<RawSelectionBundle>;
    racesRaw(options?: OptionsOrId<RacingOptions>): Promise<RawSelectionBundle>;
    tracksRaw(options?: OptionsOrId<RacingOptions>): Promise<RawSelectionBundle>;
    timestampRaw(options?: OptionsOrId<RacingOptions>): Promise<RawSelectionBundle>;
    carupgradesRaw(options?: OptionsOrId<RacingOptions>): Promise<RawSelectionBundle>;
    carsRaw(options?: OptionsOrId<RacingOptions>): Promise<RawSelectionBundle>;
    raceRaw(options?: OptionsOrId<RacingOptions>): Promise<RawSelectionBundle>;
    lookupRaw(options?: OptionsOrId<RacingOptions>): Promise<RawSelectionBundle>;
}
