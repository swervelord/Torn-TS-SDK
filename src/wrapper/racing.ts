import type { RacingCarUpgradesResponse, RacingCarsResponse, RacingLookupResponse, RacingRaceDetailsResponse, RacingRacesResponse, RacingTrackRecordsResponse, RacingTracksResponse, TimestampResponse } from "../generated/models.ts";
import type { TornClient } from "../client.ts";
import type { HttpTransport } from "../transport.ts";
import { ResourceApi, RawSelectionBundle, type OptionsOrId } from "./runtime.ts";
import { RacingOptions } from "./options.ts";
import type { RacingCarUpgradesBundle, RacingCarsBundle, RacingLookupBundle, RacingRaceBundle, RacingRacesBundle, RacingRecordsBundle, RacingTimestampBundle, RacingTracksBundle } from "../models/manual.ts";
export { RacingOptions } from "./options.ts";

export class RacingApi extends ResourceApi<RacingOptions, "racing"> {
  static readonly SUPPORTED_SELECTIONS = ["records", "races", "tracks", "timestamp", "carupgrades", "cars", "race", "lookup"] as const;
  constructor(client: TornClient<HttpTransport>) { super(client, "racing", RacingApi.SUPPORTED_SELECTIONS, () => new RacingOptions()); }
  async race(options: OptionsOrId<RacingOptions> = new RacingOptions()): Promise<RacingRaceDetailsResponse> {
    return this.executeTyped<RacingRaceDetailsResponse>("race", options, "RacingRaceDetailsResponse", false);
  }
  async races(options: OptionsOrId<RacingOptions> = new RacingOptions()): Promise<RacingRacesResponse> {
    return this.executeTyped<RacingRacesResponse>("races", options, "RacingRacesResponse", false);
  }
  async records(options: OptionsOrId<RacingOptions> = new RacingOptions()): Promise<RacingTrackRecordsResponse> {
    return this.executeTyped<RacingTrackRecordsResponse>("records", options, "RacingTrackRecordsResponse", false);
  }
  async tracks(options: OptionsOrId<RacingOptions> = new RacingOptions()): Promise<RacingTracksResponse> {
    return this.executeTyped<RacingTracksResponse>("tracks", options, "RacingTracksResponse", false);
  }
  async cars(options: OptionsOrId<RacingOptions> = new RacingOptions()): Promise<RacingCarsResponse> {
    return this.executeTyped<RacingCarsResponse>("cars", options, "RacingCarsResponse", false);
  }
  async carupgrades(options: OptionsOrId<RacingOptions> = new RacingOptions()): Promise<RacingCarUpgradesResponse> {
    return this.executeTyped<RacingCarUpgradesResponse>("carupgrades", options, "RacingCarUpgradesResponse", false);
  }
  async lookup(options: OptionsOrId<RacingOptions> = new RacingOptions()): Promise<RacingLookupResponse> {
    return this.executeTyped<RacingLookupResponse>("lookup", options, "RacingLookupResponse", false);
  }
  async timestamp(options: OptionsOrId<RacingOptions> = new RacingOptions()): Promise<TimestampResponse> {
    return this.executeTyped<TimestampResponse>("timestamp", options, "TimestampResponse", false);
  }
  recordsRaw(options: OptionsOrId<RacingOptions> = new RacingOptions()): Promise<RawSelectionBundle> { return this.rawSelection("records", options); }
  racesRaw(options: OptionsOrId<RacingOptions> = new RacingOptions()): Promise<RawSelectionBundle> { return this.rawSelection("races", options); }
  tracksRaw(options: OptionsOrId<RacingOptions> = new RacingOptions()): Promise<RawSelectionBundle> { return this.rawSelection("tracks", options); }
  timestampRaw(options: OptionsOrId<RacingOptions> = new RacingOptions()): Promise<RawSelectionBundle> { return this.rawSelection("timestamp", options); }
  carupgradesRaw(options: OptionsOrId<RacingOptions> = new RacingOptions()): Promise<RawSelectionBundle> { return this.rawSelection("carupgrades", options); }
  carsRaw(options: OptionsOrId<RacingOptions> = new RacingOptions()): Promise<RawSelectionBundle> { return this.rawSelection("cars", options); }
  raceRaw(options: OptionsOrId<RacingOptions> = new RacingOptions()): Promise<RawSelectionBundle> { return this.rawSelection("race", options); }
  lookupRaw(options: OptionsOrId<RacingOptions> = new RacingOptions()): Promise<RawSelectionBundle> { return this.rawSelection("lookup", options); }
}
