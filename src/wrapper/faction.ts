import type { FactionNewsResponse, AttacksFullResponse, AttacksResponse, FactionApplicationsResponse, FactionBalanceResponse, FactionBasicResponse, FactionChainReportResponse, FactionChainsResponse, FactionContributorsResponse, FactionCrimeExpResponse, FactionCrimeResponse, FactionCrimesResponse, FactionHofResponse, FactionLookupResponse, FactionMembersResponse, FactionOngoingChainResponse, FactionPositionsResponse, FactionRacketsResponse, FactionRaidWarReportResponse, FactionRaidsResponse, FactionRankedWarReportResponse, FactionRankedWarResponse, FactionSearchResponse, FactionStatsResponse, FactionTerritoriesOwnershipResponse, FactionTerritoriesResponse, FactionTerritoryWarReportResponse, FactionTerritoryWarsHistoryResponse, FactionUpgradesResponse, FactionWarfareResponse, FactionWarsResponse, ReportsResponse, RevivesFullResponse, RevivesResponse, TimestampResponse } from "../generated/models.ts";
import type { TornClient } from "../client.ts";
import type { HttpTransport } from "../transport.ts";
import { ResourceApi, RawSelectionBundle, type OptionsOrId } from "./runtime.ts";
import { FactionOptions } from "./options.ts";
import type { FactionApplicationsBundle, FactionArmorBundle, FactionAttacksBundle, FactionAttacksFullBundle, FactionBalanceBundle, FactionBasicBundle, FactionBoostersBundle, FactionCachesBundle, FactionCesiumBundle, FactionChainBundle, FactionChainReportBundle, FactionChainsBundle, FactionContributorsBundle, FactionCrimeBundle, FactionCrimeExpBundle, FactionCrimesBundle, FactionDrugsBundle, FactionHofBundle, FactionLookupBundle, FactionMedicalBundle, FactionMembersBundle, FactionNewsBundle, FactionPositionsBundle, FactionRacketsBundle, FactionRaidReportBundle, FactionRaidsBundle, FactionRankedWarReportBundle, FactionRankedWarsBundle, FactionReportsBundle, FactionRevivesBundle, FactionRevivesFullBundle, FactionSearchBundle, FactionStatsBundle, FactionTemporaryBundle, FactionTerritoryBundle, FactionTerritoryOwnershipBundle, FactionTerritoryWarReportBundle, FactionTerritoryWarsBundle, FactionTimestampBundle, FactionUpgradesBundle, FactionUtilitiesBundle, FactionWarfareBundle, FactionWarsBundle, FactionWeaponsBundle } from "../models/manual.ts";
import type { FactionHeadlinesResponse, FactionInventoryResponse, FactionOcHistoryResponse, FactionWarfareChainsResponse, FactionWarfareDirtyBombsResponse, FactionWarfareRaidsResponse, FactionWarfareRankedResponse, FactionWarfareTerritoryWarsResponse } from "../generated/models.ts";
export { FactionOptions } from "./options.ts";

export class FactionApi extends ResourceApi<FactionOptions, "faction"> {
  static readonly SUPPORTED_SELECTIONS = ["revivesFull", "dirtybombs", "dirtbombs", "inventory", "warfarechains", "warfareraids", "warfareranked", "warfareterritory", "snapshot", "revives", "reports", "revivesfull", "stats", "search", "rankedwars", "rackets", "positions", "raidreport", "rankedwarreport", "raids", "utilities", "upgrades", "warfare", "weapons", "wars", "timestamp", "territory", "temporary", "territoryownership", "territorywars", "territorywarreport", "caches", "boosters", "cesium", "chainreport", "chain", "basic", "armor", "applications", "attacks", "balance", "attacksfull", "lookup", "hof", "medical", "news", "members", "drugs", "contributors", "chains", "crime", "crimes", "crimeexp", "headlines", "ochistory"] as const;
  constructor(client: TornClient<HttpTransport>) { super(client, "faction", FactionApi.SUPPORTED_SELECTIONS, () => new FactionOptions()); }
  /** Your faction's news ticker headlines (`striptags` defaults to false: HTML kept), from API v2. Requires a Minimal access key with faction API access. */
  async headlines(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionHeadlinesResponse> {
    return this.executeTyped<FactionHeadlinesResponse>("headlines", options, "FactionHeadlinesResponse", false);
  }
  headlinesRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("headlines", options); }
  /** History of one of your faction's organized crimes (`withCrimeId`; newest first, latest 500; `details` depends on `action`), from API v2. Requires a Limited access key with faction API access. */
  async ochistory(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionOcHistoryResponse> {
    return this.executeTyped<FactionOcHistoryResponse>("ochistory", options, "FactionOcHistoryResponse", false);
  }
  ochistoryRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("ochistory", options); }
  async dirtybombs(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionWarfareDirtyBombsResponse> {
    return this.executeTyped<FactionWarfareDirtyBombsResponse>("dirtybombs", options, "FactionWarfareDirtyBombsResponse", false);
  }
  async inventory(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionInventoryResponse> {
    return this.executeTyped<FactionInventoryResponse>("inventory", options, "FactionInventoryResponse", false);
  }
  async warfarechains(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionWarfareChainsResponse> {
    return this.executeTyped<FactionWarfareChainsResponse>("warfarechains", options, "FactionWarfareChainsResponse", false);
  }
  async warfareraids(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionWarfareRaidsResponse> {
    return this.executeTyped<FactionWarfareRaidsResponse>("warfareraids", options, "FactionWarfareRaidsResponse", false);
  }
  async warfareranked(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionWarfareRankedResponse> {
    return this.executeTyped<FactionWarfareRankedResponse>("warfareranked", options, "FactionWarfareRankedResponse", false);
  }
  async warfareterritory(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionWarfareTerritoryWarsResponse> {
    return this.executeTyped<FactionWarfareTerritoryWarsResponse>("warfareterritory", options, "FactionWarfareTerritoryWarsResponse", false);
  }
  async snapshot(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<string> {
    return this.executeText("snapshot", options);
  }
  /** Same as dirtybombs(): Torn still routes the older `dirtbombs` spelling to the dirty bombs endpoint. */
  async dirtbombs(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionWarfareDirtyBombsResponse> {
    return this.dirtybombs(options);
  }
  async basic(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionBasicResponse> {
    return this.executeTyped<FactionBasicResponse>("basic", options, "FactionBasicResponse", false);
  }
  async members(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionMembersResponse> {
    return this.executeTyped<FactionMembersResponse>("members", options, "FactionMembersResponse", false);
  }
  async wars(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionWarsResponse> {
    return this.executeTyped<FactionWarsResponse>("wars", options, "FactionWarsResponse", false);
  }
  async rankedwars(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionRankedWarResponse> {
    return this.executeTyped<FactionRankedWarResponse>("rankedwars", options, "FactionRankedWarResponse", false);
  }
  async attacks(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<AttacksResponse> {
    return this.executeTyped<AttacksResponse>("attacks", options, "AttacksResponse", false);
  }
  async attacksfull(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<AttacksFullResponse> {
    return this.executeTyped<AttacksFullResponse>("attacksfull", options, "AttacksFullResponse", false);
  }
  async applications(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionApplicationsResponse> {
    return this.executeTyped<FactionApplicationsResponse>("applications", options, "FactionApplicationsResponse", false);
  }
  async armor(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionArmorBundle> {
    return this.executeTyped<FactionArmorBundle>("armor", options, "FactionArmorBundle", true);
  }
  async boosters(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionBoostersBundle> {
    return this.executeTyped<FactionBoostersBundle>("boosters", options, "FactionBoostersBundle", true);
  }
  async caches(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionCachesBundle> {
    return this.executeTyped<FactionCachesBundle>("caches", options, "FactionCachesBundle", true);
  }
  async cesium(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionCesiumBundle> {
    return this.executeTyped<FactionCesiumBundle>("cesium", options, "FactionCesiumBundle", true);
  }
  async lookup(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionLookupResponse> {
    return this.executeTyped<FactionLookupResponse>("lookup", options, "FactionLookupResponse", false);
  }
  async chain(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionOngoingChainResponse> {
    return this.executeTyped<FactionOngoingChainResponse>("chain", options, "FactionOngoingChainResponse", false);
  }
  async chains(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionChainsResponse> {
    return this.executeTyped<FactionChainsResponse>("chains", options, "FactionChainsResponse", false);
  }
  async chainreport(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionChainReportResponse> {
    return this.executeTyped<FactionChainReportResponse>("chainreport", options, "FactionChainReportResponse", false);
  }
  async balance(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionBalanceResponse> {
    return this.executeTyped<FactionBalanceResponse>("balance", options, "FactionBalanceResponse", false);
  }
  async contributors(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionContributorsResponse> {
    return this.executeTyped<FactionContributorsResponse>("contributors", options, "FactionContributorsResponse", false);
  }
  async crime(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionCrimeResponse> {
    return this.executeTyped<FactionCrimeResponse>("crime", options, "FactionCrimeResponse", false);
  }
  async crimeexp(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionCrimeExpResponse> {
    return this.executeTyped<FactionCrimeExpResponse>("crimeexp", options, "FactionCrimeExpResponse", false);
  }
  async crimes(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionCrimesResponse> {
    return this.executeTyped<FactionCrimesResponse>("crimes", options, "FactionCrimesResponse", false);
  }
  async drugs(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionDrugsBundle> {
    return this.executeTyped<FactionDrugsBundle>("drugs", options, "FactionDrugsBundle", true);
  }
  async rackets(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionRacketsResponse> {
    return this.executeTyped<FactionRacketsResponse>("rackets", options, "FactionRacketsResponse", false);
  }
  async medical(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionMedicalBundle> {
    return this.executeTyped<FactionMedicalBundle>("medical", options, "FactionMedicalBundle", true);
  }
  async hof(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionHofResponse> {
    return this.executeTyped<FactionHofResponse>("hof", options, "FactionHofResponse", false);
  }
  async positions(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionPositionsResponse> {
    return this.executeTyped<FactionPositionsResponse>("positions", options, "FactionPositionsResponse", false);
  }
  async search(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionSearchResponse> {
    return this.executeTyped<FactionSearchResponse>("search", options, "FactionSearchResponse", false);
  }
  async stats(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionStatsResponse> {
    return this.executeTyped<FactionStatsResponse>("stats", options, "FactionStatsResponse", false);
  }
  async raids(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionRaidsResponse> {
    return this.executeTyped<FactionRaidsResponse>("raids", options, "FactionRaidsResponse", false);
  }
  async raidreport(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionRaidWarReportResponse> {
    return this.executeTyped<FactionRaidWarReportResponse>("raidreport", options, "FactionRaidWarReportResponse", false);
  }
  async rankedwarreport(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionRankedWarReportResponse> {
    return this.executeTyped<FactionRankedWarReportResponse>("rankedwarreport", options, "FactionRankedWarReportResponse", false);
  }
  async reports(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<ReportsResponse> {
    return this.executeTyped<ReportsResponse>("reports", options, "ReportsResponse", false);
  }
  async revives(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RevivesResponse> {
    return this.executeTyped<RevivesResponse>("revives", options, "RevivesResponse", false);
  }
  async revivesfull(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RevivesFullResponse> {
    return this.executeTyped<RevivesFullResponse>("revivesfull", options, "RevivesFullResponse", false);
  }
  async timestamp(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<TimestampResponse> {
    return this.executeTyped<TimestampResponse>("timestamp", options, "TimestampResponse", false);
  }
  async temporary(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionTemporaryBundle> {
    return this.executeTyped<FactionTemporaryBundle>("temporary", options, "FactionTemporaryBundle", true);
  }
  async territory(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionTerritoriesResponse> {
    return this.executeTyped<FactionTerritoriesResponse>("territory", options, "FactionTerritoriesResponse", false);
  }
  async territoryownership(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionTerritoriesOwnershipResponse> {
    return this.executeTyped<FactionTerritoriesOwnershipResponse>("territoryownership", options, "FactionTerritoriesOwnershipResponse", false);
  }
  async territorywars(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionTerritoryWarsHistoryResponse> {
    return this.executeTyped<FactionTerritoryWarsHistoryResponse>("territorywars", options, "FactionTerritoryWarsHistoryResponse", false);
  }
  async territorywarreport(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionTerritoryWarReportResponse> {
    return this.executeTyped<FactionTerritoryWarReportResponse>("territorywarreport", options, "FactionTerritoryWarReportResponse", false);
  }
  async utilities(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionUtilitiesBundle> {
    return this.executeTyped<FactionUtilitiesBundle>("utilities", options, "FactionUtilitiesBundle", true);
  }
  async warfare(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionWarfareResponse> {
    return this.executeTyped<FactionWarfareResponse>("warfare", options, "FactionWarfareResponse", false);
  }
  async weapons(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionWeaponsBundle> {
    return this.executeTyped<FactionWeaponsBundle>("weapons", options, "FactionWeaponsBundle", true);
  }
  async news(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionNewsResponse> {
    return this.executeTyped<FactionNewsResponse>("news", options, "FactionNewsResponse", false);
  }
  async upgrades(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<FactionUpgradesResponse> {
    return this.executeTyped<FactionUpgradesResponse>("upgrades", options, "FactionUpgradesResponse", false);
  }
  dirtybombsRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("dirtybombs", options); }
  inventoryRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("inventory", options); }
  warfarechainsRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("warfarechains", options); }
  warfareraidsRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("warfareraids", options); }
  warfarerankedRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("warfareranked", options); }
  warfareterritoryRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("warfareterritory", options); }
  revivesRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("revives", options); }
  reportsRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("reports", options); }
  revivesfullRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("revivesfull", options); }
  statsRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("stats", options); }
  searchRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("search", options); }
  rankedwarsRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("rankedwars", options); }
  racketsRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("rackets", options); }
  positionsRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("positions", options); }
  raidreportRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("raidreport", options); }
  rankedwarreportRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("rankedwarreport", options); }
  raidsRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("raids", options); }
  utilitiesRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("utilities", options); }
  upgradesRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("upgrades", options); }
  warfareRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("warfare", options); }
  weaponsRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("weapons", options); }
  warsRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("wars", options); }
  timestampRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("timestamp", options); }
  territoryRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("territory", options); }
  temporaryRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("temporary", options); }
  territoryownershipRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("territoryownership", options); }
  territorywarsRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("territorywars", options); }
  territorywarreportRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("territorywarreport", options); }
  cachesRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("caches", options); }
  boostersRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("boosters", options); }
  cesiumRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("cesium", options); }
  chainreportRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("chainreport", options); }
  chainRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("chain", options); }
  basicRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("basic", options); }
  armorRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("armor", options); }
  applicationsRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("applications", options); }
  attacksRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("attacks", options); }
  balanceRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("balance", options); }
  attacksfullRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("attacksfull", options); }
  lookupRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("lookup", options); }
  hofRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("hof", options); }
  medicalRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("medical", options); }
  newsRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("news", options); }
  membersRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("members", options); }
  drugsRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("drugs", options); }
  contributorsRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("contributors", options); }
  chainsRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("chains", options); }
  crimeRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("crime", options); }
  crimesRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("crimes", options); }
  crimeexpRaw(options: OptionsOrId<FactionOptions> = new FactionOptions()): Promise<RawSelectionBundle> { return this.rawSelection("crimeexp", options); }
}
