import type { TornItemBonusesResponse } from "../generated/models.ts";
import type { TornHalloweenResponse, TornHeadlinesResponse, TornRankedWarTemplatesResponse } from "../generated/models.ts";
import type { AttackLogResponse, TimestampResponse, TornBountiesResponse, TornCalendarResponse, TornCrimesResponse, TornEducationResponse, TornEliminationTeamPlayersResponse, TornEliminationTeamsResponse, TornFactionHofResponse, TornFactionTreeResponse, TornHofResponse, TornHonorsResponse, TornItemAmmoResponse, TornItemModsResponse, TornItemsResponse, TornLogCategoriesResponse, TornLogTypesResponse, TornLookupResponse, TornMedalsResponse, TornMeritsResponse, TornOrganizedCrimeResponse, TornProperties, TornSubcrimesResponse, TornTerritoriesResponse } from "../generated/models.ts";
import type { TornClient } from "../client.ts";
import type { HttpTransport } from "../transport.ts";
import { ResourceApi, RawSelectionBundle, type OptionsOrId } from "./runtime.ts";
import { TornOptions } from "./options.ts";
import type { TornAttackLogBundle, TornBountiesBundle, TornCalendarBundle, TornCompetitionBundle, TornCrimesBundle, TornEducationBundle, TornEliminationBundle, TornEliminationTeamBundle, TornFactionHofBundle, TornFactionTreeBundle, TornHofBundle, TornHonorsBundle, TornItemAmmoBundle, TornItemModsBundle, TornItemsBundle, TornLogCategoriesBundle, TornLogTypesBundle, TornLookupBundle, TornMedalsBundle, TornMeritsBundle, TornOrganisedCrimesBundle, TornOrganizedCrimesBundle, TornPawnshopBundle, TornPropertiesBundle, TornStockBundle, TornStocksBundle, TornSubcrimesBundle, TornTerritoryBundle, TornTimestampBundle } from "../models/manual.ts";
import type { TornBankResponse, TornCardsResponse, TornCityShopsResponse, TornCityStatsResponse, TornCompaniesResponse, TornGymsResponse, TornItemDetailsResponse, TornItemStatsResponse, TornMuseumResponse, TornPokerTablesResponse, TornRockPaperScissorsResponse, TornSearchForCashResponse, TornShopliftingResponse } from "../generated/models.ts";
export { TornOptions } from "./options.ts";

export class TornApi extends ResourceApi<TornOptions, "torn"> {
  static readonly SUPPORTED_SELECTIONS = ["museum", "merits", "medals", "organisedcrimes", "pawnshop", "organizedcrimes", "itemstats", "items", "logcategories", "lookup", "logtypes", "stocks", "stats", "subcrimes", "timestamp", "territory", "properties", "pokertables", "rockpaperscissors", "shoplifting", "searchforcash", "companies", "cityshops", "competition", "education", "crimes", "bank", "attacklog", "bounties", "cards", "calendar", "honors", "itembonuses", "hof", "itemammo", "itemmods", "itemdetails", "eliminationteam", "elimination", "factionhof", "gyms", "factiontree", "halloween", "headlines", "rankedwartemplates"] as const;
  constructor(client: TornClient<HttpTransport>) { super(client, "torn", TornApi.SUPPORTED_SELECTIONS, () => new TornOptions()); }
  /** Halloween basket data from API v2. */
  async halloween(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornHalloweenResponse> {
    return this.executeTyped<TornHalloweenResponse>("halloween", options, "TornHalloweenResponse", false);
  }
  halloweenRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("halloween", options); }
  /** News ticker headlines (`striptags` defaults to false: HTML kept), from API v2. */
  async headlines(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornHeadlinesResponse> {
    return this.executeTyped<TornHeadlinesResponse>("headlines", options, "TornHeadlinesResponse", false);
  }
  headlinesRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("headlines", options); }
  /** Every ranked war mode and special rule (names match faction ranked war `template.mode` / `rules`), from API v2 (6.22.0). */
  async rankedwartemplates(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornRankedWarTemplatesResponse> {
    return this.executeTyped<TornRankedWarTemplatesResponse>("rankedwartemplates", options, "TornRankedWarTemplatesResponse", false);
  }
  rankedwartemplatesRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("rankedwartemplates", options); }
  async museum(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornMuseumResponse> {
    return this.executeTyped<TornMuseumResponse>("museum", options, "TornMuseumResponse", false);
  }
  async calendar(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornCalendarResponse> {
    return this.executeTyped<TornCalendarResponse>("calendar", options, "TornCalendarResponse", false);
  }
  async items(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornItemsResponse> {
    return this.executeTyped<TornItemsResponse>("items", options, "TornItemsResponse", false);
  }
  /** Typed helper for `torn.itembonuses` (Public key). Without ids it lists every weapon and armor bonus. */
  async itembonuses(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornItemBonusesResponse> {
    return this.executeTyped<TornItemBonusesResponse>("itembonuses", options, "TornItemBonusesResponse", false);
  }
  async honors(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornHonorsResponse> {
    return this.executeTyped<TornHonorsResponse>("honors", options, "TornHonorsResponse", false);
  }
  async medals(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornMedalsResponse> {
    return this.executeTyped<TornMedalsResponse>("medals", options, "TornMedalsResponse", false);
  }
  async logcategories(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornLogCategoriesResponse> {
    return this.executeTyped<TornLogCategoriesResponse>("logcategories", options, "TornLogCategoriesResponse", false);
  }
  async logtypes(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornLogTypesResponse> {
    return this.executeTyped<TornLogTypesResponse>("logtypes", options, "TornLogTypesResponse", false);
  }
  async merits(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornMeritsResponse> {
    return this.executeTyped<TornMeritsResponse>("merits", options, "TornMeritsResponse", false);
  }
  async itemammo(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornItemAmmoResponse> {
    return this.executeTyped<TornItemAmmoResponse>("itemammo", options, "TornItemAmmoResponse", false);
  }
  async itemmods(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornItemModsResponse> {
    return this.executeTyped<TornItemModsResponse>("itemmods", options, "TornItemModsResponse", false);
  }
  async properties(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornProperties> {
    return this.executeTyped<TornProperties>("properties", options, "TornProperties", false);
  }
  async stocks(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornStocksBundle> {
    options = this.options(options); this.validateStockOptions(options, false);
    return this.executeTyped<TornStocksBundle>("stocks", options, "TornStocksBundle", true);
  }
  async stock(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornStockBundle> {
    options = this.options(options); this.validateStockOptions(options, true);
    return this.executeTyped<TornStockBundle>("stocks", options, "TornStockBundle", true);
  }
  async bounties(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornBountiesResponse> {
    return this.executeTyped<TornBountiesResponse>("bounties", options, "TornBountiesResponse", false);
  }
  async bank(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornBankResponse> {
    return this.executeTyped<TornBankResponse>("bank", options, "TornBankResponse", false);
  }
  async attacklog(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<AttackLogResponse> {
    return this.executeTyped<AttackLogResponse>("attacklog", options, "AttackLogResponse", false);
  }
  async cards(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornCardsResponse> {
    return this.executeTyped<TornCardsResponse>("cards", options, "TornCardsResponse", false);
  }
  async cityshops(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornCityShopsResponse> {
    return this.executeTyped<TornCityShopsResponse>("cityshops", options, "TornCityShopsResponse", false);
  }
  async companies(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornCompaniesResponse> {
    return this.executeTyped<TornCompaniesResponse>("companies", options, "TornCompaniesResponse", false);
  }
  async gyms(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornGymsResponse> {
    return this.executeTyped<TornGymsResponse>("gyms", options, "TornGymsResponse", false);
  }
  async itemstats(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornItemStatsResponse> {
    return this.executeTyped<TornItemStatsResponse>("itemstats", options, "TornItemStatsResponse", false);
  }
  async itemdetails(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornItemDetailsResponse> {
    return this.executeTyped<TornItemDetailsResponse>("itemdetails", options, "TornItemDetailsResponse", false);
  }
  async pawnshop(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornPawnshopBundle> {
    return this.executeTyped<TornPawnshopBundle>("pawnshop", options, "TornPawnshopBundle", true);
  }
  async pokertables(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornPokerTablesResponse> {
    return this.executeTyped<TornPokerTablesResponse>("pokertables", options, "TornPokerTablesResponse", false);
  }
  async lookup(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornLookupResponse> {
    return this.executeTyped<TornLookupResponse>("lookup", options, "TornLookupResponse", false);
  }
  async timestamp(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TimestampResponse> {
    return this.executeTyped<TimestampResponse>("timestamp", options, "TimestampResponse", false);
  }
  async competition(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornCompetitionBundle> {
    return this.executeTyped<TornCompetitionBundle>("competition", options, "TornCompetitionBundle", true);
  }
  async crimes(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornCrimesResponse> {
    return this.executeTyped<TornCrimesResponse>("crimes", options, "TornCrimesResponse", false);
  }
  async education(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornEducationResponse> {
    return this.executeTyped<TornEducationResponse>("education", options, "TornEducationResponse", false);
  }
  async elimination(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornEliminationTeamsResponse> {
    return this.executeTyped<TornEliminationTeamsResponse>("elimination", options, "TornEliminationTeamsResponse", false);
  }
  async eliminationteam(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornEliminationTeamPlayersResponse> {
    return this.executeTyped<TornEliminationTeamPlayersResponse>("eliminationteam", options, "TornEliminationTeamPlayersResponse", false);
  }
  async factionhof(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornFactionHofResponse> {
    return this.executeTyped<TornFactionHofResponse>("factionhof", options, "TornFactionHofResponse", false);
  }
  async factiontree(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornFactionTreeResponse> {
    return this.executeTyped<TornFactionTreeResponse>("factiontree", options, "TornFactionTreeResponse", false);
  }
  async hof(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornHofResponse> {
    return this.executeTyped<TornHofResponse>("hof", options, "TornHofResponse", false);
  }
  async organisedcrimes(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornOrganisedCrimesBundle> {
    return this.executeTyped<TornOrganisedCrimesBundle>("organisedcrimes", options, "TornOrganisedCrimesBundle", true);
  }
  async organizedcrimes(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornOrganizedCrimeResponse> {
    return this.executeTyped<TornOrganizedCrimeResponse>("organizedcrimes", options, "TornOrganizedCrimeResponse", false);
  }
  async rockpaperscissors(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornRockPaperScissorsResponse> {
    return this.executeTyped<TornRockPaperScissorsResponse>("rockpaperscissors", options, "TornRockPaperScissorsResponse", false);
  }
  async searchforcash(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornSearchForCashResponse> {
    return this.executeTyped<TornSearchForCashResponse>("searchforcash", options, "TornSearchForCashResponse", false);
  }
  async shoplifting(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornShopliftingResponse> {
    return this.executeTyped<TornShopliftingResponse>("shoplifting", options, "TornShopliftingResponse", false);
  }
  async stats(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornCityStatsResponse> {
    return this.executeTyped<TornCityStatsResponse>("stats", options, "TornCityStatsResponse", false);
  }
  async subcrimes(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornSubcrimesResponse> {
    return this.executeTyped<TornSubcrimesResponse>("subcrimes", options, "TornSubcrimesResponse", false);
  }
  async territory(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<TornTerritoriesResponse> {
    return this.executeTyped<TornTerritoriesResponse>("territory", options, "TornTerritoriesResponse", false);
  }
  museumRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("museum", options); }
  meritsRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("merits", options); }
  medalsRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("medals", options); }
  organisedcrimesRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("organisedcrimes", options); }
  pawnshopRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("pawnshop", options); }
  organizedcrimesRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("organizedcrimes", options); }
  itemstatsRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("itemstats", options); }
  itemsRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("items", options); }
  logcategoriesRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("logcategories", options); }
  lookupRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("lookup", options); }
  logtypesRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("logtypes", options); }
  stocksRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("stocks", options); }
  statsRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("stats", options); }
  subcrimesRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("subcrimes", options); }
  timestampRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("timestamp", options); }
  territoryRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("territory", options); }
  propertiesRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("properties", options); }
  pokertablesRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("pokertables", options); }
  rockpaperscissorsRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("rockpaperscissors", options); }
  shopliftingRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("shoplifting", options); }
  searchforcashRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("searchforcash", options); }
  companiesRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("companies", options); }
  cityshopsRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("cityshops", options); }
  competitionRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("competition", options); }
  educationRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("education", options); }
  crimesRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("crimes", options); }
  bankRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("bank", options); }
  attacklogRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("attacklog", options); }
  bountiesRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("bounties", options); }
  cardsRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("cards", options); }
  calendarRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("calendar", options); }
  itembonusesRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("itembonuses", options); }
  honorsRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("honors", options); }
  hofRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("hof", options); }
  itemammoRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("itemammo", options); }
  itemmodsRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("itemmods", options); }
  itemdetailsRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("itemdetails", options); }
  eliminationteamRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("eliminationteam", options); }
  eliminationRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("elimination", options); }
  factionhofRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("factionhof", options); }
  gymsRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("gyms", options); }
  factiontreeRaw(options: OptionsOrId<TornOptions> = new TornOptions()): Promise<RawSelectionBundle> { return this.rawSelection("factiontree", options); }
}
