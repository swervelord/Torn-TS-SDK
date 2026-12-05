import type { AuctionHouseListingResponse, AuctionHouseResponse, MarketItemMarketResponse, MarketLookupResponse, MarketPropertiesResponse, MarketRentalsResponse, TimestampResponse } from "../generated/models.ts";
import type { TornClient } from "../client.ts";
import type { HttpTransport } from "../transport.ts";
import { ResourceApi, RawSelectionBundle, type OptionsOrId } from "./runtime.ts";
import { MarketOptions } from "./options.ts";
import type { MarketAuctionHouseBundle, MarketAuctionHouseListingBundle, MarketBazaarBundle, MarketItemMarketBundle, MarketLookupBundle, MarketPropertiesBundle, MarketRentalsBundle, MarketTimestampBundle } from "../models/manual.ts";
import type { MarketItemHistoryResponse, MarketPointsHistoryResponse, PointsMarketResponse } from "../generated/models.ts";
export { MarketOptions } from "./options.ts";

export class MarketApi extends ResourceApi<MarketOptions, "market"> {
  static readonly SUPPORTED_SELECTIONS = ["properties", "pointsmarket", "timestamp", "rentals", "lookup", "auctionhouselisting", "auctionhouse", "itemmarket", "bazaar", "pointshistory", "itemhistory"] as const;
  constructor(client: TornClient<HttpTransport>) { super(client, "market", MarketApi.SUPPORTED_SELECTIONS, () => new MarketOptions()); }
  /** Points price and circulation history (`limit` 1-1000, default 100; `sort`, `from`, `to`; paginated), from API v2. */
  async pointshistory(options: OptionsOrId<MarketOptions> = new MarketOptions()): Promise<MarketPointsHistoryResponse> {
    return this.executeTyped<MarketPointsHistoryResponse>("pointshistory", options, "MarketPointsHistoryResponse", false);
  }
  pointshistoryRaw(options: OptionsOrId<MarketOptions> = new MarketOptions()): Promise<RawSelectionBundle> { return this.rawSelection("pointshistory", options); }
  /** Item price and circulation history for an item id (`limit` 1-1000, default 100; `sort`, `from`, `to`; paginated), from API v2. */
  async itemhistory(options: OptionsOrId<MarketOptions> = new MarketOptions()): Promise<MarketItemHistoryResponse> {
    return this.executeTyped<MarketItemHistoryResponse>("itemhistory", options, "MarketItemHistoryResponse", false);
  }
  itemhistoryRaw(options: OptionsOrId<MarketOptions> = new MarketOptions()): Promise<RawSelectionBundle> { return this.rawSelection("itemhistory", options); }
  async bazaar(options: OptionsOrId<MarketOptions> = new MarketOptions()): Promise<MarketBazaarBundle> {
    return this.executeTyped<MarketBazaarBundle>("bazaar", options, "MarketBazaarBundle", true);
  }
  async lookup(options: OptionsOrId<MarketOptions> = new MarketOptions()): Promise<MarketLookupResponse> {
    return this.executeTyped<MarketLookupResponse>("lookup", options, "MarketLookupResponse", false);
  }
  async timestamp(options: OptionsOrId<MarketOptions> = new MarketOptions()): Promise<TimestampResponse> {
    return this.executeTyped<TimestampResponse>("timestamp", options, "TimestampResponse", false);
  }
  async pointsmarket(options: OptionsOrId<MarketOptions> = new MarketOptions()): Promise<PointsMarketResponse> {
    return this.executeTyped<PointsMarketResponse>("pointsmarket", options, "PointsMarketResponse", false);
  }
  async properties(options: OptionsOrId<MarketOptions> = new MarketOptions()): Promise<MarketPropertiesResponse> {
    return this.executeTyped<MarketPropertiesResponse>("properties", options, "MarketPropertiesResponse", false);
  }
  async rentals(options: OptionsOrId<MarketOptions> = new MarketOptions()): Promise<MarketRentalsResponse> {
    return this.executeTyped<MarketRentalsResponse>("rentals", options, "MarketRentalsResponse", false);
  }
  async itemmarket(options: OptionsOrId<MarketOptions> = new MarketOptions()): Promise<MarketItemMarketResponse> {
    return this.executeTyped<MarketItemMarketResponse>("itemmarket", options, "MarketItemMarketResponse", false);
  }
  async auctionhouse(options: OptionsOrId<MarketOptions> = new MarketOptions()): Promise<AuctionHouseResponse> {
    return this.executeTyped<AuctionHouseResponse>("auctionhouse", options, "AuctionHouseResponse", false);
  }
  async auctionhouselisting(options: OptionsOrId<MarketOptions> = new MarketOptions()): Promise<AuctionHouseListingResponse> {
    return this.executeTyped<AuctionHouseListingResponse>("auctionhouselisting", options, "AuctionHouseListingResponse", false);
  }
  propertiesRaw(options: OptionsOrId<MarketOptions> = new MarketOptions()): Promise<RawSelectionBundle> { return this.rawSelection("properties", options); }
  pointsmarketRaw(options: OptionsOrId<MarketOptions> = new MarketOptions()): Promise<RawSelectionBundle> { return this.rawSelection("pointsmarket", options); }
  timestampRaw(options: OptionsOrId<MarketOptions> = new MarketOptions()): Promise<RawSelectionBundle> { return this.rawSelection("timestamp", options); }
  rentalsRaw(options: OptionsOrId<MarketOptions> = new MarketOptions()): Promise<RawSelectionBundle> { return this.rawSelection("rentals", options); }
  lookupRaw(options: OptionsOrId<MarketOptions> = new MarketOptions()): Promise<RawSelectionBundle> { return this.rawSelection("lookup", options); }
  auctionhouselistingRaw(options: OptionsOrId<MarketOptions> = new MarketOptions()): Promise<RawSelectionBundle> { return this.rawSelection("auctionhouselisting", options); }
  auctionhouseRaw(options: OptionsOrId<MarketOptions> = new MarketOptions()): Promise<RawSelectionBundle> { return this.rawSelection("auctionhouse", options); }
  itemmarketRaw(options: OptionsOrId<MarketOptions> = new MarketOptions()): Promise<RawSelectionBundle> { return this.rawSelection("itemmarket", options); }
  bazaarRaw(options: OptionsOrId<MarketOptions> = new MarketOptions()): Promise<RawSelectionBundle> { return this.rawSelection("bazaar", options); }
}
