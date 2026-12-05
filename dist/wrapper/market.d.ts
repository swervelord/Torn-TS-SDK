import type { AuctionHouseListingResponse, AuctionHouseResponse, MarketItemMarketResponse, MarketLookupResponse, MarketPropertiesResponse, MarketRentalsResponse, TimestampResponse } from "../generated/models.js";
import type { TornClient } from "../client.js";
import type { HttpTransport } from "../transport.js";
import { ResourceApi, RawSelectionBundle, type OptionsOrId } from "./runtime.js";
import { MarketOptions } from "./options.js";
import type { MarketBazaarBundle } from "../models/manual.js";
import type { MarketItemHistoryResponse, MarketPointsHistoryResponse, PointsMarketResponse } from "../generated/models.js";
export { MarketOptions } from "./options.js";
export declare class MarketApi extends ResourceApi<MarketOptions, "market"> {
    static readonly SUPPORTED_SELECTIONS: readonly ["properties", "pointsmarket", "timestamp", "rentals", "lookup", "auctionhouselisting", "auctionhouse", "itemmarket", "bazaar", "pointshistory", "itemhistory"];
    constructor(client: TornClient<HttpTransport>);
    /** Points price and circulation history (`limit` 1-1000, default 100; `sort`, `from`, `to`; paginated), from API v2. */
    pointshistory(options?: OptionsOrId<MarketOptions>): Promise<MarketPointsHistoryResponse>;
    pointshistoryRaw(options?: OptionsOrId<MarketOptions>): Promise<RawSelectionBundle>;
    /** Item price and circulation history for an item id (`limit` 1-1000, default 100; `sort`, `from`, `to`; paginated), from API v2. */
    itemhistory(options?: OptionsOrId<MarketOptions>): Promise<MarketItemHistoryResponse>;
    itemhistoryRaw(options?: OptionsOrId<MarketOptions>): Promise<RawSelectionBundle>;
    bazaar(options?: OptionsOrId<MarketOptions>): Promise<MarketBazaarBundle>;
    lookup(options?: OptionsOrId<MarketOptions>): Promise<MarketLookupResponse>;
    timestamp(options?: OptionsOrId<MarketOptions>): Promise<TimestampResponse>;
    pointsmarket(options?: OptionsOrId<MarketOptions>): Promise<PointsMarketResponse>;
    properties(options?: OptionsOrId<MarketOptions>): Promise<MarketPropertiesResponse>;
    rentals(options?: OptionsOrId<MarketOptions>): Promise<MarketRentalsResponse>;
    itemmarket(options?: OptionsOrId<MarketOptions>): Promise<MarketItemMarketResponse>;
    auctionhouse(options?: OptionsOrId<MarketOptions>): Promise<AuctionHouseResponse>;
    auctionhouselisting(options?: OptionsOrId<MarketOptions>): Promise<AuctionHouseListingResponse>;
    propertiesRaw(options?: OptionsOrId<MarketOptions>): Promise<RawSelectionBundle>;
    pointsmarketRaw(options?: OptionsOrId<MarketOptions>): Promise<RawSelectionBundle>;
    timestampRaw(options?: OptionsOrId<MarketOptions>): Promise<RawSelectionBundle>;
    rentalsRaw(options?: OptionsOrId<MarketOptions>): Promise<RawSelectionBundle>;
    lookupRaw(options?: OptionsOrId<MarketOptions>): Promise<RawSelectionBundle>;
    auctionhouselistingRaw(options?: OptionsOrId<MarketOptions>): Promise<RawSelectionBundle>;
    auctionhouseRaw(options?: OptionsOrId<MarketOptions>): Promise<RawSelectionBundle>;
    itemmarketRaw(options?: OptionsOrId<MarketOptions>): Promise<RawSelectionBundle>;
    bazaarRaw(options?: OptionsOrId<MarketOptions>): Promise<RawSelectionBundle>;
}
