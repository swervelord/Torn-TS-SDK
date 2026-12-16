import type { TornClient } from '../client.js';
import type { ExecutionOptions } from '../types.js';
import type { HttpTransport } from '../transport.js';
import type * as M from './models.js';
export declare class OpenApi {
    private readonly client;
    constructor(client: TornClient<HttpTransport>);
    /** Get any Company selection. Key access level depends on the required selections. Choose one or more selections (comma separated). Required key access: public. `GET /company` */
    getCompanyGeneric(params?: M.GetCompanyGenericParams, options?: ExecutionOptions): Promise<M.GetCompanyGenericResponse>;
    /** Get a company's employees. Requires public access key. Required key access: public. `GET /company/{id}/employees` */
    getCompanyEmployees(params: M.GetCompanyEmployeesParams, options?: ExecutionOptions): Promise<M.GetCompanyEmployeesResponse>;
    /** Get a company's profile. Requires public access key. Required key access: public. `GET /company/{id}/profile` */
    getCompanyProfile(params: M.GetCompanyProfileParams, options?: ExecutionOptions): Promise<M.GetCompanyProfileResponse>;
    /** Get a list of companies for a specific company type. Globally cached selection (1 hour). Requires public access key. Required key access: public. `GET /company/{typeId}/companies` */
    getCompaniesList(params: M.GetCompaniesListParams, options?: ExecutionOptions): Promise<M.GetCompaniesListResponse>;
    /** Get your company's applications. Requires limited access key. Required key access: limited. `GET /company/applications` */
    getMyCompanyApplications(params?: M.GetMyCompanyApplicationsParams, options?: ExecutionOptions): Promise<M.GetMyCompanyApplicationsResponse>;
    /** Get my company's employees. Requires public access key. When using Limited, Custom or Full access API keys, the response will be: * for director: CompanyEmployeeFull * for employee: CompanyEmployeeExtended * anyone else: CompanyEmployee. Required key access: public. `GET /company/employees` */
    getMyCompanyEmployees(params?: M.GetMyCompanyEmployeesParams, options?: ExecutionOptions): Promise<M.GetMyCompanyEmployeesResponse>;
    /** Get your company's income chart. Requires limited access key. Only available to the company director. Returns the income of the last month by default, or the full history of the company with the 'full' category. The totals cover the returned days. Required key access: limited. `GET /company/incomechart` */
    getMyCompanyIncomeChart(params?: M.GetMyCompanyIncomeChartParams, options?: ExecutionOptions): Promise<M.GetMyCompanyIncomeChartResponse>;
    /** Requires public access key. Required key access: public. `GET /company/lookup` */
    getCompanyLookup(params?: M.GetCompanyLookupParams, options?: ExecutionOptions): Promise<M.GetCompanyLookupResponse>;
    /** Get your company's news details. Requires limited access key. Required key access: limited. `GET /company/news` */
    getMyCompanyNews(params: M.GetMyCompanyNewsParams, options?: ExecutionOptions): Promise<M.GetMyCompanyNewsResponse>;
    /** Get my company's profile. Requires public access key. When using Limited, Custom or Full access API keys, the response will be of type CompanyProfileExtended, otherwise it will be CompanyProfile. Required key access: public. `GET /company/profile` */
    getMyCompanyProfile(params?: M.GetMyCompanyProfileParams, options?: ExecutionOptions): Promise<M.GetMyCompanyProfileResponse>;
    /** Search companies by name or other criteria. Requires public access key. This selection is standalone and cannot be used together with other selections. Required key access: public. `GET /company/search` */
    getCompaniesSearch(params?: M.GetCompaniesSearchParams, options?: ExecutionOptions): Promise<M.GetCompaniesSearchResponse>;
    /** Get daily companies snapshot CSV. Requires public access key. Returns a CSV daily snapshot of companies. This selection is standalone and cannot be used together with other selections. CSV columns: id, name, created_at, days_old, image, type, rating, director_id, employees_hired, employees_capacity, daily_income, daily_customers, weekly_income, weekly_customers, applications_allowed Required key access: public. `GET /company/snapshot` */
    getCompaniesSnapshot(params?: M.GetCompaniesSnapshotParams, options?: ExecutionOptions): Promise<M.GetCompaniesSnapshotResponse>;
    /** Get your company's stock. Requires limited access key. Required key access: limited. `GET /company/stock` */
    getMyCompanyStock(params?: M.GetMyCompanyStockParams, options?: ExecutionOptions): Promise<M.GetMyCompanyStockResponse>;
    /** Get current server time. Requires public access key. Required key access: public. `GET /company/timestamp` */
    getCompanyTimestamp(params?: M.GetCompanyTimestampParams, options?: ExecutionOptions): Promise<M.GetCompanyTimestampResponse>;
    /** Get any Faction selection. Key access level depends on the required selections. Choose one or more selections (comma separated). Required key access: public. `GET /faction` */
    getFactionGeneric(params?: M.GetFactionGenericParams, options?: ExecutionOptions): Promise<M.GetFactionGenericResponse>;
    /** Get a chain report. Requires public access key. Chain reports for ongoing chains are available only for your own faction. Required key access: public. `GET /faction/{chainId}/chainreport` */
    getChainReport(params: M.GetChainReportParams, options?: ExecutionOptions): Promise<M.GetChainReportResponse>;
    /** Get a specific organized crime. Requires minimal access key with faction API access permissions. Required key access: minimal. `GET /faction/{crimeId}/crime` */
    getMyFactionOrganizedCrime(params: M.GetMyFactionOrganizedCrimeParams, options?: ExecutionOptions): Promise<M.GetMyFactionOrganizedCrimeResponse>;
    /** Get the history of a specific organized crime. Requires limited access key with faction API access permissions. Only available for organized crimes of your current faction. Entries are ordered from newest to oldest, limited to the latest 500. The 'details' field depends on the 'action': * 'Joined', 'Left' & 'Kicked' return 'FactionOcHistoryRoleDetails'. * 'RoleChanged' returns 'FactionOcHistoryRoleChangeDetails'. * 'Spawned' returns 'FactionOcHistorySpawnDetails'. * 'ItemUsed' & 'ItemLost' return 'FactionOcHistoryItem'. * 'Jailed' & 'Hospitalized' return 'FactionOcHistoryPunishmentDetails'. * 'Injured' returns 'FactionOcHistoryInjuryDetails'. * 'Payout' returns 'FactionOcHistoryPayoutDetails'. * 'PayoutReceived' returns 'FactionOcHistoryPayoutReceivedDetails'. * 'Completed', 'Failed' & 'Expired' return null. Required key access: limited. `GET /faction/{crimeId}/ochistory` */
    getMyFactionOrganizedCrimeHistory(params: M.GetMyFactionOrganizedCrimeHistoryParams, options?: ExecutionOptions): Promise<M.GetMyFactionOrganizedCrimeHistoryResponse>;
    /** Get a faction's basic details. Requires public access key. The 'is_enlisted' value will be populated if you're requesting data for your faction and have faction permissions (with custom, limited or full access keys), otherwise it will be set as null. Required key access: public. `GET /faction/{id}/basic` */
    getFactionBasicInformation(params: M.GetFactionBasicInformationParams, options?: ExecutionOptions): Promise<M.GetFactionBasicInformationResponse>;
    /** Get a faction's current chain. Requires public access key. Required key access: public. `GET /faction/{id}/chain` */
    getFactionChain(params: M.GetFactionChainParams, options?: ExecutionOptions): Promise<M.GetFactionChainResponse>;
    /** Get a list of a faction's completed chains. Requires public access key. Required key access: public. `GET /faction/{id}/chains` */
    getFactionCompletedChains(params: M.GetFactionCompletedChainsParams, options?: ExecutionOptions): Promise<M.GetFactionCompletedChainsResponse>;
    /** Get a faction's hall of fame rankings. Requires public access key. Required key access: public. `GET /faction/{id}/hof` */
    getFactionHoF(params: M.GetFactionHoFParams, options?: ExecutionOptions): Promise<M.GetFactionHoFResponse>;
    /** Get a list of a faction's members. Requires public access key. The 'revive_setting' value will be populated (not Unknown) if you're requesting data for your own faction and have faction permissions (with custom, limited or full access keys), otherwise it will be set as 'Unknown'. Required key access: public. `GET /faction/{id}/members` */
    getFactionMembers(params: M.GetFactionMembersParams, options?: ExecutionOptions): Promise<M.GetFactionMembersResponse>;
    /** Get a faction's raids history. Requires public access key. Required key access: public. `GET /faction/{id}/raids` */
    getFactionRaidsHistory(params: M.GetFactionRaidsHistoryParams, options?: ExecutionOptions): Promise<M.GetFactionRaidsHistoryResponse>;
    /** Get a faction's ranked wars history. Requires public access key. Use offset to get older results which are always ordered descending. Required key access: public. `GET /faction/{id}/rankedwars` */
    getFactionRankedWarsHistory(params: M.GetFactionRankedWarsHistoryParams, options?: ExecutionOptions): Promise<M.GetFactionRankedWarsHistoryResponse>;
    /** Get a list of a faction's territories. Requires public access key. Required key access: public. `GET /faction/{id}/territory` */
    getFactionTerritory(params: M.GetFactionTerritoryParams, options?: ExecutionOptions): Promise<M.GetFactionTerritoryResponse>;
    /** Get a faction's territory wars history. Requires public access key. Required key access: public. `GET /faction/{id}/territorywars` */
    getFactionTerritoryWarsHistory(params: M.GetFactionTerritoryWarsHistoryParams, options?: ExecutionOptions): Promise<M.GetFactionTerritoryWarsHistoryResponse>;
    /** Get a faction's wars & pacts details. Requires public access key. Required key access: public. `GET /faction/{id}/wars` */
    getFactionWars(params: M.GetFactionWarsParams, options?: ExecutionOptions): Promise<M.GetFactionWarsResponse>;
    /** Get raid war details. Requires public access key. Required key access: public. `GET /faction/{raidWarId}/raidreport` */
    getRaidReport(params: M.GetRaidReportParams, options?: ExecutionOptions): Promise<M.GetRaidReportResponse>;
    /** Get ranked war details. Requires public access key. Required key access: public. `GET /faction/{rankedWarId}/rankedwarreport` */
    getRankedWarReport(params: M.GetRankedWarReportParams, options?: ExecutionOptions): Promise<M.GetRankedWarReportResponse>;
    /** Get territory war details. Requires public access key. Required key access: public. `GET /faction/{territoryWarId}/territorywarreport` */
    getTerritoryWarReport(params: M.GetTerritoryWarReportParams, options?: ExecutionOptions): Promise<M.GetTerritoryWarReportResponse>;
    /** Get your faction's applications. Requires minimal access key with faction API access permissions. Required key access: minimal. `GET /faction/applications` */
    getMyFactionApplications(params?: M.GetMyFactionApplicationsParams, options?: ExecutionOptions): Promise<M.GetMyFactionApplicationsResponse>;
    /** Get your faction's detailed attacks. Requires limited access key with faction API access permissions. Required key access: limited. `GET /faction/attacks` */
    getMyFactionAttacks(params?: M.GetMyFactionAttacksParams, options?: ExecutionOptions): Promise<M.GetMyFactionAttacksResponse>;
    /** Get your faction's simplified attacks. Requires limited access key with faction API access permissions. Required key access: limited. `GET /faction/attacksfull` */
    getMyFactionAttacksSimplified(params?: M.GetMyFactionAttacksSimplifiedParams, options?: ExecutionOptions): Promise<M.GetMyFactionAttacksSimplifiedResponse>;
    /** Get your faction's & member's balance details. Requires limited access key with faction API access permissions. Required key access: limited. `GET /faction/balance` */
    getMyFactionBalance(params?: M.GetMyFactionBalanceParams, options?: ExecutionOptions): Promise<M.GetMyFactionBalanceResponse>;
    /** Get your faction's basic details. Requires public access key. The 'is_enlisted' value will be populated if you have API faction permissions (with custom, limited or full access keys), otherwise it will be set as null. Required key access: public. `GET /faction/basic` */
    getMyFactionBasicInformation(params?: M.GetMyFactionBasicInformationParams, options?: ExecutionOptions): Promise<M.GetMyFactionBasicInformationResponse>;
    /** Get your faction's current chain. Requires public access key. Required key access: public. `GET /faction/chain` */
    getMyFactionChain(params?: M.GetMyFactionChainParams, options?: ExecutionOptions): Promise<M.GetMyFactionChainResponse>;
    /** Get your faction's latest chain report. Requires public access key. This includes currently ongoing chains. Required key access: public. `GET /faction/chainreport` */
    getMyFactionLatestChainReport(params?: M.GetMyFactionLatestChainReportParams, options?: ExecutionOptions): Promise<M.GetMyFactionLatestChainReportResponse>;
    /** Get a list of your faction's completed chains. Requires public access key. Required key access: public. `GET /faction/chains` */
    getMyFactionCompletedChains(params?: M.GetMyFactionCompletedChainsParams, options?: ExecutionOptions): Promise<M.GetMyFactionCompletedChainsResponse>;
    /** Get your faction's challenge contributors. Requires limiteed access key with faction API access permissions. Required key access: limited. `GET /faction/contributors` */
    getMyFactionContributors(params: M.GetMyFactionContributorsParams, options?: ExecutionOptions): Promise<M.GetMyFactionContributorsResponse>;
    /** Get your faction members crime experience. Requires minimal access key. Members are ordered descending, from highest crime experience to lowest. Required key access: minimal. `GET /faction/crimeexp` */
    getMyFactionCrimeExp(params?: M.GetMyFactionCrimeExpParams, options?: ExecutionOptions): Promise<M.GetMyFactionCrimeExpResponse>;
    /** Get your faction's organized crimes. Requires minimal access key with faction API access permissions. It's possible to get older entries either by timestamp range (from, to) or with offset. Crimes are ordered depending on the category chosen: * For categories 'all' & 'available', the ordering field is 'created_at'. * For categories 'successful', 'failed' & 'completed', the ordering field is 'executed_at'. * For categories 'recruiting' & 'expired', the ordering field is 'expired_at'. * For category 'planning', the ordering field is 'ready_at'. Required key access: minimal. `GET /faction/crimes` */
    getMyFactionOrganizedCrimes(params?: M.GetMyFactionOrganizedCrimesParams, options?: ExecutionOptions): Promise<M.GetMyFactionOrganizedCrimesResponse>;
    /** Get all dirty bombs. Requires public access key. Required key access: public. `GET /faction/dirtybombs` */
    getWarfareDirtyBombs(params?: M.GetWarfareDirtyBombsParams, options?: ExecutionOptions): Promise<M.GetWarfareDirtyBombsResponse>;
    /** Get your faction's news ticker headlines. Requires minimal access key with faction API access permissions. Returns the headlines currently shown in your faction's news ticker. 'importance' is 'urgent' for headlines marked as urgent. Required key access: minimal. `GET /faction/headlines` */
    getMyFactionHeadlines(params?: M.GetMyFactionHeadlinesParams, options?: ExecutionOptions): Promise<M.GetMyFactionHeadlinesResponse>;
    /** Get your faction's hall of fame rankings. Requires public access key. Required key access: public. `GET /faction/hof` */
    getMyFactionHoF(params?: M.GetMyFactionHoFParams, options?: ExecutionOptions): Promise<M.GetMyFactionHoFResponse>;
    /** Get your faction's inventory items. Cached selection (5 minutes, all items cached at once). Requires limited access key. Required key access: limited. `GET /faction/inventory` */
    getMyFactionInventory(params: M.GetMyFactionInventoryParams, options?: ExecutionOptions): Promise<M.GetMyFactionInventoryResponse>;
    /** Requires public access key. Required key access: public. `GET /faction/lookup` */
    getFactionLookup(params?: M.GetFactionLookupParams, options?: ExecutionOptions): Promise<M.GetFactionLookupResponse>;
    /** Get a list of your faction's members. Requires public access key. The 'revive_setting' value will be populated (not Unknown) if you have faction permissions (with custom, limited or full access keys), otherwise it will be set as 'Unknown'. Required key access: public. `GET /faction/members` */
    getMyFactionMembers(params?: M.GetMyFactionMembersParams, options?: ExecutionOptions): Promise<M.GetMyFactionMembersResponse>;
    /** Get your faction's news details. Requires minimal access key with faction API access permissions. It is possible to pass up to 10 categories at the time (comma separated). Categories 'attack', 'depositFunds' and 'giveFunds' are only available with 'Custom', 'Limited' or 'Full' access keys. Pagination: `from` and `to` work at one-second resolution, so to page without gaps or repeats use the `nanostamp` cursor (returned as `_metadata.nanostamp`, sent without `to`); the `prev` link does this automatically when sorting descending. Required key access: minimal. `GET /faction/news` */
    getMyFactionNews(params: M.GetMyFactionNewsParams, options?: ExecutionOptions): Promise<M.GetMyFactionNewsResponse>;
    /** Get your faction's positions details. Requires minimal access key with faction API access permissions. Required key access: minimal. `GET /faction/positions` */
    getMyFactionPositions(params?: M.GetMyFactionPositionsParams, options?: ExecutionOptions): Promise<M.GetMyFactionPositionsResponse>;
    /** Get a list of current rackets. Requires public access key. Required key access: public. `GET /faction/rackets` */
    getFactionRackets(params?: M.GetFactionRacketsParams, options?: ExecutionOptions): Promise<M.GetFactionRacketsResponse>;
    /** Get raids history for your faction. Requires public access key. Required key access: public. `GET /faction/raids` */
    getMyFactionRaidsHistory(params?: M.GetMyFactionRaidsHistoryParams, options?: ExecutionOptions): Promise<M.GetMyFactionRaidsHistoryResponse>;
    /** Get ranked wars history for your faction. Requires public access key. Use offset to get older results which are always ordered descending. Required key access: public. `GET /faction/rankedwars` */
    getMyFactionRankedWarsHistory(params?: M.GetMyFactionRankedWarsHistoryParams, options?: ExecutionOptions): Promise<M.GetMyFactionRankedWarsHistoryResponse>;
    /** Get faction reports. Requires limited access key. The limit is set to 25 when requesting any category other than 'stats'. When requesting the 'stats' category, limit can be increased up to 100. Required key access: limited. `GET /faction/reports` */
    getMyFactionReports(params?: M.GetMyFactionReportsParams, options?: ExecutionOptions): Promise<M.GetMyFactionReportsResponse>;
    /** Get your faction's detailed revives. Requires minimal access key with faction API access permissions. Required key access: minimal. `GET /faction/revives` */
    getMyFactionRevives(params?: M.GetMyFactionRevivesParams, options?: ExecutionOptions): Promise<M.GetMyFactionRevivesResponse>;
    /** Get your faction's simplified revives. Requires minimal access key with faction API access permissions. Required key access: minimal. `GET /faction/revivesFull` */
    getMyFactionRevivesSimplified(params?: M.GetMyFactionRevivesSimplifiedParams, options?: ExecutionOptions): Promise<M.GetMyFactionRevivesSimplifiedResponse>;
    /** Search factions by name or other criteria. Requires public access key. This selection is standalone and cannot be used together with other selections. Required key access: public. `GET /faction/search` */
    getFactionSearch(params?: M.GetFactionSearchParams, options?: ExecutionOptions): Promise<M.GetFactionSearchResponse>;
    /** Get daily factions snapshot CSV. Requires public access key. Returns a CSV daily snapshot of factions. This selection is standalone and cannot be used together with other selections. CSV columns: id, name, tag, tag_image, banner_image, leader_id, co_leader_id, respect, days_old, rank, members, members_max, member_list, recruiting, destroyed_timestamp Required key access: public. `GET /faction/snapshot` */
    getFactionsSnapshot(params?: M.GetFactionsSnapshotParams, options?: ExecutionOptions): Promise<M.GetFactionsSnapshotResponse>;
    /** Get your faction's challenges stats. Requires minimal access key with faction API access permissions. Required key access: minimal. `GET /faction/stats` */
    getMyFactionStats(params?: M.GetMyFactionStatsParams, options?: ExecutionOptions): Promise<M.GetMyFactionStatsResponse>;
    /** Get a list of your faction's territories. Requires public access key. Required key access: public. `GET /faction/territory` */
    getMyFactionTerritory(params?: M.GetMyFactionTerritoryParams, options?: ExecutionOptions): Promise<M.GetMyFactionTerritoryResponse>;
    /** Get a list territory ownership. Requires public access key. Required key access: public. `GET /faction/territoryownership` */
    getTerritoryOwnership(params?: M.GetTerritoryOwnershipParams, options?: ExecutionOptions): Promise<M.GetTerritoryOwnershipResponse>;
    /** Get territory wars history for your faction. Requires public access key. Required key access: public. `GET /faction/territorywars` */
    getMyFactionTerritoryWarsHistory(params?: M.GetMyFactionTerritoryWarsHistoryParams, options?: ExecutionOptions): Promise<M.GetMyFactionTerritoryWarsHistoryResponse>;
    /** Get current server time. Requires public access key. Required key access: public. `GET /faction/timestamp` */
    getFactionTimestamp(params?: M.GetFactionTimestampParams, options?: ExecutionOptions): Promise<M.GetFactionTimestampResponse>;
    /** Get your faction's upgrades. Requires minimal access key with faction API access permissions. Required key access: minimal. `GET /faction/upgrades` */
    getMyFactionUpgrades(params?: M.GetMyFactionUpgradesParams, options?: ExecutionOptions): Promise<M.GetMyFactionUpgradesResponse>;
    /** Get faction warfare. This selection is replaced by other warfare selections and 'faction' -> 'dirtybombs'. This will be removed on 1st January 2027. Requires public access key. The response depends on the selected category. Required key access: public. `GET /faction/warfare` */
    getWarfare(params: M.GetWarfareParams, options?: ExecutionOptions): Promise<M.GetWarfareResponse>;
    /** Get all chains. Requires public access key. By default, active chains are returned. Required key access: public. `GET /faction/warfarechains` */
    getWarfareChains(params: M.GetWarfareChainsParams, options?: ExecutionOptions): Promise<M.GetWarfareChainsResponse>;
    /** Get all raids. Requires public access key. Required key access: public. `GET /faction/warfareraids` */
    getWarfareRaids(params?: M.GetWarfareRaidsParams, options?: ExecutionOptions): Promise<M.GetWarfareRaidsResponse>;
    /** Get all ranked wars. Requires public access key. Required key access: public. `GET /faction/warfareranked` */
    getWarfareRankedWars(params?: M.GetWarfareRankedWarsParams, options?: ExecutionOptions): Promise<M.GetWarfareRankedWarsResponse>;
    /** Get all territory wars. Requires public access key. Required key access: public. `GET /faction/warfareterritory` */
    getWarfareTerritoryWars(params?: M.GetWarfareTerritoryWarsParams, options?: ExecutionOptions): Promise<M.GetWarfareTerritoryWarsResponse>;
    /** Get your faction's wars & pacts details. Requires public access key. Required key access: public. `GET /faction/wars` */
    getMyFactionWars(params?: M.GetMyFactionWarsParams, options?: ExecutionOptions): Promise<M.GetMyFactionWarsResponse>;
    /** Get any Forum selection. Requires public access key. Choose one or more selections (comma separated). Required key access: public. `GET /forum` */
    getForumGeneric(params?: M.GetForumGenericParams, options?: ExecutionOptions): Promise<M.GetForumGenericResponse>;
    /** Get threads for specific public forum category or categories. Requires public access key. Required key access: public. `GET /forum/{categoryIds}/threads` */
    getForumThreads(params: M.GetForumThreadsParams, options?: ExecutionOptions): Promise<M.GetForumThreadsResponse>;
    /** Get specific forum thread posts. Requires public access key. Returns 20 posts per page for a specific thread. By default, it uses 'offset', but it's possible to filter posts with 'from' & 'to' parameters. Required key access: public. `GET /forum/{threadId}/posts` */
    getForumThreadPosts(params: M.GetForumThreadPostsParams, options?: ExecutionOptions): Promise<M.GetForumThreadPostsResponse>;
    /** Get specific thread details. Requires public access key. Contains details of a thread including topic content and poll (if any). Required key access: public. `GET /forum/{threadId}/thread` */
    getForumThread(params: M.GetForumThreadParams, options?: ExecutionOptions): Promise<M.GetForumThreadResponse>;
    /** Get publicly available forum categories. Requires public access key. Required key access: public. `GET /forum/categories` */
    getForumCategories(params?: M.GetForumCategoriesParams, options?: ExecutionOptions): Promise<M.GetForumCategoriesResponse>;
    /** Get all available forum selections. Requires public access key. Required key access: public. `GET /forum/lookup` */
    getForumLookup(params?: M.GetForumLookupParams, options?: ExecutionOptions): Promise<M.GetForumLookupResponse>;
    /** Search forum posts. Requires public access key. Searches the publicly available forum categories the same way the forum search does and returns 20 posts per page, newest first. Use the 'prev' and 'next' links in '_metadata' to move between pages; 'total' is counted on the first page and carried over by these links. This selection is standalone and cannot be used together with other selections. Limited to 20 searches per minute per player; error 5 is returned once the limit is reached. The 'name' parameter is the search text. It supports the forum search syntax: '+word' (required), '-word' (excluded) and quoted phrases. The 'target' parameter limits the search to posts of one player ID. The 'cat' parameter limits the search to one forum category ID. Examples: * `name=test` - posts containing 'test'. * `name=test&target=1` - posts by player 1 containing 'test'. * `name=test&target=1&filters=titles` - threads by player 1 with 'test' in the title. * `name=+test -bug` - posts containing 'test' but not 'bug'. * `name="test server"` - posts containing the exact phrase 'test server'. Required key access: public. `GET /forum/search` */
    searchForumPosts(params?: M.SearchForumPostsParams, options?: ExecutionOptions): Promise<M.SearchForumPostsResponse>;
    /** Get threads across all forum categories. Requires public access key. Required key access: public. `GET /forum/threads` */
    getForumAllThreads(params?: M.GetForumAllThreadsParams, options?: ExecutionOptions): Promise<M.GetForumAllThreadsResponse>;
    /** Get current server time. Requires public access key. Required key access: public. `GET /forum/timestamp` */
    getForumTimestamp(params?: M.GetForumTimestampParams, options?: ExecutionOptions): Promise<M.GetForumTimestampResponse>;
    /** Get any Key selection. Required key access: public. `GET /key` */
    getKeyGeneric(params?: M.GetKeyGenericParams, options?: ExecutionOptions): Promise<M.GetKeyGenericResponse>;
    /** Get current key info. Available for any key. 'sensitive_data' is true when the key returns the same data as a Limited Access key (e.g. battle stats, revive setting, property and company finances): Limited Access, Full Access and custom keys created with 'Include sensitive data' enabled. Custom keys created before this option existed keep the permissions they had, report false and have 'legacy_permissions' set to true. Required key access: public. `GET /key/info` */
    getKeyInfo(params?: M.GetKeyInfoParams, options?: ExecutionOptions): Promise<M.GetKeyInfoResponse>;
    /** Get current key log history. Available for any key. * This selection contains up to last 250 request logs. Required key access: public. `GET /key/log` */
    getKeyLog(params?: M.GetKeyLogParams, options?: ExecutionOptions): Promise<M.GetKeyLogResponse>;
    /** Get any Market selection. Requires public access key. Choose one or more selections (comma separated). Required key access: public. `GET /market` */
    getMarketGeneric(params?: M.GetMarketGenericParams, options?: ExecutionOptions): Promise<M.GetMarketGenericResponse>;
    /** Get specific item auction house listings. Globally cached selection (15 minutes, ongoing listings only). Requires public access key. Ongoing listings are cached and delayed; auctionhouse_timestamp and auctionhouse_delay are returned only for the ongoing category. Listings are sorted by their end time: complete listings descending by default, ongoing listings ascending by default. Required key access: public. `GET /market/{id}/auctionhouse` */
    getMarketAuctionHouseItem(params: M.GetMarketAuctionHouseItemParams, options?: ExecutionOptions): Promise<M.GetMarketAuctionHouseItemResponse>;
    /** Get specific item auction house listings. Globally cached selection (15 minutes, ongoing listings only). Requires public access key. Ongoing listings are returned from the cached and delayed ongoing listings. Required key access: public. `GET /market/{id}/auctionhouselisting` */
    getMarketAuctionHouseListing(params: M.GetMarketAuctionHouseListingParams, options?: ExecutionOptions): Promise<M.GetMarketAuctionHouseListingResponse>;
    /** Get item specialized bazaar directory. Requires public access key. Required key access: public. `GET /market/{id}/bazaar` */
    getMarketBazaarItem(params: M.GetMarketBazaarItemParams, options?: ExecutionOptions): Promise<M.GetMarketBazaarItemResponse>;
    /** Get item price and circulation history. Requires public access key. Returns the daily average sale price and circulation of an item, one entry per day, as used for the item value and circulation graphs. Required key access: public. `GET /market/{id}/itemhistory` */
    getMarketItemHistory(params: M.GetMarketItemHistoryParams, options?: ExecutionOptions): Promise<M.GetMarketItemHistoryResponse>;
    /** Get item market listings. Globally cached selection (1 hour). Requires public access key. Required key access: public. `GET /market/{id}/itemmarket` */
    getMarketItemMarketItem(params: M.GetMarketItemMarketItemParams, options?: ExecutionOptions): Promise<M.GetMarketItemMarketItemResponse>;
    /** Get properties market listings. Globally cached selection (1 hour). Requires public access key. Required key access: public. `GET /market/{propertyTypeId}/properties` */
    getMarketProperties(params: M.GetMarketPropertiesParams, options?: ExecutionOptions): Promise<M.GetMarketPropertiesResponse>;
    /** Get properties rental listings. Globally cached selection (1 hour). Requires public access key. Required key access: public. `GET /market/{propertyTypeId}/rentals` */
    getMarketPropertiesRental(params: M.GetMarketPropertiesRentalParams, options?: ExecutionOptions): Promise<M.GetMarketPropertiesRentalResponse>;
    /** Get auction house listings. Globally cached selection (15 minutes, ongoing listings only). Requires public access key. Ongoing listings are cached and delayed; auctionhouse_timestamp and auctionhouse_delay are returned only for the ongoing category. Listings are sorted by their end time: complete listings descending by default, ongoing listings ascending by default. Required key access: public. `GET /market/auctionhouse` */
    getMarketAuctionHouse(params?: M.GetMarketAuctionHouseParams, options?: ExecutionOptions): Promise<M.GetMarketAuctionHouseResponse>;
    /** Get bazaar directory. Requires public access key. The default response is of type 'BazaarWeekly', but if a category is chosen, the response will be of type 'BazaarSpecialized'. Required key access: public. `GET /market/bazaar` */
    getMarketBazaar(params?: M.GetMarketBazaarParams, options?: ExecutionOptions): Promise<M.GetMarketBazaarResponse>;
    /** Get all available market selections. Requires public access key. Required key access: public. `GET /market/lookup` */
    getMarketLookup(params?: M.GetMarketLookupParams, options?: ExecutionOptions): Promise<M.GetMarketLookupResponse>;
    /** Get points price and circulation history. Requires public access key. Returns the daily average points market price and the total points in circulation, one entry per day, as used for the points price graph. Required key access: public. `GET /market/pointshistory` */
    getMarketPointsHistory(params?: M.GetMarketPointsHistoryParams, options?: ExecutionOptions): Promise<M.GetMarketPointsHistoryResponse>;
    /** Get points market listings. Requires public access key. Required key access: public. `GET /market/pointsmarket` */
    getMarketPoints(params?: M.GetMarketPointsParams, options?: ExecutionOptions): Promise<M.GetMarketPointsResponse>;
    /** Get current server time. Requires public access key. Required key access: public. `GET /market/timestamp` */
    getMarketTimestamp(params?: M.GetMarketTimestampParams, options?: ExecutionOptions): Promise<M.GetMarketTimestampResponse>;
    /** Get any property selection. Requires public access key. Choose one or more selections (comma separated). Required key access: public. `GET /property` */
    getPropertyGeneric(params: M.GetPropertyGenericParams, options?: ExecutionOptions): Promise<M.GetPropertyGenericResponse>;
    /** Get a specific property. Requires public access key. Required key access: public. `GET /property/{id}/property` */
    getProperty(params: M.GetPropertyParams, options?: ExecutionOptions): Promise<M.GetPropertyResponse>;
    /** Get all available property selections. Requires public access key. Required key access: public. `GET /property/lookup` */
    getPropertyLookup(params?: M.GetPropertyLookupParams, options?: ExecutionOptions): Promise<M.GetPropertyLookupResponse>;
    /** Get current server time. Requires public access key. Required key access: public. `GET /property/timestamp` */
    getPropertyTimestamp(params?: M.GetPropertyTimestampParams, options?: ExecutionOptions): Promise<M.GetPropertyTimestampResponse>;
    /** Get any Racing selection. Requires public access key. Choose one or more selections (comma separated). Required key access: public. `GET /racing` */
    getRacingGeneric(params?: M.GetRacingGenericParams, options?: ExecutionOptions): Promise<M.GetRacingGenericResponse>;
    /** Get specific race details. Requires public access key. Returns the details of a race. Required key access: public. `GET /racing/{raceId}/race` */
    getRacingRaceDetails(params: M.GetRacingRaceDetailsParams, options?: ExecutionOptions): Promise<M.GetRacingRaceDetailsResponse>;
    /** Get track records. Requires public access key. Returns a list of 5 best lap records for the chosen track and car class. Required key access: public. `GET /racing/{trackId}/records` */
    getRacingTrackRecords(params: M.GetRacingTrackRecordsParams, options?: ExecutionOptions): Promise<M.GetRacingTrackRecordsResponse>;
    /** Get cars and their racing stats. Requires public access key. Returns the stat details about racing cars. Required key access: public. `GET /racing/cars` */
    getRacingCars(params?: M.GetRacingCarsParams, options?: ExecutionOptions): Promise<M.GetRacingCarsResponse>;
    /** Get all possible car upgrades. Requires public access key. Returns the details about all possible car upgrades. Required key access: public. `GET /racing/carupgrades` */
    getRacingCarUpgrades(params?: M.GetRacingCarUpgradesParams, options?: ExecutionOptions): Promise<M.GetRacingCarUpgradesResponse>;
    /** Get all available racing selections. Requires public access key. Required key access: public. `GET /racing/lookup` */
    getRacingLookup(params?: M.GetRacingLookupParams, options?: ExecutionOptions): Promise<M.GetRacingLookupResponse>;
    /** Get races. Requires public access key. Returns a list of races, ordered by race start timestamp. Official races are only listed once they have started. The 'available' category returns only custom races which have not started yet and can still be joined; 'from' and 'to' are ignored for this category. Required key access: public. `GET /racing/races` */
    getRacingRaces(params?: M.GetRacingRacesParams, options?: ExecutionOptions): Promise<M.GetRacingRacesResponse>;
    /** Get current server time. Requires public access key. Required key access: public. `GET /racing/timestamp` */
    getRacingTimestamp(params?: M.GetRacingTimestampParams, options?: ExecutionOptions): Promise<M.GetRacingTimestampResponse>;
    /** Get race tracks and descriptions. Requires public access key. Returns the details about racing tracks. Required key access: public. `GET /racing/tracks` */
    getRacingTracks(params?: M.GetRacingTracksParams, options?: ExecutionOptions): Promise<M.GetRacingTracksResponse>;
    /** Get any Torn selection. Requires public access key. Choose one or more selections (comma separated). Required key access: public. `GET /torn` */
    getTornGeneric(params?: M.GetTornGenericParams, options?: ExecutionOptions): Promise<M.GetTornGenericResponse>;
    /** Get Subcrimes information. Requires public access key. Return the details about possible actions for a specific crime. Required key access: public. `GET /torn/{crimeId}/subcrimes` */
    getTornSubcrimes(params: M.GetTornSubcrimesParams, options?: ExecutionOptions): Promise<M.GetTornSubcrimesResponse>;
    /** Get players in a specific elimination team. Requires public key. Required key access: public. `GET /torn/{id}/eliminationteam` */
    getTornEliminationTeam(params: M.GetTornEliminationTeamParams, options?: ExecutionOptions): Promise<M.GetTornEliminationTeamResponse>;
    /** Get specific honors. Requires public access key. Required key access: public. `GET /torn/{ids}/honors` */
    getTornHonorsSpecific(params: M.GetTornHonorsSpecificParams, options?: ExecutionOptions): Promise<M.GetTornHonorsSpecificResponse>;
    /** Get information about specific weapon and armor bonuses. Requires public key. For weapon bonuses, 'items' lists the weapons a bonus can appear on: the weapons that can be generated with it as a random bonus, and the weapons that always have it. For armor bonuses, 'items' lists the armor pieces that have the bonus. Required key access: public. `GET /torn/{ids}/itembonuses` */
    getTornItemBonusesSpecific(params: M.GetTornItemBonusesSpecificParams, options?: ExecutionOptions): Promise<M.GetTornItemBonusesSpecificResponse>;
    /** Get details for specific item(s). Requires public key. Required key access: public. `GET /torn/{ids}/itemdetails` */
    getTornItemDetails(params: M.GetTornItemDetailsParams, options?: ExecutionOptions): Promise<M.GetTornItemDetailsResponse>;
    /** Get information about items. Requires public key. Details are always populated when available. Required key access: public. `GET /torn/{ids}/items` */
    getTornItemsSpecific(params: M.GetTornItemsSpecificParams, options?: ExecutionOptions): Promise<M.GetTornItemsSpecificResponse>;
    /** Get specific item(s) stats. Requires public key. Required key access: public. `GET /torn/{ids}/itemstats` */
    getTornItemStats(params: M.GetTornItemStatsParams, options?: ExecutionOptions): Promise<M.GetTornItemStatsResponse>;
    /** Get specific medals. Requires public access key. Required key access: public. `GET /torn/{ids}/medals` */
    getTornMedalsSpecific(params: M.GetTornMedalsSpecificParams, options?: ExecutionOptions): Promise<M.GetTornMedalsSpecificResponse>;
    /** Get available log ids for a specific log category. Requires public key. Required key access: public. `GET /torn/{logCategoryId}/logtypes` */
    getTornLogTypesSpecific(params: M.GetTornLogTypesSpecificParams, options?: ExecutionOptions): Promise<M.GetTornLogTypesSpecificResponse>;
    /** Get stock information for a specific shop. Requires public access key. Required key access: public. `GET /torn/{shopId}/cityshops` */
    getTornCityShopSpecific(params: M.GetTornCityShopSpecificParams, options?: ExecutionOptions): Promise<M.GetTornCityShopSpecificResponse>;
    /** Get specific stock with chart history. Requires public access key. The 'cat' parameter selects the period of 'chart.history', which is the last hour by default. Required key access: public. `GET /torn/{stockId}/stocks` */
    getSpecificTornStock(params: M.GetSpecificTornStockParams, options?: ExecutionOptions): Promise<M.GetSpecificTornStockResponse>;
    /** Get specific company details. Requires public access key. Required key access: public. `GET /torn/{typeId}/companies` */
    getTornCompaniesSpecific(params: M.GetTornCompaniesSpecificParams, options?: ExecutionOptions): Promise<M.GetTornCompaniesSpecificResponse>;
    /** Get attack log details. Requires public key. Required key access: public. `GET /torn/attacklog` */
    getTornAttackLog(params: M.GetTornAttackLogParams, options?: ExecutionOptions): Promise<M.GetTornAttackLogResponse>;
    /** Get current bank rates. Requires public access key. Required key access: public. `GET /torn/bank` */
    getTornBank(params?: M.GetTornBankParams, options?: ExecutionOptions): Promise<M.GetTornBankResponse>;
    /** Get bounties. Globally cached selection (5 minutes). Requires public key. Required key access: public. `GET /torn/bounties` */
    getTornBounties(params?: M.GetTornBountiesParams, options?: ExecutionOptions): Promise<M.GetTornBountiesResponse>;
    /** Get calendar information. Requires public access key. Get the details about competitions & events in the running year. Required key access: public. `GET /torn/calendar` */
    getTornCalendar(params?: M.GetTornCalendarParams, options?: ExecutionOptions): Promise<M.GetTornCalendarResponse>;
    /** Get casino playing cards. Requires public access key. Required key access: public. `GET /torn/cards` */
    getTornCards(params?: M.GetTornCardsParams, options?: ExecutionOptions): Promise<M.GetTornCardsResponse>;
    /** Get city shops stock information. Requires public access key. Required key access: public. `GET /torn/cityshops` */
    getTornCityShops(params?: M.GetTornCityShopsParams, options?: ExecutionOptions): Promise<M.GetTornCityShopsResponse>;
    /** Get all companies details. Requires public access key. Required key access: public. `GET /torn/companies` */
    getTornCompanies(params?: M.GetTornCompaniesParams, options?: ExecutionOptions): Promise<M.GetTornCompaniesResponse>;
    /** Get crimes information. Requires public access key. Return the details about released crimes. Required key access: public. `GET /torn/crimes` */
    getTornCrimes(params?: M.GetTornCrimesParams, options?: ExecutionOptions): Promise<M.GetTornCrimesResponse>;
    /** Get education information. Requires public access key. Required key access: public. `GET /torn/education` */
    getTornEducation(params?: M.GetTornEducationParams, options?: ExecutionOptions): Promise<M.GetTornEducationResponse>;
    /** Get current standings for all elimination teams. Requires public key. Required key access: public. `GET /torn/elimination` */
    getTornElimination(params?: M.GetTornEliminationParams, options?: ExecutionOptions): Promise<M.GetTornEliminationResponse>;
    /** Get faction hall of fame positions for a specific category. Requires public access key. Required key access: public. `GET /torn/factionhof` */
    getTornFactionHoF(params: M.GetTornFactionHoFParams, options?: ExecutionOptions): Promise<M.GetTornFactionHoFResponse>;
    /** Get full faction tree. Requires public access key. Required key access: public. `GET /torn/factiontree` */
    getTornFactionTree(params?: M.GetTornFactionTreeParams, options?: ExecutionOptions): Promise<M.GetTornFactionTreeResponse>;
    /** Get all gyms. Requires public access key. Required key access: public. `GET /torn/gyms` */
    getTornGyms(params?: M.GetTornGymsParams, options?: ExecutionOptions): Promise<M.GetTornGymsResponse>;
    /** Get Halloween basket upgrades. Requires public access key. Returns the list of available Halloween basket upgrades with their benefits, treats cost and unlock requirement. Required key access: public. `GET /torn/halloween` */
    getTornHalloween(params?: M.GetTornHalloweenParams, options?: ExecutionOptions): Promise<M.GetTornHalloweenResponse>;
    /** Get news ticker headlines. Requires public access key. Returns the headlines currently shown in the news ticker. 'importance' is 'urgent' for headlines marked as announcements. Required key access: public. `GET /torn/headlines` */
    getTornHeadlines(params?: M.GetTornHeadlinesParams, options?: ExecutionOptions): Promise<M.GetTornHeadlinesResponse>;
    /** Get player hall of fame positions for a specific category. Requires public key. Required key access: public. `GET /torn/hof` */
    getTornHoF(params: M.GetTornHoFParams, options?: ExecutionOptions): Promise<M.GetTornHoFResponse>;
    /** Get all honors. Requires public access key. Required key access: public. `GET /torn/honors` */
    getTornHonors(params?: M.GetTornHonorsParams, options?: ExecutionOptions): Promise<M.GetTornHonorsResponse>;
    /** Get information about ammo. Requires public key. Required key access: public. `GET /torn/itemammo` */
    getTornItemAmmo(params?: M.GetTornItemAmmoParams, options?: ExecutionOptions): Promise<M.GetTornItemAmmoResponse>;
    /** Get information about weapon and armor bonuses. Requires public key. For weapon bonuses, 'items' lists the weapons a bonus can appear on: the weapons that can be generated with it as a random bonus, and the weapons that always have it. For armor bonuses, 'items' lists the armor pieces that have the bonus. Required key access: public. `GET /torn/itembonuses` */
    getTornItemBonuses(params?: M.GetTornItemBonusesParams, options?: ExecutionOptions): Promise<M.GetTornItemBonusesResponse>;
    /** Get information about weapon upgrades. Requires public key. Required key access: public. `GET /torn/itemmods` */
    getTornItemMods(params?: M.GetTornItemModsParams, options?: ExecutionOptions): Promise<M.GetTornItemModsResponse>;
    /** Get information about items. Requires public key. Default category is 'All'. Details are not populated when requesting the category 'All'. Required key access: public. `GET /torn/items` */
    getTornItems(params?: M.GetTornItemsParams, options?: ExecutionOptions): Promise<M.GetTornItemsResponse>;
    /** Get available log categories. Requires public key. Required key access: public. `GET /torn/logcategories` */
    getTornLogCategories(params?: M.GetTornLogCategoriesParams, options?: ExecutionOptions): Promise<M.GetTornLogCategoriesResponse>;
    /** Get all available log ids. Requires public key. Required key access: public. `GET /torn/logtypes` */
    getTornLogTypes(params?: M.GetTornLogTypesParams, options?: ExecutionOptions): Promise<M.GetTornLogTypesResponse>;
    /** Get all available torn selections. Requires public key. Required key access: public. `GET /torn/lookup` */
    getTornLookup(params?: M.GetTornLookupParams, options?: ExecutionOptions): Promise<M.GetTornLookupResponse>;
    /** Get all medals. Requires public access key. Required key access: public. `GET /torn/medals` */
    getTornMedals(params?: M.GetTornMedalsParams, options?: ExecutionOptions): Promise<M.GetTornMedalsResponse>;
    /** Get all merits. Requires public access key. Required key access: public. `GET /torn/merits` */
    getTornMerits(params?: M.GetTornMeritsParams, options?: ExecutionOptions): Promise<M.GetTornMeritsResponse>;
    /** Get all museum sets. Requires public access key. Required key access: public. `GET /torn/museum` */
    getTornMuseum(params?: M.GetTornMuseumParams, options?: ExecutionOptions): Promise<M.GetTornMuseumResponse>;
    /** Get organized crimes information. Requires public access key. Return the details about released faction organized crimes. Required key access: public. `GET /torn/organizedcrimes` */
    getTornOrganizedCrimes(params?: M.GetTornOrganizedCrimesParams, options?: ExecutionOptions): Promise<M.GetTornOrganizedCrimesResponse>;
    /** Get active poker tables. Requires public access key. Required key access: public. `GET /torn/pokertables` */
    getTornPokerTables(params?: M.GetTornPokerTablesParams, options?: ExecutionOptions): Promise<M.GetTornPokerTablesResponse>;
    /** Get properties details. Requires public access key. Required key access: public. `GET /torn/properties` */
    getTornProperties(params?: M.GetTornPropertiesParams, options?: ExecutionOptions): Promise<M.GetTornPropertiesResponse>;
    /** Get all ranked war modes and rules. Requires public access key. Lists every mode and special rule a ranked war can have. The names match the 'mode' and 'rules' values of the 'template' object returned by the faction ranked war selections. Required key access: public. `GET /torn/rankedwartemplates` */
    getTornRankedWarTemplates(params?: M.GetTornRankedWarTemplatesParams, options?: ExecutionOptions): Promise<M.GetTornRankedWarTemplatesResponse>;
    /** Get rock paper scissors competition stats. Requires public key. Required key access: public. `GET /torn/rockpaperscissors` */
    getTornRps(params?: M.GetTornRpsParams, options?: ExecutionOptions): Promise<M.GetTornRpsResponse>;
    /** Get search for cash crime statuses. Requires public access key. Required key access: public. `GET /torn/searchforcash` */
    getTornSearchForCash(params?: M.GetTornSearchForCashParams, options?: ExecutionOptions): Promise<M.GetTornSearchForCashResponse>;
    /** Get shoplifting crime statuses. Requires public access key. Required key access: public. `GET /torn/shoplifting` */
    getTornShoplifting(params?: M.GetTornShopliftingParams, options?: ExecutionOptions): Promise<M.GetTornShopliftingResponse>;
    /** Get daily city stats. Requires public key. Required key access: public. `GET /torn/stats` */
    getTornCityStats(params?: M.GetTornCityStatsParams, options?: ExecutionOptions): Promise<M.GetTornCityStatsResponse>;
    /** Get all stocks. Requires public access key. Required key access: public. `GET /torn/stocks` */
    getTornStocks(params?: M.GetTornStocksParams, options?: ExecutionOptions): Promise<M.GetTornStocksResponse>;
    /** Get territory details. Requires public access key. Required key access: public. `GET /torn/territory` */
    getTornTerritory(params?: M.GetTornTerritoryParams, options?: ExecutionOptions): Promise<M.GetTornTerritoryResponse>;
    /** Get current server time. Requires public key. Required key access: public. `GET /torn/timestamp` */
    getTornTimestamp(params?: M.GetTornTimestampParams, options?: ExecutionOptions): Promise<M.GetTornTimestampResponse>;
    /** Get any User selection. Key access level depends on the required selections. Choose one or more selections (comma separated). Required key access: public. `GET /user` */
    getUserGeneric(params?: M.GetUserGenericParams, options?: ExecutionOptions): Promise<M.GetUserGenericResponse>;
    /** Get your crime statistics. Requires minimal access key. Return the details and statistics about for a specific crime. Required key access: minimal. `GET /user/{crimeId}/crimes` */
    getMyCrimes(params: M.GetMyCrimesParams, options?: ExecutionOptions): Promise<M.GetMyCrimesResponse>;
    /** Get basic profile information for a specific user. Requires public access key. Required key access: public. `GET /user/{id}/basic` */
    getUserBasicInformation(params: M.GetUserBasicInformationParams, options?: ExecutionOptions): Promise<M.GetUserBasicInformationResponse>;
    /** Get bounties placed on a specific user. Globally cached selection (5 minutes). Requires public access key. Required key access: public. `GET /user/{id}/bounties` */
    getUserBounties(params: M.GetUserBountiesParams, options?: ExecutionOptions): Promise<M.GetUserBountiesResponse>;
    /** Get competition information for a specific player. Requires public access key. Required key access: public. `GET /user/{id}/competition` */
    getUserCompetitionInfo(params: M.GetUserCompetitionInfoParams, options?: ExecutionOptions): Promise<M.GetUserCompetitionInfoResponse>;
    /** Get criminal record for a specific player. Requires public access key. UserCriminalRecordV1 is returned only for players who have not yet migrated to Crimes 2.0. Required key access: public. `GET /user/{id}/criminalrecord` */
    getUserCriminalRecord(params: M.GetUserCriminalRecordParams, options?: ExecutionOptions): Promise<M.GetUserCriminalRecordResponse>;
    /** Get discord information for a specific user. Requires public access key. Required key access: public. `GET /user/{id}/discord` */
    getUserDiscord(params: M.GetUserDiscordParams, options?: ExecutionOptions): Promise<M.GetUserDiscordResponse>;
    /** Get display case for a specific player. Requires public access key. Item details are included only for the Primary, Secondary, Melee and Defensive categories. The All category returns every item unless a limit is given. Identical items are grouped into one row with their uids listed; limit and offset count individual items. Required key access: public. `GET /user/{id}/display` */
    getUserDisplayCase(params: M.GetUserDisplayCaseParams, options?: ExecutionOptions): Promise<M.GetUserDisplayCaseResponse>;
    /** Get faction information for a specific player. Requires public access key. Required key access: public. `GET /user/{id}/faction` */
    getUserFaction(params: M.GetUserFactionParams, options?: ExecutionOptions): Promise<M.GetUserFactionResponse>;
    /** Get posts for a specific player. Requires public access key. Returns 20 posts per page for a specific player. Required key access: public. `GET /user/{id}/forumposts` */
    getUserForumPosts(params: M.GetUserForumPostsParams, options?: ExecutionOptions): Promise<M.GetUserForumPostsResponse>;
    /** Get threads for a specific player. Requires public access key. Returns 100 threads per page for a specific player. When requesting data for the key owner, a field 'new_posts' is also available, indicating the amount of unread posts. Minimum API key is required for that. Required key access: public. `GET /user/{id}/forumthreads` */
    getUserForumThreads(params: M.GetUserForumThreadsParams, options?: ExecutionOptions): Promise<M.GetUserForumThreadsResponse>;
    /** Get hall of fame rankings for a specific player. Requires public access key. The battle_stats selection will be populated only when requesting selection with Limited, Full or Custom key and for yourself. Required key access: public. `GET /user/{id}/hof` */
    getUserHoF(params: M.GetUserHoFParams, options?: ExecutionOptions): Promise<M.GetUserHoFResponse>;
    /** Get icons information for a specific player. Requires public access key. When requesting data for yourself with 'Custom', 'Limited' or 'Full' access keys, the response will be of type UserIconPrivate, otherwise UserIconPublic. Required key access: public. `GET /user/{id}/icons` */
    getUserIcons(params: M.GetUserIconsParams, options?: ExecutionOptions): Promise<M.GetUserIconsResponse>;
    /** Get job information for a specific player. Requires public access key. Required key access: public. `GET /user/{id}/job` */
    getUserJob(params: M.GetUserJobParams, options?: ExecutionOptions): Promise<M.GetUserJobResponse>;
    /** Get medals achieved by a specific player. Requires public access key. Returns only highest medal in each category (just like profiles on site). Required key access: public. `GET /user/{id}/medals` */
    getUserMedals(params: M.GetUserMedalsParams, options?: ExecutionOptions): Promise<M.GetUserMedalsResponse>;
    /** Get a player's personal stats. Requires public access key. * UserPersonalStatsFull is returned only when this selection is requested for the key owner with Limited, Full or Custom key. * UserPersonalStatsFullPublic is returned when the requested category is 'all'. * UserPersonalStatsPopular is returned when the requested category is 'popular'. Please try to use UserPersonalStatsPopular over UserPersonalStatsFullPublic wherever possible in order to reduce the server load. * Otherwise, UserPersonalStatsCategory is returned for the matched category. * It's possible to request specific stats via 'stat' parameter. In this case the response will vary depending on the stats requested. Private stats are still available only to the key owner (with Limited or higher key). * Additionally, historical stats can also be fetched via 'stat' query parameter, but 'timestamp' parameter must be provided as well. It's only possible to pass up to 10 historical stats at once (the rest is trimmed). When requesting historical stats the response will be of type UserPersonalStatsHistoric. Required key access: public. `GET /user/{id}/personalstats` */
    getUserPersonalStats(params: M.GetUserPersonalStatsParams, options?: ExecutionOptions): Promise<M.GetUserPersonalStatsResponse>;
    /** Get profile information for a specific player. Requires public access key. Required key access: public. `GET /user/{id}/profile` */
    getUserProfile(params: M.GetUserProfileParams, options?: ExecutionOptions): Promise<M.GetUserProfileResponse>;
    /** Get specific user's properties. Cached selection (1 hour). Requires public access key. Extended responses are available when requesting the data with Limited or higher access keys for yourself or your spouse. The cache is skipped when requesting your own or your spouse's properties with a Limited or higher access key. Required key access: public. `GET /user/{id}/properties` */
    getUserProperties(params: M.GetUserPropertiesParams, options?: ExecutionOptions): Promise<M.GetUserPropertiesResponse>;
    /** Get specific user's property. Requires public access key. Required key access: public. `GET /user/{id}/property` */
    getUserProperty(params: M.GetUserPropertyParams, options?: ExecutionOptions): Promise<M.GetUserPropertyResponse>;
    /** Get your detailed trade. Requires limited access key. Only possible to get trades you participated in. Required key access: limited. `GET /user/{tradeId}/trade` */
    getMyDetailedTrade(params: M.GetMyDetailedTradeParams, options?: ExecutionOptions): Promise<M.GetMyDetailedTradeResponse>;
    /** Get your ammo information. Requires minimal key. Required key access: minimal. `GET /user/ammo` */
    getMyAmmo(params?: M.GetMyAmmoParams, options?: ExecutionOptions): Promise<M.GetMyAmmoResponse>;
    /** Get your detailed attacks. Requires limited access key. Required key access: limited. `GET /user/attacks` */
    getMyAttacks(params?: M.GetMyAttacksParams, options?: ExecutionOptions): Promise<M.GetMyAttacksResponse>;
    /** Get your simplified attacks. Requires limited access key. Returns up to 1,000 rows. Required key access: limited. `GET /user/attacksfull` */
    getMyAttacksSimplified(params?: M.GetMyAttacksSimplifiedParams, options?: ExecutionOptions): Promise<M.GetMyAttacksSimplifiedResponse>;
    /** Get your auction house listings. Requires Limited, Full or Custom key with sensitive data enabled. Returns your item listings ordered by their end time. Required key access: limited. `GET /user/auctionhouse` */
    getMyAuctionHouseListings(params?: M.GetMyAuctionHouseListingsParams, options?: ExecutionOptions): Promise<M.GetMyAuctionHouseListingsResponse>;
    /** Get your bars information. Requires minimal access key. Required key access: minimal. `GET /user/bars` */
    getMyBars(params?: M.GetMyBarsParams, options?: ExecutionOptions): Promise<M.GetMyBarsResponse>;
    /** Get your basic profile information. Requires public access key. Required key access: public. `GET /user/basic` */
    getMyBasicInformation(params?: M.GetMyBasicInformationParams, options?: ExecutionOptions): Promise<M.GetMyBasicInformationResponse>;
    /** Get your battlestats. Requires limited access key. Required key access: limited. `GET /user/battlestats` */
    getMyBattlestats(params?: M.GetMyBattlestatsParams, options?: ExecutionOptions): Promise<M.GetMyBattlestatsResponse>;
    /** Get your bazaar. Requires Limited, Full or Custom key with sensitive data enabled. Item details are included only for the Primary, Secondary, Melee and Defensive categories. The All category returns every item unless a limit is given. Identical items are grouped into one row with their uids listed; limit and offset count individual items. Required key access: limited. `GET /user/bazaar` */
    getMyBazaar(params?: M.GetMyBazaarParams, options?: ExecutionOptions): Promise<M.GetMyBazaarResponse>;
    /** Get your blood type and compatible blood bags. Requires minimal access key. Required key access: minimal. `GET /user/bloodtype` */
    getMyBloodType(params?: M.GetMyBloodTypeParams, options?: ExecutionOptions): Promise<M.GetMyBloodTypeResponse>;
    /** Get bounties placed on you. Globally cached selection (5 minutes). Requires public access key. Required key access: public. `GET /user/bounties` */
    getMyBounties(params?: M.GetMyBountiesParams, options?: ExecutionOptions): Promise<M.GetMyBountiesResponse>;
    /** Get your calendar events start time. Requires minimal access key. Only available to yourself. Required key access: minimal. `GET /user/calendar` */
    getMyCalendarTime(params?: M.GetMyCalendarTimeParams, options?: ExecutionOptions): Promise<M.GetMyCalendarTimeResponse>;
    /** Get your casino streak & tokens. Requires limited access key. Only available to yourself. Required key access: limited. `GET /user/casino` */
    getMyCasinoStreak(params?: M.GetMyCasinoStreakParams, options?: ExecutionOptions): Promise<M.GetMyCasinoStreakResponse>;
    /** Get your competition information. Requires public access key. Required key access: public. `GET /user/competition` */
    getMyCompetitionInfo(params?: M.GetMyCompetitionInfoParams, options?: ExecutionOptions): Promise<M.GetMyCompetitionInfoResponse>;
    /** Get your cooldowns information. Requires minimal access key. Required key access: minimal. `GET /user/cooldowns` */
    getMyCooldowns(params?: M.GetMyCooldownsParams, options?: ExecutionOptions): Promise<M.GetMyCooldownsResponse>;
    /** Get your criminal record. Requires public access key. UserCriminalRecordV1 is returned only for players who have not yet migrated to Crimes 2.0. Required key access: public. `GET /user/criminalrecord` */
    getMyCriminalRecord(params?: M.GetMyCriminalRecordParams, options?: ExecutionOptions): Promise<M.GetMyCriminalRecordResponse>;
    /** Get your discord information. Requires public key. Required key access: public. `GET /user/discord` */
    getMyDiscord(params?: M.GetMyDiscordParams, options?: ExecutionOptions): Promise<M.GetMyDiscordResponse>;
    /** Get your display case. Requires public access key. Item details are included only for the Primary, Secondary, Melee and Defensive categories. The All category returns every item unless a limit is given. Identical items are grouped into one row with their uids listed; limit and offset count individual items. Required key access: public. `GET /user/display` */
    getMyDisplayCase(params?: M.GetMyDisplayCaseParams, options?: ExecutionOptions): Promise<M.GetMyDisplayCaseResponse>;
    /** Get your education information. Requires minimal access key. The response contains a list of complete eduactions and of a current education (if any). Required key access: minimal. `GET /user/education` */
    getMyEducation(params?: M.GetMyEducationParams, options?: ExecutionOptions): Promise<M.GetMyEducationResponse>;
    /** Get your enlisted cars. Requires minimal access key. Returns a list of all user enlisted cars. Required key access: minimal. `GET /user/enlistedcars` */
    getMyEnlistedCars(params?: M.GetMyEnlistedCarsParams, options?: ExecutionOptions): Promise<M.GetMyEnlistedCarsResponse>;
    /** Get your equipment & clothing. Requires minimal access key. Required key access: minimal. `GET /user/equipment` */
    getMyEquipment(params?: M.GetMyEquipmentParams, options?: ExecutionOptions): Promise<M.GetMyEquipmentResponse>;
    /** Get your events. Requires limited access key. Unfortunately, the 'sort' parameter is not available for this selection. Required key access: limited. `GET /user/events` */
    getMyEvents(params?: M.GetMyEventsParams, options?: ExecutionOptions): Promise<M.GetMyEventsResponse>;
    /** Get your faction information. Requires public access key. Required key access: public. `GET /user/faction` */
    getMyFaction(params?: M.GetMyFactionParams, options?: ExecutionOptions): Promise<M.GetMyFactionResponse>;
    /** Get updates on your threads and posts. Requires minimal access key. This selection returns data visible in 'Feed' section on forum page. Feed is sorted by timestamp descending. Only a maximum of 100 rows are returned. Required key access: minimal. `GET /user/forumfeed` */
    getMyForumFeed(params?: M.GetMyForumFeedParams, options?: ExecutionOptions): Promise<M.GetMyForumFeedResponse>;
    /** Get updates on your friends' activity. Requires minimal access key. This selection returns data visible in 'Friends' section on forum page. Feed is sorted by timestamp descending. Only a maximum of 100 rows are returned. Required key access: minimal. `GET /user/forumfriends` */
    getMyForumFriendsUpdates(params?: M.GetMyForumFriendsUpdatesParams, options?: ExecutionOptions): Promise<M.GetMyForumFriendsUpdatesResponse>;
    /** Get your posts. Requires public access key. Returns 20 posts per page. Required key access: public. `GET /user/forumposts` */
    getMyForumPosts(params?: M.GetMyForumPostsParams, options?: ExecutionOptions): Promise<M.GetMyForumPostsResponse>;
    /** Get updates on threads you subscribed to. Requires minimal access key. This selection returns data visible in 'Subscribed Threads' section on forum page. Threads are sorted in the same way as on site. Required key access: minimal. `GET /user/forumsubscribedthreads` */
    getMyForumSubscribedThreads(params?: M.GetMyForumSubscribedThreadsParams, options?: ExecutionOptions): Promise<M.GetMyForumSubscribedThreadsResponse>;
    /** Get your threads. Requires public access key. Returns 100 threads per page. The field 'new_posts' is also available, indicating the amount of unread posts with a Minimum API key (or higher). Required key access: public. `GET /user/forumthreads` */
    getMyForumThreads(params?: M.GetMyForumThreadsParams, options?: ExecutionOptions): Promise<M.GetMyForumThreadsResponse>;
    /** Get your currently active gym. Requires minimal access key. Required key access: minimal. `GET /user/gym` */
    getMyGym(params?: M.GetMyGymParams, options?: ExecutionOptions): Promise<M.GetMyGymResponse>;
    /** Get your Halloween treats information. Requires minimal access key. Returns your current and cumulative treats and the IDs of basket upgrades you have unlocked. Required key access: minimal. `GET /user/halloween` */
    getMyHalloween(params?: M.GetMyHalloweenParams, options?: ExecutionOptions): Promise<M.GetMyHalloweenResponse>;
    /** Get your hall of fame rankings. Requires public access key. When requesting selection with Limited, Full or Custom key, battle_stats selection will be populated. Required key access: public. `GET /user/hof` */
    getMyHoF(params?: M.GetMyHoFParams, options?: ExecutionOptions): Promise<M.GetMyHoFResponse>;
    /** Get your honors. Requires minimal access key. By default (category 'all'), only your achieved honors are returned as 'UserHonorsResponse'. When a specific category is requested, all honors of that category are returned as 'UserHonorsDetailedResponse', including the ones you have not achieved yet. The 'latest' category returns your 36 most recently achieved honors. Required key access: minimal. `GET /user/honors` */
    getMyHonors(params?: M.GetMyHonorsParams, options?: ExecutionOptions): Promise<M.GetMyHonorsResponse>;
    /** Get your icons information. Requires public access key. When requesting data for yourself with 'Limited' or 'Full' access keys, the response will be of type UserIconPrivate, otherwise UserIconPublic. Required key access: public. `GET /user/icons` */
    getMyIcons(params?: M.GetMyIconsParams, options?: ExecutionOptions): Promise<M.GetMyIconsResponse>;
    /** Get your inventory. Cached selection (15 minutes per category). Requires minimal access key. Required key access: minimal. `GET /user/inventory` */
    getMyInventory(params: M.GetMyInventoryParams, options?: ExecutionOptions): Promise<M.GetMyInventoryResponse>;
    /** Get your item market listings. Requires limited access key. Required key access: limited. `GET /user/itemmarket` */
    getMyItemMarketListings(params?: M.GetMyItemMarketListingsParams, options?: ExecutionOptions): Promise<M.GetMyItemMarketListingsResponse>;
    /** Get your information about available item mods. Requires minimal access key. Required key access: minimal. `GET /user/itemmods` */
    getMyItemModsInformation(params?: M.GetMyItemModsInformationParams, options?: ExecutionOptions): Promise<M.GetMyItemModsInformationResponse>;
    /** Get your job information. Requires public access key. Required key access: public. `GET /user/job` */
    getMyJob(params?: M.GetMyJobParams, options?: ExecutionOptions): Promise<M.GetMyJobResponse>;
    /** Get your jobpoints. Requires minimal access key. Required key access: minimal. `GET /user/jobpoints` */
    getMyJobPoints(params?: M.GetMyJobPointsParams, options?: ExecutionOptions): Promise<M.GetMyJobPointsResponse>;
    /** Get your starter job positions. Requires minimal access key. Required key access: minimal. `GET /user/jobranks` */
    getMyJobRanks(params?: M.GetMyJobRanksParams, options?: ExecutionOptions): Promise<M.GetMyJobRanksResponse>;
    /** Get your friends, enemies or targets list. This selection is replaced by 'user' -> 'playerlists' and will be removed on 1st of June 2027. Requires limited access key. Required key access: limited. `GET /user/list` */
    getMyContactsList(params: M.GetMyContactsListParams, options?: ExecutionOptions): Promise<M.GetMyContactsListResponse>;
    /** Get your logs. Requires full access key. It's possible to pass a list of log ids or a log category id. This selection is standalone and cannot be used together with other selections. Pagination: `from` and `to` are inclusive bounds at one-second resolution. Log timestamps are nanosecond-precise, so to page without gaps or repeats use the `nanostamp` cursor (returned as `_metadata.nanostamp`, sent without `to`); the `prev` link does this automatically. Required key access: full. `GET /user/log` */
    getMyLogs(params?: M.GetMyLogsParams, options?: ExecutionOptions): Promise<M.GetMyLogsResponse>;
    /** Get all available user selections. Requires public access key. Required key access: public. `GET /user/lookup` */
    getUserLookup(params?: M.GetUserLookupParams, options?: ExecutionOptions): Promise<M.GetUserLookupResponse>;
    /** Get your medals. Requires public access key. By default (category 'all'), only your achieved medals are returned as 'UserMedalsResponse'. When a specific category is requested, all medals of that category are returned as 'UserMedalsDetailedResponse', including the ones you have not achieved yet, with your progress towards them. This requires a minimal access key. The 'latest' category returns your 30 most recently achieved medals. Required key access: public. `GET /user/medals` */
    getMyMedals(params?: M.GetMyMedalsParams, options?: ExecutionOptions): Promise<M.GetMyMedalsResponse>;
    /** Get your merits. Requires minimal access key. Required key access: minimal. `GET /user/merits` */
    getMyMerits(params?: M.GetMyMeritsParams, options?: ExecutionOptions): Promise<M.GetMyMeritsResponse>;
    /** Get your messages. Requires limited access key. Required key access: limited. `GET /user/messages` */
    getMyMessages(params?: M.GetMyMessagesParams, options?: ExecutionOptions): Promise<M.GetMyMessagesResponse>;
    /** Get your current missions information. Requires minimal access key. Required key access: minimal. `GET /user/missions` */
    getMyMissions(params?: M.GetMyMissionsParams, options?: ExecutionOptions): Promise<M.GetMyMissionsResponse>;
    /** Get your current wealth. Requires limited access key. Required key access: limited. `GET /user/money` */
    getMyMoney(params?: M.GetMyMoneyParams, options?: ExecutionOptions): Promise<M.GetMyMoneyResponse>;
    /** Get your networth. Cached selection (15 minutes). Requires limited access key. Required key access: limited. `GET /user/networth` */
    getMyNetworth(params?: M.GetMyNetworthParams, options?: ExecutionOptions): Promise<M.GetMyNetworthResponse>;
    /** Get your unseen events. Requires limited access key. Required key access: limited. `GET /user/newevents` */
    getMyNewEvents(params?: M.GetMyNewEventsParams, options?: ExecutionOptions): Promise<M.GetMyNewEventsResponse>;
    /** Get your unseen messages. Requires limited access key. Required key access: limited. `GET /user/newmessages` */
    getMyNewMessages(params?: M.GetMyNewMessagesParams, options?: ExecutionOptions): Promise<M.GetMyNewMessagesResponse>;
    /** Get your notifications. Requires minimal access key. Required key access: minimal. `GET /user/notifications` */
    getMyNotifications(params?: M.GetMyNotificationsParams, options?: ExecutionOptions): Promise<M.GetMyNotificationsResponse>;
    /** Get your current ongoing organized crime. Requires minimal access key. Required key access: minimal. `GET /user/organizedcrime` */
    getMyOrganizedCrime(params?: M.GetMyOrganizedCrimeParams, options?: ExecutionOptions): Promise<M.GetMyOrganizedCrimeResponse>;
    /** Get your available slots for organized crimes with status 'Recruiting'. Requires minimal access key. Unlike 'faction' -> 'crimes', this selection only shows empty slots, and only for crimes with the 'Recruiting' status. Required key access: minimal. `GET /user/organizedcrimes` */
    getMyAvailableOrganizedCrimes(params?: M.GetMyAvailableOrganizedCrimesParams, options?: ExecutionOptions): Promise<M.GetMyAvailableOrganizedCrimesResponse>;
    /** Get your current perks. Requires minimal access key. Required key access: minimal. `GET /user/perks` */
    getMyPerks(params?: M.GetMyPerksParams, options?: ExecutionOptions): Promise<M.GetMyPerksResponse>;
    /** Get your personal stats. Requires public access key. * UserPersonalStatsFull is returned only when this selection is requested with Limited, Full or Custom key access key. * UserPersonalStatsFullPublic is returned when the requested category is 'all'. * UserPersonalStatsPopular is returned when the requested category is 'popular'. Please try to use UserPersonalStatsPopular over UserPersonalStatsFullPublic wherever possible in order to reduce the server load. * Otherwise, UserPersonalStatsCategory is returned for the matched category. * Historical stats can be fetched via 'stat' query parameter. It's only possible to pass up to 10 historical stats at once (the rest is trimmed). When requesting historical stats the response will be of type UserPersonalStatsHistoric. * Use 'timestamp' query parameter to get historical stats at the certain point in time. It's possible some historical stats didn't exist at the given timestamp, and for such stats you will not receive anything back. Required key access: public. `GET /user/personalstats` */
    getMyPersonalStats(params?: M.GetMyPersonalStatsParams, options?: ExecutionOptions): Promise<M.GetMyPersonalStatsResponse>;
    /** Get your friends, enemies, targets or ignore lists. Requires limited access key. The 'ignored' category returns the players you ignore, 'ignoredby' the players who ignore you. The 'description' field is only populated for full access keys and custom keys with sensitive data enabled. Required key access: limited. `GET /user/playerlists` */
    getMyPlayerLists(params: M.GetMyPlayerListsParams, options?: ExecutionOptions): Promise<M.GetMyPlayerListsResponse>;
    /** Get your own profile. Requires public access key. Required key access: public. `GET /user/profile` */
    getMyProfile(params?: M.GetMyProfileParams, options?: ExecutionOptions): Promise<M.GetMyProfileResponse>;
    /** Get your own properties. Cached selection (1 hour). Requires public access key. Extended responses are available when requesting the data with Limited or higher access keys. The cache is skipped when requesting your own or your spouse's properties with a Limited or higher access key. Required key access: public. `GET /user/properties` */
    getMyProperties(params?: M.GetMyPropertiesParams, options?: ExecutionOptions): Promise<M.GetMyPropertiesResponse>;
    /** Get your current property. Requires public access key. Required key access: public. `GET /user/property` */
    getMyProperty(params?: M.GetMyPropertyParams, options?: ExecutionOptions): Promise<M.GetMyPropertyResponse>;
    /** Get your races. Requires minimal access key. Returns a list of user races, ordered by race start timestamp. Required key access: minimal. `GET /user/races` */
    getMyRaces(params?: M.GetMyRacesParams, options?: ExecutionOptions): Promise<M.GetMyRacesResponse>;
    /** Get your current racing records. Requires minimal access key. Required key access: minimal. `GET /user/racingrecords` */
    getMyRacingRecords(params?: M.GetMyRacingRecordsParams, options?: ExecutionOptions): Promise<M.GetMyRacingRecordsResponse>;
    /** Get the players you referred. Requires minimal access key. Sorted by level, highest first. Required key access: minimal. `GET /user/referrals` */
    getMyReferrals(params?: M.GetMyReferralsParams, options?: ExecutionOptions): Promise<M.GetMyReferralsResponse>;
    /** Get your refills information. Requires minimal access key. Required key access: minimal. `GET /user/refills` */
    getMyRefills(params?: M.GetMyRefillsParams, options?: ExecutionOptions): Promise<M.GetMyRefillsResponse>;
    /** Get your reports. Requires limited access key. The limit is set to 25 when requesting any category other than 'stats'. When requesting the 'stats' category, limit can be increased up to 100. Required key access: limited. `GET /user/reports` */
    getMyReports(params?: M.GetMyReportsParams, options?: ExecutionOptions): Promise<M.GetMyReportsResponse>;
    /** Get your detailed revives. Requires minimal access key. Required key access: minimal. `GET /user/revives` */
    getMyRevives(params?: M.GetMyRevivesParams, options?: ExecutionOptions): Promise<M.GetMyRevivesResponse>;
    /** Get your simplified revives. Requires minimal access key. Required key access: minimal. `GET /user/revivesFull` */
    getMyRevivesSimplified(params?: M.GetMyRevivesSimplifiedParams, options?: ExecutionOptions): Promise<M.GetMyRevivesSimplifiedResponse>;
    /** Search users by name or other criteria. Requires public access key. This selection is standalone and cannot be used together with other selections. It's always limited to return just 25 records. Limited to 20 searches per minute per player; error 5 is returned once the limit is reached. Required key access: public. `GET /user/search` */
    getUsersSearch(params?: M.GetUsersSearchParams, options?: ExecutionOptions): Promise<M.GetUsersSearchResponse>;
    /** Get your skills. Requires minimal access key. Required key access: minimal. `GET /user/skills` */
    getMySkills(params?: M.GetMySkillsParams, options?: ExecutionOptions): Promise<M.GetMySkillsResponse>;
    /** Get daily active players snapshot CSV. Requires public access key. Returns a CSV daily snapshot of active players. This selection is standalone and cannot be used together with other selections. CSV columns: id, name, gender, signed_up, level, rank, donator, faction, company, job, spouse, display_case, bazaar, fed, fed_reason, time_played, awards Required key access: public. `GET /user/snapshot` */
    getUsersSnapshot(params?: M.GetUsersSnapshotParams, options?: ExecutionOptions): Promise<M.GetUsersSnapshotResponse>;
    /** Get your stocks. Requires limited access key. Required key access: limited. `GET /user/stocks` */
    getMyStocks(params?: M.GetMyStocksParams, options?: ExecutionOptions): Promise<M.GetMyStocksResponse>;
    /** Get current server time. Requires public access key. Required key access: public. `GET /user/timestamp` */
    getUserTimestamp(params?: M.GetUserTimestampParams, options?: ExecutionOptions): Promise<M.GetUserTimestampResponse>;
    /** Get your trades. Requires limited access key. When requesting 'ongoing' trades (default), limit/offset/sort are not being used. Required key access: limited. `GET /user/trades` */
    getMyTrades(params?: M.GetMyTradesParams, options?: ExecutionOptions): Promise<M.GetMyTradesResponse>;
    /** Get your travel information. Requires minimal access key. Required key access: minimal. `GET /user/travel` */
    getMyTravelInformation(params?: M.GetMyTravelInformationParams, options?: ExecutionOptions): Promise<M.GetMyTravelInformationResponse>;
    /** Get your travel inventory capacity. Requires limited access key. Required key access: limited. `GET /user/travelinventory` */
    getMyTravelInventory(params?: M.GetMyTravelInventoryParams, options?: ExecutionOptions): Promise<M.GetMyTravelInventoryResponse>;
    /** Get your virus coding information. Requires minimal access key. Required key access: minimal. `GET /user/virus` */
    getMyVirusCodingInformation(params?: M.GetMyVirusCodingInformationParams, options?: ExecutionOptions): Promise<M.GetMyVirusCodingInformationResponse>;
    /** Get your weapon experience information. Requires minimal key. Required key access: minimal. `GET /user/weaponexp` */
    getMyWeaponExp(params?: M.GetMyWeaponExpParams, options?: ExecutionOptions): Promise<M.GetMyWeaponExpResponse>;
    /** Get your working stats. Requires minimal access key. Required key access: minimal. `GET /user/workstats` */
    getMyWorkstats(params?: M.GetMyWorkstatsParams, options?: ExecutionOptions): Promise<M.GetMyWorkstatsResponse>;
}
