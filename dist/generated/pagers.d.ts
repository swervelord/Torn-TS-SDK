import type { TornClient } from '../client.js';
import type { HttpTransport } from '../transport.js';
import type { JsonValue } from '../types.js';
import type * as M from './models.js';
import { OperationPager, type PagerOptions } from '../pagination.js';
/** Typed pagers (`pages()`, `items()`, `collect()`) for every operation whose response carries `_metadata.links`. */
export declare class Pagers {
    private readonly client;
    constructor(client: TornClient<HttpTransport>);
    /** Pages of `GET /company` (getCompanyGeneric); items at `news` (generic: the branch list present on the page). */
    getCompanyGeneric(params?: M.GetCompanyGenericParams, options?: PagerOptions): OperationPager<M.GetCompanyGenericResponse, JsonValue>;
    /** Pages of `GET /company/{typeId}/companies` (getCompaniesList); items at `companies`. */
    getCompaniesList(params: M.GetCompaniesListParams, options?: PagerOptions): OperationPager<M.GetCompaniesListResponse, NonNullable<M.GetCompaniesListResponse["companies"]>[number]>;
    /** Pages of `GET /company/news` (getMyCompanyNews); items at `news`. */
    getMyCompanyNews(params: M.GetMyCompanyNewsParams, options?: PagerOptions): OperationPager<M.GetMyCompanyNewsResponse, NonNullable<M.GetMyCompanyNewsResponse["news"]>[number]>;
    /** Pages of `GET /company/search` (getCompaniesSearch); items at `search`. */
    getCompaniesSearch(params?: M.GetCompaniesSearchParams, options?: PagerOptions): OperationPager<M.GetCompaniesSearchResponse, NonNullable<M.GetCompaniesSearchResponse["search"]>[number]>;
    /** Pages of `GET /faction` (getFactionGeneric); items at `news`, `revives`, `attacks`, `chains`, `crimes`, `raids`, `warfare`, `inventory`, `rankedwars`, `warfarechains`, `warfareterritory`, `warfareraids`, `warfareranked` (generic: the branch list present on the page). */
    getFactionGeneric(params?: M.GetFactionGenericParams, options?: PagerOptions): OperationPager<M.GetFactionGenericResponse, JsonValue>;
    /** Pages of `GET /faction/{id}/chains` (getFactionCompletedChains); items at `chains`. */
    getFactionCompletedChains(params: M.GetFactionCompletedChainsParams, options?: PagerOptions): OperationPager<M.GetFactionCompletedChainsResponse, NonNullable<M.GetFactionCompletedChainsResponse["chains"]>[number]>;
    /** Pages of `GET /faction/{id}/raids` (getFactionRaidsHistory); items at `raids`. */
    getFactionRaidsHistory(params: M.GetFactionRaidsHistoryParams, options?: PagerOptions): OperationPager<M.GetFactionRaidsHistoryResponse, NonNullable<M.GetFactionRaidsHistoryResponse["raids"]>[number]>;
    /** Pages of `GET /faction/{id}/rankedwars` (getFactionRankedWarsHistory); items at `rankedwars`. */
    getFactionRankedWarsHistory(params: M.GetFactionRankedWarsHistoryParams, options?: PagerOptions): OperationPager<M.GetFactionRankedWarsHistoryResponse, NonNullable<M.GetFactionRankedWarsHistoryResponse["rankedwars"]>[number]>;
    /** Pages of `GET /faction/attacks` (getMyFactionAttacks); items at `attacks`. */
    getMyFactionAttacks(params?: M.GetMyFactionAttacksParams, options?: PagerOptions): OperationPager<M.GetMyFactionAttacksResponse, NonNullable<M.GetMyFactionAttacksResponse["attacks"]>[number]>;
    /** Pages of `GET /faction/attacksfull` (getMyFactionAttacksSimplified); items at `attacks`. */
    getMyFactionAttacksSimplified(params?: M.GetMyFactionAttacksSimplifiedParams, options?: PagerOptions): OperationPager<M.GetMyFactionAttacksSimplifiedResponse, NonNullable<M.GetMyFactionAttacksSimplifiedResponse["attacks"]>[number]>;
    /** Pages of `GET /faction/chains` (getMyFactionCompletedChains); items at `chains`. */
    getMyFactionCompletedChains(params?: M.GetMyFactionCompletedChainsParams, options?: PagerOptions): OperationPager<M.GetMyFactionCompletedChainsResponse, NonNullable<M.GetMyFactionCompletedChainsResponse["chains"]>[number]>;
    /** Pages of `GET /faction/crimes` (getMyFactionOrganizedCrimes); items at `crimes`. */
    getMyFactionOrganizedCrimes(params?: M.GetMyFactionOrganizedCrimesParams, options?: PagerOptions): OperationPager<M.GetMyFactionOrganizedCrimesResponse, NonNullable<M.GetMyFactionOrganizedCrimesResponse["crimes"]>[number]>;
    /** Pages of `GET /faction/inventory` (getMyFactionInventory); items at `inventory`. */
    getMyFactionInventory(params: M.GetMyFactionInventoryParams, options?: PagerOptions): OperationPager<M.GetMyFactionInventoryResponse, NonNullable<M.GetMyFactionInventoryResponse["inventory"]>[number]>;
    /** Pages of `GET /faction/news` (getMyFactionNews); items at `news`. */
    getMyFactionNews(params: M.GetMyFactionNewsParams, options?: PagerOptions): OperationPager<M.GetMyFactionNewsResponse, NonNullable<M.GetMyFactionNewsResponse["news"]>[number]>;
    /** Pages of `GET /faction/raids` (getMyFactionRaidsHistory); items at `raids`. */
    getMyFactionRaidsHistory(params?: M.GetMyFactionRaidsHistoryParams, options?: PagerOptions): OperationPager<M.GetMyFactionRaidsHistoryResponse, NonNullable<M.GetMyFactionRaidsHistoryResponse["raids"]>[number]>;
    /** Pages of `GET /faction/rankedwars` (getMyFactionRankedWarsHistory); items at `rankedwars`. */
    getMyFactionRankedWarsHistory(params?: M.GetMyFactionRankedWarsHistoryParams, options?: PagerOptions): OperationPager<M.GetMyFactionRankedWarsHistoryResponse, NonNullable<M.GetMyFactionRankedWarsHistoryResponse["rankedwars"]>[number]>;
    /** Pages of `GET /faction/reports` (getMyFactionReports); items at `reports`. */
    getMyFactionReports(params?: M.GetMyFactionReportsParams, options?: PagerOptions): OperationPager<M.GetMyFactionReportsResponse, NonNullable<M.GetMyFactionReportsResponse["reports"]>[number]>;
    /** Pages of `GET /faction/revives` (getMyFactionRevives); items at `revives`. */
    getMyFactionRevives(params?: M.GetMyFactionRevivesParams, options?: PagerOptions): OperationPager<M.GetMyFactionRevivesResponse, NonNullable<M.GetMyFactionRevivesResponse["revives"]>[number]>;
    /** Pages of `GET /faction/revivesFull` (getMyFactionRevivesSimplified); items at `revives`. */
    getMyFactionRevivesSimplified(params?: M.GetMyFactionRevivesSimplifiedParams, options?: PagerOptions): OperationPager<M.GetMyFactionRevivesSimplifiedResponse, NonNullable<M.GetMyFactionRevivesSimplifiedResponse["revives"]>[number]>;
    /** Pages of `GET /faction/search` (getFactionSearch); items at `search`. */
    getFactionSearch(params?: M.GetFactionSearchParams, options?: PagerOptions): OperationPager<M.GetFactionSearchResponse, NonNullable<M.GetFactionSearchResponse["search"]>[number]>;
    /** Pages of `GET /faction/warfare` (getWarfare); items at `warfare`. */
    getWarfare(params: M.GetWarfareParams, options?: PagerOptions): OperationPager<M.GetWarfareResponse, NonNullable<M.GetWarfareResponse["warfare"]>[number]>;
    /** Pages of `GET /faction/warfarechains` (getWarfareChains); items at `warfarechains`. */
    getWarfareChains(params: M.GetWarfareChainsParams, options?: PagerOptions): OperationPager<M.GetWarfareChainsResponse, NonNullable<M.GetWarfareChainsResponse["warfarechains"]>[number]>;
    /** Pages of `GET /faction/warfareraids` (getWarfareRaids); items at `warfareraids`. */
    getWarfareRaids(params?: M.GetWarfareRaidsParams, options?: PagerOptions): OperationPager<M.GetWarfareRaidsResponse, NonNullable<M.GetWarfareRaidsResponse["warfareraids"]>[number]>;
    /** Pages of `GET /faction/warfareranked` (getWarfareRankedWars); items at `warfareranked`. */
    getWarfareRankedWars(params?: M.GetWarfareRankedWarsParams, options?: PagerOptions): OperationPager<M.GetWarfareRankedWarsResponse, NonNullable<M.GetWarfareRankedWarsResponse["warfareranked"]>[number]>;
    /** Pages of `GET /faction/warfareterritory` (getWarfareTerritoryWars); items at `warfareterritory`. */
    getWarfareTerritoryWars(params?: M.GetWarfareTerritoryWarsParams, options?: PagerOptions): OperationPager<M.GetWarfareTerritoryWarsResponse, NonNullable<M.GetWarfareTerritoryWarsResponse["warfareterritory"]>[number]>;
    /** Pages of `GET /forum` (getForumGeneric); items at `threads`, `posts`, `search` (generic: the branch list present on the page). */
    getForumGeneric(params?: M.GetForumGenericParams, options?: PagerOptions): OperationPager<M.GetForumGenericResponse, JsonValue>;
    /** Pages of `GET /forum/{categoryIds}/threads` (getForumThreads); items at `threads`. */
    getForumThreads(params: M.GetForumThreadsParams, options?: PagerOptions): OperationPager<M.GetForumThreadsResponse, NonNullable<M.GetForumThreadsResponse["threads"]>[number]>;
    /** Pages of `GET /forum/{threadId}/posts` (getForumThreadPosts); items at `posts`. */
    getForumThreadPosts(params: M.GetForumThreadPostsParams, options?: PagerOptions): OperationPager<M.GetForumThreadPostsResponse, NonNullable<M.GetForumThreadPostsResponse["posts"]>[number]>;
    /** Pages of `GET /forum/search` (searchForumPosts); items at `search`. */
    searchForumPosts(params?: M.SearchForumPostsParams, options?: PagerOptions): OperationPager<M.SearchForumPostsResponse, NonNullable<M.SearchForumPostsResponse["search"]>[number]>;
    /** Pages of `GET /forum/threads` (getForumAllThreads); items at `threads`. */
    getForumAllThreads(params?: M.GetForumAllThreadsParams, options?: PagerOptions): OperationPager<M.GetForumAllThreadsResponse, NonNullable<M.GetForumAllThreadsResponse["threads"]>[number]>;
    /** Pages of `GET /market` (getMarketGeneric); items at `itemmarket.listings`, `itemhistory`, `pointshistory`, `rentals.listings`, `auctionhouse`, `properties.listings` (generic: the branch list present on the page). */
    getMarketGeneric(params?: M.GetMarketGenericParams, options?: PagerOptions): OperationPager<M.GetMarketGenericResponse, JsonValue>;
    /** Pages of `GET /market/{id}/auctionhouse` (getMarketAuctionHouseItem); items at `auctionhouse`. */
    getMarketAuctionHouseItem(params: M.GetMarketAuctionHouseItemParams, options?: PagerOptions): OperationPager<M.GetMarketAuctionHouseItemResponse, NonNullable<M.GetMarketAuctionHouseItemResponse["auctionhouse"]>[number]>;
    /** Pages of `GET /market/{id}/itemhistory` (getMarketItemHistory); items at `itemhistory`. */
    getMarketItemHistory(params: M.GetMarketItemHistoryParams, options?: PagerOptions): OperationPager<M.GetMarketItemHistoryResponse, NonNullable<M.GetMarketItemHistoryResponse["itemhistory"]>[number]>;
    /** Pages of `GET /market/{id}/itemmarket` (getMarketItemMarketItem); items at `itemmarket.listings`. */
    getMarketItemMarketItem(params: M.GetMarketItemMarketItemParams, options?: PagerOptions): OperationPager<M.GetMarketItemMarketItemResponse, NonNullable<NonNullable<M.GetMarketItemMarketItemResponse["itemmarket"]>["listings"]>[number]>;
    /** Pages of `GET /market/{propertyTypeId}/properties` (getMarketProperties); items at `properties.listings`. */
    getMarketProperties(params: M.GetMarketPropertiesParams, options?: PagerOptions): OperationPager<M.GetMarketPropertiesResponse, NonNullable<NonNullable<M.GetMarketPropertiesResponse["properties"]>["listings"]>[number]>;
    /** Pages of `GET /market/{propertyTypeId}/rentals` (getMarketPropertiesRental); items at `rentals.listings`. */
    getMarketPropertiesRental(params: M.GetMarketPropertiesRentalParams, options?: PagerOptions): OperationPager<M.GetMarketPropertiesRentalResponse, NonNullable<NonNullable<M.GetMarketPropertiesRentalResponse["rentals"]>["listings"]>[number]>;
    /** Pages of `GET /market/auctionhouse` (getMarketAuctionHouse); items at `auctionhouse`. */
    getMarketAuctionHouse(params?: M.GetMarketAuctionHouseParams, options?: PagerOptions): OperationPager<M.GetMarketAuctionHouseResponse, NonNullable<M.GetMarketAuctionHouseResponse["auctionhouse"]>[number]>;
    /** Pages of `GET /market/pointshistory` (getMarketPointsHistory); items at `pointshistory`. */
    getMarketPointsHistory(params?: M.GetMarketPointsHistoryParams, options?: PagerOptions): OperationPager<M.GetMarketPointsHistoryResponse, NonNullable<M.GetMarketPointsHistoryResponse["pointshistory"]>[number]>;
    /** Pages of `GET /racing` (getRacingGeneric); items at `races` (generic: the branch list present on the page). */
    getRacingGeneric(params?: M.GetRacingGenericParams, options?: PagerOptions): OperationPager<M.GetRacingGenericResponse, JsonValue>;
    /** Pages of `GET /racing/races` (getRacingRaces); items at `races`. */
    getRacingRaces(params?: M.GetRacingRacesParams, options?: PagerOptions): OperationPager<M.GetRacingRacesResponse, NonNullable<M.GetRacingRacesResponse["races"]>[number]>;
    /** Pages of `GET /torn` (getTornGeneric); items at `hof`, `factionhof`, `eliminationteam`, `bounties`, `attacklog.log`, `territory` (generic: the branch list present on the page). */
    getTornGeneric(params?: M.GetTornGenericParams, options?: PagerOptions): OperationPager<M.GetTornGenericResponse, JsonValue>;
    /** Pages of `GET /torn/{id}/eliminationteam` (getTornEliminationTeam); items at `eliminationteam`. */
    getTornEliminationTeam(params: M.GetTornEliminationTeamParams, options?: PagerOptions): OperationPager<M.GetTornEliminationTeamResponse, NonNullable<M.GetTornEliminationTeamResponse["eliminationteam"]>[number]>;
    /** Pages of `GET /torn/attacklog` (getTornAttackLog); items at `attacklog.log`. */
    getTornAttackLog(params: M.GetTornAttackLogParams, options?: PagerOptions): OperationPager<M.GetTornAttackLogResponse, NonNullable<NonNullable<M.GetTornAttackLogResponse["attacklog"]>["log"]>[number]>;
    /** Pages of `GET /torn/bounties` (getTornBounties); items at `bounties`. */
    getTornBounties(params?: M.GetTornBountiesParams, options?: PagerOptions): OperationPager<M.GetTornBountiesResponse, NonNullable<M.GetTornBountiesResponse["bounties"]>[number]>;
    /** Pages of `GET /torn/factionhof` (getTornFactionHoF); items at `factionhof`. */
    getTornFactionHoF(params: M.GetTornFactionHoFParams, options?: PagerOptions): OperationPager<M.GetTornFactionHoFResponse, NonNullable<M.GetTornFactionHoFResponse["factionhof"]>[number]>;
    /** Pages of `GET /torn/hof` (getTornHoF); items at `hof`. */
    getTornHoF(params: M.GetTornHoFParams, options?: PagerOptions): OperationPager<M.GetTornHoFResponse, NonNullable<M.GetTornHoFResponse["hof"]>[number]>;
    /** Pages of `GET /torn/territory` (getTornTerritory); items at `territory`. */
    getTornTerritory(params?: M.GetTornTerritoryParams, options?: PagerOptions): OperationPager<M.GetTornTerritoryResponse, NonNullable<M.GetTornTerritoryResponse["territory"]>[number]>;
    /** Pages of `GET /user` (getUserGeneric); items at `races`, `forumPosts`, `forumThreads`, `reports`, `properties`, `revives`, `itemmarket`, `list`, `playerlists`, `attacks`, `referrals`, `trades`, `events`, `messages`, `inventory.items`, `bazaar.items`, `display.items`, `auctionhouse` (generic: the branch list present on the page). */
    getUserGeneric(params?: M.GetUserGenericParams, options?: PagerOptions): OperationPager<M.GetUserGenericResponse, JsonValue>;
    /** Pages of `GET /user/{id}/display` (getUserDisplayCase); items at `display.items`. */
    getUserDisplayCase(params: M.GetUserDisplayCaseParams, options?: PagerOptions): OperationPager<M.GetUserDisplayCaseResponse, NonNullable<NonNullable<M.GetUserDisplayCaseResponse["display"]>["items"]>[number]>;
    /** Pages of `GET /user/{id}/forumposts` (getUserForumPosts); items at `forumPosts`. */
    getUserForumPosts(params: M.GetUserForumPostsParams, options?: PagerOptions): OperationPager<M.GetUserForumPostsResponse, NonNullable<M.GetUserForumPostsResponse["forumPosts"]>[number]>;
    /** Pages of `GET /user/{id}/forumthreads` (getUserForumThreads); items at `forumThreads`. */
    getUserForumThreads(params: M.GetUserForumThreadsParams, options?: PagerOptions): OperationPager<M.GetUserForumThreadsResponse, NonNullable<M.GetUserForumThreadsResponse["forumThreads"]>[number]>;
    /** Pages of `GET /user/{id}/properties` (getUserProperties); items at `properties`. */
    getUserProperties(params: M.GetUserPropertiesParams, options?: PagerOptions): OperationPager<M.GetUserPropertiesResponse, NonNullable<M.GetUserPropertiesResponse["properties"]>[number]>;
    /** Pages of `GET /user/attacks` (getMyAttacks); items at `attacks`. */
    getMyAttacks(params?: M.GetMyAttacksParams, options?: PagerOptions): OperationPager<M.GetMyAttacksResponse, NonNullable<M.GetMyAttacksResponse["attacks"]>[number]>;
    /** Pages of `GET /user/attacksfull` (getMyAttacksSimplified); items at `attacks`. */
    getMyAttacksSimplified(params?: M.GetMyAttacksSimplifiedParams, options?: PagerOptions): OperationPager<M.GetMyAttacksSimplifiedResponse, NonNullable<M.GetMyAttacksSimplifiedResponse["attacks"]>[number]>;
    /** Pages of `GET /user/auctionhouse` (getMyAuctionHouseListings); items at `auctionhouse`. */
    getMyAuctionHouseListings(params?: M.GetMyAuctionHouseListingsParams, options?: PagerOptions): OperationPager<M.GetMyAuctionHouseListingsResponse, NonNullable<M.GetMyAuctionHouseListingsResponse["auctionhouse"]>[number]>;
    /** Pages of `GET /user/bazaar` (getMyBazaar); items at `bazaar.items`. */
    getMyBazaar(params?: M.GetMyBazaarParams, options?: PagerOptions): OperationPager<M.GetMyBazaarResponse, NonNullable<NonNullable<M.GetMyBazaarResponse["bazaar"]>["items"]>[number]>;
    /** Pages of `GET /user/display` (getMyDisplayCase); items at `display.items`. */
    getMyDisplayCase(params?: M.GetMyDisplayCaseParams, options?: PagerOptions): OperationPager<M.GetMyDisplayCaseResponse, NonNullable<NonNullable<M.GetMyDisplayCaseResponse["display"]>["items"]>[number]>;
    /** Pages of `GET /user/events` (getMyEvents); items at `events`. */
    getMyEvents(params?: M.GetMyEventsParams, options?: PagerOptions): OperationPager<M.GetMyEventsResponse, NonNullable<M.GetMyEventsResponse["events"]>[number]>;
    /** Pages of `GET /user/forumposts` (getMyForumPosts); items at `forumPosts`. */
    getMyForumPosts(params?: M.GetMyForumPostsParams, options?: PagerOptions): OperationPager<M.GetMyForumPostsResponse, NonNullable<M.GetMyForumPostsResponse["forumPosts"]>[number]>;
    /** Pages of `GET /user/forumthreads` (getMyForumThreads); items at `forumThreads`. */
    getMyForumThreads(params?: M.GetMyForumThreadsParams, options?: PagerOptions): OperationPager<M.GetMyForumThreadsResponse, NonNullable<M.GetMyForumThreadsResponse["forumThreads"]>[number]>;
    /** Pages of `GET /user/inventory` (getMyInventory); items at `inventory.items`. */
    getMyInventory(params: M.GetMyInventoryParams, options?: PagerOptions): OperationPager<M.GetMyInventoryResponse, NonNullable<NonNullable<M.GetMyInventoryResponse["inventory"]>["items"]>[number]>;
    /** Pages of `GET /user/itemmarket` (getMyItemMarketListings); items at `itemmarket`. */
    getMyItemMarketListings(params?: M.GetMyItemMarketListingsParams, options?: PagerOptions): OperationPager<M.GetMyItemMarketListingsResponse, NonNullable<M.GetMyItemMarketListingsResponse["itemmarket"]>[number]>;
    /** Pages of `GET /user/list` (getMyContactsList); items at `list`. */
    getMyContactsList(params: M.GetMyContactsListParams, options?: PagerOptions): OperationPager<M.GetMyContactsListResponse, NonNullable<M.GetMyContactsListResponse["list"]>[number]>;
    /** Pages of `GET /user/log` (getMyLogs); items at `log`. */
    getMyLogs(params?: M.GetMyLogsParams, options?: PagerOptions): OperationPager<M.GetMyLogsResponse, NonNullable<M.GetMyLogsResponse["log"]>[number]>;
    /** Pages of `GET /user/messages` (getMyMessages); items at `messages`. */
    getMyMessages(params?: M.GetMyMessagesParams, options?: PagerOptions): OperationPager<M.GetMyMessagesResponse, NonNullable<M.GetMyMessagesResponse["messages"]>[number]>;
    /** Pages of `GET /user/playerlists` (getMyPlayerLists); items at `playerlists`. */
    getMyPlayerLists(params: M.GetMyPlayerListsParams, options?: PagerOptions): OperationPager<M.GetMyPlayerListsResponse, NonNullable<M.GetMyPlayerListsResponse["playerlists"]>[number]>;
    /** Pages of `GET /user/properties` (getMyProperties); items at `properties`. */
    getMyProperties(params?: M.GetMyPropertiesParams, options?: PagerOptions): OperationPager<M.GetMyPropertiesResponse, NonNullable<M.GetMyPropertiesResponse["properties"]>[number]>;
    /** Pages of `GET /user/races` (getMyRaces); items at `races`. */
    getMyRaces(params?: M.GetMyRacesParams, options?: PagerOptions): OperationPager<M.GetMyRacesResponse, NonNullable<M.GetMyRacesResponse["races"]>[number]>;
    /** Pages of `GET /user/referrals` (getMyReferrals); items at `referrals`. */
    getMyReferrals(params?: M.GetMyReferralsParams, options?: PagerOptions): OperationPager<M.GetMyReferralsResponse, NonNullable<M.GetMyReferralsResponse["referrals"]>[number]>;
    /** Pages of `GET /user/reports` (getMyReports); items at `reports`. */
    getMyReports(params?: M.GetMyReportsParams, options?: PagerOptions): OperationPager<M.GetMyReportsResponse, NonNullable<M.GetMyReportsResponse["reports"]>[number]>;
    /** Pages of `GET /user/revives` (getMyRevives); items at `revives`. */
    getMyRevives(params?: M.GetMyRevivesParams, options?: PagerOptions): OperationPager<M.GetMyRevivesResponse, NonNullable<M.GetMyRevivesResponse["revives"]>[number]>;
    /** Pages of `GET /user/revivesFull` (getMyRevivesSimplified); items at `revives`. */
    getMyRevivesSimplified(params?: M.GetMyRevivesSimplifiedParams, options?: PagerOptions): OperationPager<M.GetMyRevivesSimplifiedResponse, NonNullable<M.GetMyRevivesSimplifiedResponse["revives"]>[number]>;
    /** Pages of `GET /user/search` (getUsersSearch); items at `search`. */
    getUsersSearch(params?: M.GetUsersSearchParams, options?: PagerOptions): OperationPager<M.GetUsersSearchResponse, NonNullable<M.GetUsersSearchResponse["search"]>[number]>;
    /** Pages of `GET /user/trades` (getMyTrades); items at `trades`. */
    getMyTrades(params?: M.GetMyTradesParams, options?: PagerOptions): OperationPager<M.GetMyTradesResponse, NonNullable<M.GetMyTradesResponse["trades"]>[number]>;
}
/** Every paginated operationId (74 at Torn API 6.28.0). */
export declare const paginatedOperationIds: readonly ["getCompanyGeneric", "getCompaniesList", "getMyCompanyNews", "getCompaniesSearch", "getFactionGeneric", "getFactionCompletedChains", "getFactionRaidsHistory", "getFactionRankedWarsHistory", "getMyFactionAttacks", "getMyFactionAttacksSimplified", "getMyFactionCompletedChains", "getMyFactionOrganizedCrimes", "getMyFactionInventory", "getMyFactionNews", "getMyFactionRaidsHistory", "getMyFactionRankedWarsHistory", "getMyFactionReports", "getMyFactionRevives", "getMyFactionRevivesSimplified", "getFactionSearch", "getWarfare", "getWarfareChains", "getWarfareRaids", "getWarfareRankedWars", "getWarfareTerritoryWars", "getForumGeneric", "getForumThreads", "getForumThreadPosts", "searchForumPosts", "getForumAllThreads", "getMarketGeneric", "getMarketAuctionHouseItem", "getMarketItemHistory", "getMarketItemMarketItem", "getMarketProperties", "getMarketPropertiesRental", "getMarketAuctionHouse", "getMarketPointsHistory", "getRacingGeneric", "getRacingRaces", "getTornGeneric", "getTornEliminationTeam", "getTornAttackLog", "getTornBounties", "getTornFactionHoF", "getTornHoF", "getTornTerritory", "getUserGeneric", "getUserDisplayCase", "getUserForumPosts", "getUserForumThreads", "getUserProperties", "getMyAttacks", "getMyAttacksSimplified", "getMyAuctionHouseListings", "getMyBazaar", "getMyDisplayCase", "getMyEvents", "getMyForumPosts", "getMyForumThreads", "getMyInventory", "getMyItemMarketListings", "getMyContactsList", "getMyLogs", "getMyMessages", "getMyPlayerLists", "getMyProperties", "getMyRaces", "getMyReferrals", "getMyReports", "getMyRevives", "getMyRevivesSimplified", "getUsersSearch", "getMyTrades"];
export type PaginatedOperationId = typeof paginatedOperationIds[number];
