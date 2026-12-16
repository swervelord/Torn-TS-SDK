import {
  ValidationError2,
  isJsonObject2,
  operationDefinitions2,
  executeOperation
} from "./index-7ds6fgve.js";

// src/generated/access-levels.ts
var accessLevelOrder2 = ["public", "minimal", "limited", "full", "custom"];
var operationAccessLevels2 = { getChainReport: "public", getCompaniesList: "public", getCompaniesSearch: "public", getCompaniesSnapshot: "public", getCompanyEmployees: "public", getCompanyGeneric: "public", getCompanyLookup: "public", getCompanyProfile: "public", getCompanyTimestamp: "public", getFactionBasicInformation: "public", getFactionChain: "public", getFactionCompletedChains: "public", getFactionGeneric: "public", getFactionHoF: "public", getFactionLookup: "public", getFactionMembers: "public", getFactionRackets: "public", getFactionRaidsHistory: "public", getFactionRankedWarsHistory: "public", getFactionSearch: "public", getFactionsSnapshot: "public", getFactionTerritory: "public", getFactionTerritoryWarsHistory: "public", getFactionTimestamp: "public", getFactionWars: "public", getForumAllThreads: "public", getForumCategories: "public", getForumGeneric: "public", getForumLookup: "public", getForumThread: "public", getForumThreadPosts: "public", getForumThreads: "public", getForumTimestamp: "public", getKeyGeneric: "public", getKeyInfo: "public", getKeyLog: "public", getMarketAuctionHouse: "public", getMarketAuctionHouseItem: "public", getMarketAuctionHouseListing: "public", getMarketBazaar: "public", getMarketBazaarItem: "public", getMarketGeneric: "public", getMarketItemHistory: "public", getMarketItemMarketItem: "public", getMarketLookup: "public", getMarketPoints: "public", getMarketPointsHistory: "public", getMarketProperties: "public", getMarketPropertiesRental: "public", getMarketTimestamp: "public", getMyAmmo: "minimal", getMyAttacks: "limited", getMyAttacksSimplified: "limited", getMyAuctionHouseListings: "limited", getMyAvailableOrganizedCrimes: "minimal", getMyBars: "minimal", getMyBasicInformation: "public", getMyBattlestats: "limited", getMyBazaar: "limited", getMyBloodType: "minimal", getMyBounties: "public", getMyCalendarTime: "minimal", getMyCasinoStreak: "limited", getMyCompanyApplications: "limited", getMyCompanyEmployees: "public", getMyCompanyIncomeChart: "limited", getMyCompanyNews: "limited", getMyCompanyProfile: "public", getMyCompanyStock: "limited", getMyCompetitionInfo: "public", getMyContactsList: "limited", getMyCooldowns: "minimal", getMyCrimes: "minimal", getMyCriminalRecord: "public", getMyDetailedTrade: "limited", getMyDiscord: "public", getMyDisplayCase: "public", getMyEducation: "minimal", getMyEnlistedCars: "minimal", getMyEquipment: "minimal", getMyEvents: "limited", getMyFaction: "public", getMyFactionApplications: "minimal", getMyFactionAttacks: "limited", getMyFactionAttacksSimplified: "limited", getMyFactionBalance: "limited", getMyFactionBasicInformation: "public", getMyFactionChain: "public", getMyFactionCompletedChains: "public", getMyFactionContributors: "limited", getMyFactionCrimeExp: "minimal", getMyFactionHeadlines: "minimal", getMyFactionHoF: "public", getMyFactionInventory: "limited", getMyFactionLatestChainReport: "public", getMyFactionMembers: "public", getMyFactionNews: "minimal", getMyFactionOrganizedCrime: "minimal", getMyFactionOrganizedCrimeHistory: "limited", getMyFactionOrganizedCrimes: "minimal", getMyFactionPositions: "minimal", getMyFactionRaidsHistory: "public", getMyFactionRankedWarsHistory: "public", getMyFactionReports: "limited", getMyFactionRevives: "minimal", getMyFactionRevivesSimplified: "minimal", getMyFactionStats: "minimal", getMyFactionTerritory: "public", getMyFactionTerritoryWarsHistory: "public", getMyFactionUpgrades: "minimal", getMyFactionWars: "public", getMyForumFeed: "minimal", getMyForumFriendsUpdates: "minimal", getMyForumPosts: "public", getMyForumSubscribedThreads: "minimal", getMyForumThreads: "public", getMyGym: "minimal", getMyHalloween: "minimal", getMyHoF: "public", getMyHonors: "minimal", getMyIcons: "public", getMyInventory: "minimal", getMyItemMarketListings: "limited", getMyItemModsInformation: "minimal", getMyJob: "public", getMyJobPoints: "minimal", getMyJobRanks: "minimal", getMyLogs: "full", getMyMedals: "public", getMyMerits: "minimal", getMyMessages: "limited", getMyMissions: "minimal", getMyMoney: "limited", getMyNetworth: "limited", getMyNewEvents: "limited", getMyNewMessages: "limited", getMyNotifications: "minimal", getMyOrganizedCrime: "minimal", getMyPerks: "minimal", getMyPersonalStats: "public", getMyPlayerLists: "limited", getMyProfile: "public", getMyProperties: "public", getMyProperty: "public", getMyRaces: "minimal", getMyRacingRecords: "minimal", getMyReferrals: "minimal", getMyRefills: "minimal", getMyReports: "limited", getMyRevives: "minimal", getMyRevivesSimplified: "minimal", getMySkills: "minimal", getMyStocks: "limited", getMyTrades: "limited", getMyTravelInformation: "minimal", getMyTravelInventory: "limited", getMyVirusCodingInformation: "minimal", getMyWeaponExp: "minimal", getMyWorkstats: "minimal", getProperty: "public", getPropertyGeneric: "public", getPropertyLookup: "public", getPropertyTimestamp: "public", getRacingCars: "public", getRacingCarUpgrades: "public", getRacingGeneric: "public", getRacingLookup: "public", getRacingRaceDetails: "public", getRacingRaces: "public", getRacingTimestamp: "public", getRacingTrackRecords: "public", getRacingTracks: "public", getRaidReport: "public", getRankedWarReport: "public", getSpecificTornStock: "public", getTerritoryOwnership: "public", getTerritoryWarReport: "public", getTornAttackLog: "public", getTornBank: "public", getTornBounties: "public", getTornCalendar: "public", getTornCards: "public", getTornCityShops: "public", getTornCityShopSpecific: "public", getTornCityStats: "public", getTornCompanies: "public", getTornCompaniesSpecific: "public", getTornCrimes: "public", getTornEducation: "public", getTornElimination: "public", getTornEliminationTeam: "public", getTornFactionHoF: "public", getTornFactionTree: "public", getTornGeneric: "public", getTornGyms: "public", getTornHalloween: "public", getTornHeadlines: "public", getTornHoF: "public", getTornHonors: "public", getTornHonorsSpecific: "public", getTornItemAmmo: "public", getTornItemBonuses: "public", getTornItemBonusesSpecific: "public", getTornItemDetails: "public", getTornItemMods: "public", getTornItems: "public", getTornItemsSpecific: "public", getTornItemStats: "public", getTornLogCategories: "public", getTornLogTypes: "public", getTornLogTypesSpecific: "public", getTornLookup: "public", getTornMedals: "public", getTornMedalsSpecific: "public", getTornMerits: "public", getTornMuseum: "public", getTornOrganizedCrimes: "public", getTornPokerTables: "public", getTornProperties: "public", getTornRankedWarTemplates: "public", getTornRps: "public", getTornSearchForCash: "public", getTornShoplifting: "public", getTornStocks: "public", getTornSubcrimes: "public", getTornTerritory: "public", getTornTimestamp: "public", getUserBasicInformation: "public", getUserBounties: "public", getUserCompetitionInfo: "public", getUserCriminalRecord: "public", getUserDiscord: "public", getUserDisplayCase: "public", getUserFaction: "public", getUserForumPosts: "public", getUserForumThreads: "public", getUserGeneric: "public", getUserHoF: "public", getUserIcons: "public", getUserJob: "public", getUserLookup: "public", getUserMedals: "public", getUserPersonalStats: "public", getUserProfile: "public", getUserProperties: "public", getUserProperty: "public", getUsersSearch: "public", getUsersSnapshot: "public", getUserTimestamp: "public", getWarfare: "public", getWarfareChains: "public", getWarfareDirtyBombs: "public", getWarfareRaids: "public", getWarfareRankedWars: "public", getWarfareTerritoryWars: "public", searchForumPosts: "public" };
var selectionAccessLevels2 = { company: { applications: "limited", companies: "public", employees: "public", incomechart: "limited", lookup: "public", news: "limited", profile: "public", search: "public", snapshot: "public", stock: "limited", timestamp: "public" }, faction: { applications: "minimal", attacks: "limited", attacksfull: "limited", balance: "limited", basic: "public", chain: "public", chainreport: "public", chains: "public", contributors: "limited", crime: "minimal", crimeexp: "minimal", crimes: "minimal", dirtbombs: "public", dirtybombs: "public", headlines: "minimal", hof: "public", inventory: "limited", lookup: "public", members: "public", news: "minimal", ochistory: "limited", positions: "minimal", rackets: "public", raidreport: "public", raids: "public", rankedwarreport: "public", rankedwars: "public", reports: "limited", revives: "minimal", revivesfull: "minimal", search: "public", snapshot: "public", stats: "minimal", territory: "public", territoryownership: "public", territorywarreport: "public", territorywars: "public", timestamp: "public", upgrades: "minimal", warfare: "public", warfarechains: "public", warfareraids: "public", warfareranked: "public", warfareterritory: "public", wars: "public" }, forum: { categories: "public", lookup: "public", posts: "public", search: "public", thread: "public", threads: "public", timestamp: "public" }, key: { info: "public", log: "public" }, market: { auctionhouse: "public", auctionhouselisting: "public", bazaar: "public", itemhistory: "public", itemmarket: "public", lookup: "public", pointshistory: "public", pointsmarket: "public", properties: "public", rentals: "public", timestamp: "public" }, property: { lookup: "public", property: "public", timestamp: "public" }, racing: { cars: "public", carupgrades: "public", lookup: "public", race: "public", races: "public", records: "public", timestamp: "public", tracks: "public" }, torn: { attacklog: "public", bank: "public", bounties: "public", calendar: "public", cards: "public", cityshops: "public", companies: "public", crimes: "public", education: "public", elimination: "public", eliminationteam: "public", factionhof: "public", factiontree: "public", gyms: "public", halloween: "public", headlines: "public", hof: "public", honors: "public", itemammo: "public", itembonuses: "public", itemdetails: "public", itemmods: "public", items: "public", itemstats: "public", logcategories: "public", logtypes: "public", lookup: "public", medals: "public", merits: "public", museum: "public", organizedcrimes: "public", pokertables: "public", properties: "public", rankedwartemplates: "public", rockpaperscissors: "public", searchforcash: "public", shoplifting: "public", stats: "public", stocks: "public", subcrimes: "public", territory: "public", timestamp: "public" }, user: { ammo: "minimal", attacks: "limited", attacksfull: "limited", auctionhouse: "limited", bars: "minimal", basic: "public", battlestats: "limited", bazaar: "limited", bloodtype: "minimal", bounties: "public", calendar: "minimal", casino: "limited", competition: "public", cooldowns: "minimal", crimes: "minimal", criminalrecord: "public", discord: "public", display: "public", education: "minimal", enlistedcars: "minimal", equipment: "minimal", events: "limited", faction: "public", forumfeed: "minimal", forumfriends: "minimal", forumposts: "public", forumsubscribedthreads: "minimal", forumthreads: "public", gym: "minimal", halloween: "minimal", hof: "public", honors: "minimal", icons: "public", inventory: "minimal", itemmarket: "limited", itemmod: "minimal", itemmods: "minimal", job: "public", jobpoints: "minimal", jobranks: "minimal", list: "limited", log: "full", lookup: "public", medals: "public", merits: "minimal", messages: "limited", missions: "minimal", money: "limited", networth: "limited", newevents: "limited", newmessages: "limited", notifications: "minimal", organizedcrime: "minimal", organizedcrimes: "minimal", perks: "minimal", personalstats: "public", playerlists: "limited", profile: "public", properties: "public", property: "public", races: "minimal", racingrecords: "minimal", referrals: "minimal", refills: "minimal", reports: "limited", revives: "minimal", revivesfull: "minimal", search: "public", skills: "minimal", snapshot: "public", stocks: "limited", timestamp: "public", trade: "limited", trades: "limited", travel: "minimal", travelinventory: "limited", virus: "minimal", weaponexp: "minimal", workstats: "minimal" } };
function accessLevelSatisfies2(have, need) {
  if (have === "custom" || need === "custom")
    return true;
  return accessLevelOrder2.indexOf(have) >= accessLevelOrder2.indexOf(need);
}

// src/pagination.ts
function requestFromLink2(link, baseUrlV2, template) {
  let url, base;
  try {
    url = new URL(link);
    base = new URL(baseUrlV2);
  } catch {
    throw new ValidationError2("pagination link is not an absolute URL", { link: "[unparseable]" });
  }
  const basePath = base.pathname.replace(/\/+$/, "");
  if (url.protocol !== base.protocol || url.host !== base.host || !(url.pathname === basePath || url.pathname.startsWith(`${basePath}/`)))
    throw new ValidationError2(`pagination link points outside ${base.origin}${basePath}; refusing to follow it`, { host: url.host });
  const query = {};
  for (const [name, value] of url.searchParams)
    if (name !== "key")
      query[name] = value;
  return { ...template, path: url.pathname.slice(basePath.length) || "/", query, fallbackSplit: [], strategy: "direct-endpoint", apiVersion: "v2" };
}
function pageLink2(page, direction = "next") {
  if (!isJsonObject2(page) || !isJsonObject2(page._metadata) || !isJsonObject2(page._metadata.links))
    return;
  const link = page._metadata.links[direction];
  return typeof link === "string" && link ? link : undefined;
}
function pageItems2(page, field) {
  if (!isJsonObject2(page))
    return [];
  if (field !== undefined) {
    const value = page[field];
    return Array.isArray(value) ? value : [];
  }
  const members = Object.entries(page).filter(([name]) => name !== "_metadata");
  const arrays = members.filter(([, value]) => Array.isArray(value));
  if (arrays.length === 1)
    return arrays[0][1];
  if (arrays.length || members.length !== 1)
    return [];
  const wrapper = members[0][1];
  return isJsonObject2(wrapper) && Array.isArray(wrapper.items) ? wrapper.items : [];
}
function itemsAtPaths2(page, paths) {
  for (const path of paths) {
    let current = page;
    for (const key of path)
      current = isJsonObject2(current) ? current[key] : undefined;
    if (Array.isArray(current))
      return current;
  }
  return [];
}

class OperationPager2 {
  client;
  operationId;
  params;
  options;
  definition;
  constructor(client, operationId, params = {}, options = {}) {
    this.client = client;
    this.operationId = operationId;
    this.params = params;
    this.options = options;
    const definition = operationDefinitions2[operationId];
    if (!definition)
      throw new ValidationError2(`Unknown operation '${operationId}'`);
    if (!definition.paginated || !definition.pagination)
      throw new ValidationError2(`operation '${operationId}' is not paginated (its response has no _metadata.links)`);
    this.definition = definition;
  }
  get itemPaths() {
    return this.definition.pagination.items;
  }
  pages() {
    return this.client.paginateOperation(this.operationId, this.params, this.options);
  }
  [Symbol.asyncIterator]() {
    return this.pages();
  }
  async* items() {
    const limit = this.options.limit;
    if (limit !== undefined && (!Number.isSafeInteger(limit) || limit < 0))
      throw new ValidationError2("limit must be a non-negative safe integer");
    let count = 0;
    if (limit === 0)
      return;
    for await (const page of this.pages())
      for (const item of itemsAtPaths2(page.data, this.itemPaths)) {
        yield item;
        if (limit !== undefined && ++count >= limit)
          return;
      }
  }
  async collect() {
    const out = [];
    for await (const item of this.items())
      out.push(item);
    return out;
  }
}

// src/generated/pagers.ts
class Pagers2 {
  client;
  constructor(client) {
    this.client = client;
  }
  getCompanyGeneric(params = {}, options = {}) {
    return new OperationPager2(this.client, "getCompanyGeneric", params, options);
  }
  getCompaniesList(params, options = {}) {
    return new OperationPager2(this.client, "getCompaniesList", params, options);
  }
  getMyCompanyNews(params, options = {}) {
    return new OperationPager2(this.client, "getMyCompanyNews", params, options);
  }
  getCompaniesSearch(params = {}, options = {}) {
    return new OperationPager2(this.client, "getCompaniesSearch", params, options);
  }
  getFactionGeneric(params = {}, options = {}) {
    return new OperationPager2(this.client, "getFactionGeneric", params, options);
  }
  getFactionCompletedChains(params, options = {}) {
    return new OperationPager2(this.client, "getFactionCompletedChains", params, options);
  }
  getFactionRaidsHistory(params, options = {}) {
    return new OperationPager2(this.client, "getFactionRaidsHistory", params, options);
  }
  getFactionRankedWarsHistory(params, options = {}) {
    return new OperationPager2(this.client, "getFactionRankedWarsHistory", params, options);
  }
  getMyFactionAttacks(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMyFactionAttacks", params, options);
  }
  getMyFactionAttacksSimplified(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMyFactionAttacksSimplified", params, options);
  }
  getMyFactionCompletedChains(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMyFactionCompletedChains", params, options);
  }
  getMyFactionOrganizedCrimes(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMyFactionOrganizedCrimes", params, options);
  }
  getMyFactionInventory(params, options = {}) {
    return new OperationPager2(this.client, "getMyFactionInventory", params, options);
  }
  getMyFactionNews(params, options = {}) {
    return new OperationPager2(this.client, "getMyFactionNews", params, options);
  }
  getMyFactionRaidsHistory(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMyFactionRaidsHistory", params, options);
  }
  getMyFactionRankedWarsHistory(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMyFactionRankedWarsHistory", params, options);
  }
  getMyFactionReports(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMyFactionReports", params, options);
  }
  getMyFactionRevives(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMyFactionRevives", params, options);
  }
  getMyFactionRevivesSimplified(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMyFactionRevivesSimplified", params, options);
  }
  getFactionSearch(params = {}, options = {}) {
    return new OperationPager2(this.client, "getFactionSearch", params, options);
  }
  getWarfare(params, options = {}) {
    return new OperationPager2(this.client, "getWarfare", params, options);
  }
  getWarfareChains(params, options = {}) {
    return new OperationPager2(this.client, "getWarfareChains", params, options);
  }
  getWarfareRaids(params = {}, options = {}) {
    return new OperationPager2(this.client, "getWarfareRaids", params, options);
  }
  getWarfareRankedWars(params = {}, options = {}) {
    return new OperationPager2(this.client, "getWarfareRankedWars", params, options);
  }
  getWarfareTerritoryWars(params = {}, options = {}) {
    return new OperationPager2(this.client, "getWarfareTerritoryWars", params, options);
  }
  getForumGeneric(params = {}, options = {}) {
    return new OperationPager2(this.client, "getForumGeneric", params, options);
  }
  getForumThreads(params, options = {}) {
    return new OperationPager2(this.client, "getForumThreads", params, options);
  }
  getForumThreadPosts(params, options = {}) {
    return new OperationPager2(this.client, "getForumThreadPosts", params, options);
  }
  searchForumPosts(params = {}, options = {}) {
    return new OperationPager2(this.client, "searchForumPosts", params, options);
  }
  getForumAllThreads(params = {}, options = {}) {
    return new OperationPager2(this.client, "getForumAllThreads", params, options);
  }
  getMarketGeneric(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMarketGeneric", params, options);
  }
  getMarketAuctionHouseItem(params, options = {}) {
    return new OperationPager2(this.client, "getMarketAuctionHouseItem", params, options);
  }
  getMarketItemHistory(params, options = {}) {
    return new OperationPager2(this.client, "getMarketItemHistory", params, options);
  }
  getMarketItemMarketItem(params, options = {}) {
    return new OperationPager2(this.client, "getMarketItemMarketItem", params, options);
  }
  getMarketProperties(params, options = {}) {
    return new OperationPager2(this.client, "getMarketProperties", params, options);
  }
  getMarketPropertiesRental(params, options = {}) {
    return new OperationPager2(this.client, "getMarketPropertiesRental", params, options);
  }
  getMarketAuctionHouse(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMarketAuctionHouse", params, options);
  }
  getMarketPointsHistory(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMarketPointsHistory", params, options);
  }
  getRacingGeneric(params = {}, options = {}) {
    return new OperationPager2(this.client, "getRacingGeneric", params, options);
  }
  getRacingRaces(params = {}, options = {}) {
    return new OperationPager2(this.client, "getRacingRaces", params, options);
  }
  getTornGeneric(params = {}, options = {}) {
    return new OperationPager2(this.client, "getTornGeneric", params, options);
  }
  getTornEliminationTeam(params, options = {}) {
    return new OperationPager2(this.client, "getTornEliminationTeam", params, options);
  }
  getTornAttackLog(params, options = {}) {
    return new OperationPager2(this.client, "getTornAttackLog", params, options);
  }
  getTornBounties(params = {}, options = {}) {
    return new OperationPager2(this.client, "getTornBounties", params, options);
  }
  getTornFactionHoF(params, options = {}) {
    return new OperationPager2(this.client, "getTornFactionHoF", params, options);
  }
  getTornHoF(params, options = {}) {
    return new OperationPager2(this.client, "getTornHoF", params, options);
  }
  getTornTerritory(params = {}, options = {}) {
    return new OperationPager2(this.client, "getTornTerritory", params, options);
  }
  getUserGeneric(params = {}, options = {}) {
    return new OperationPager2(this.client, "getUserGeneric", params, options);
  }
  getUserDisplayCase(params, options = {}) {
    return new OperationPager2(this.client, "getUserDisplayCase", params, options);
  }
  getUserForumPosts(params, options = {}) {
    return new OperationPager2(this.client, "getUserForumPosts", params, options);
  }
  getUserForumThreads(params, options = {}) {
    return new OperationPager2(this.client, "getUserForumThreads", params, options);
  }
  getUserProperties(params, options = {}) {
    return new OperationPager2(this.client, "getUserProperties", params, options);
  }
  getMyAttacks(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMyAttacks", params, options);
  }
  getMyAttacksSimplified(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMyAttacksSimplified", params, options);
  }
  getMyAuctionHouseListings(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMyAuctionHouseListings", params, options);
  }
  getMyBazaar(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMyBazaar", params, options);
  }
  getMyDisplayCase(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMyDisplayCase", params, options);
  }
  getMyEvents(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMyEvents", params, options);
  }
  getMyForumPosts(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMyForumPosts", params, options);
  }
  getMyForumThreads(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMyForumThreads", params, options);
  }
  getMyInventory(params, options = {}) {
    return new OperationPager2(this.client, "getMyInventory", params, options);
  }
  getMyItemMarketListings(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMyItemMarketListings", params, options);
  }
  getMyContactsList(params, options = {}) {
    return new OperationPager2(this.client, "getMyContactsList", params, options);
  }
  getMyLogs(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMyLogs", params, options);
  }
  getMyMessages(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMyMessages", params, options);
  }
  getMyPlayerLists(params, options = {}) {
    return new OperationPager2(this.client, "getMyPlayerLists", params, options);
  }
  getMyProperties(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMyProperties", params, options);
  }
  getMyRaces(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMyRaces", params, options);
  }
  getMyReferrals(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMyReferrals", params, options);
  }
  getMyReports(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMyReports", params, options);
  }
  getMyRevives(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMyRevives", params, options);
  }
  getMyRevivesSimplified(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMyRevivesSimplified", params, options);
  }
  getUsersSearch(params = {}, options = {}) {
    return new OperationPager2(this.client, "getUsersSearch", params, options);
  }
  getMyTrades(params = {}, options = {}) {
    return new OperationPager2(this.client, "getMyTrades", params, options);
  }
}
var paginatedOperationIds2 = ["getCompanyGeneric", "getCompaniesList", "getMyCompanyNews", "getCompaniesSearch", "getFactionGeneric", "getFactionCompletedChains", "getFactionRaidsHistory", "getFactionRankedWarsHistory", "getMyFactionAttacks", "getMyFactionAttacksSimplified", "getMyFactionCompletedChains", "getMyFactionOrganizedCrimes", "getMyFactionInventory", "getMyFactionNews", "getMyFactionRaidsHistory", "getMyFactionRankedWarsHistory", "getMyFactionReports", "getMyFactionRevives", "getMyFactionRevivesSimplified", "getFactionSearch", "getWarfare", "getWarfareChains", "getWarfareRaids", "getWarfareRankedWars", "getWarfareTerritoryWars", "getForumGeneric", "getForumThreads", "getForumThreadPosts", "searchForumPosts", "getForumAllThreads", "getMarketGeneric", "getMarketAuctionHouseItem", "getMarketItemHistory", "getMarketItemMarketItem", "getMarketProperties", "getMarketPropertiesRental", "getMarketAuctionHouse", "getMarketPointsHistory", "getRacingGeneric", "getRacingRaces", "getTornGeneric", "getTornEliminationTeam", "getTornAttackLog", "getTornBounties", "getTornFactionHoF", "getTornHoF", "getTornTerritory", "getUserGeneric", "getUserDisplayCase", "getUserForumPosts", "getUserForumThreads", "getUserProperties", "getMyAttacks", "getMyAttacksSimplified", "getMyAuctionHouseListings", "getMyBazaar", "getMyDisplayCase", "getMyEvents", "getMyForumPosts", "getMyForumThreads", "getMyInventory", "getMyItemMarketListings", "getMyContactsList", "getMyLogs", "getMyMessages", "getMyPlayerLists", "getMyProperties", "getMyRaces", "getMyReferrals", "getMyReports", "getMyRevives", "getMyRevivesSimplified", "getUsersSearch", "getMyTrades"];

// src/generated/operations.ts
class OpenApi2 {
  client;
  constructor(client) {
    this.client = client;
  }
  getCompanyGeneric(params = {}, options) {
    return executeOperation(this.client, "getCompanyGeneric", params, options);
  }
  getCompanyEmployees(params, options) {
    return executeOperation(this.client, "getCompanyEmployees", params, options);
  }
  getCompanyProfile(params, options) {
    return executeOperation(this.client, "getCompanyProfile", params, options);
  }
  getCompaniesList(params, options) {
    return executeOperation(this.client, "getCompaniesList", params, options);
  }
  getMyCompanyApplications(params = {}, options) {
    return executeOperation(this.client, "getMyCompanyApplications", params, options);
  }
  getMyCompanyEmployees(params = {}, options) {
    return executeOperation(this.client, "getMyCompanyEmployees", params, options);
  }
  getMyCompanyIncomeChart(params = {}, options) {
    return executeOperation(this.client, "getMyCompanyIncomeChart", params, options);
  }
  getCompanyLookup(params = {}, options) {
    return executeOperation(this.client, "getCompanyLookup", params, options);
  }
  getMyCompanyNews(params, options) {
    return executeOperation(this.client, "getMyCompanyNews", params, options);
  }
  getMyCompanyProfile(params = {}, options) {
    return executeOperation(this.client, "getMyCompanyProfile", params, options);
  }
  getCompaniesSearch(params = {}, options) {
    return executeOperation(this.client, "getCompaniesSearch", params, options);
  }
  getCompaniesSnapshot(params = {}, options) {
    return executeOperation(this.client, "getCompaniesSnapshot", params, options);
  }
  getMyCompanyStock(params = {}, options) {
    return executeOperation(this.client, "getMyCompanyStock", params, options);
  }
  getCompanyTimestamp(params = {}, options) {
    return executeOperation(this.client, "getCompanyTimestamp", params, options);
  }
  getFactionGeneric(params = {}, options) {
    return executeOperation(this.client, "getFactionGeneric", params, options);
  }
  getChainReport(params, options) {
    return executeOperation(this.client, "getChainReport", params, options);
  }
  getMyFactionOrganizedCrime(params, options) {
    return executeOperation(this.client, "getMyFactionOrganizedCrime", params, options);
  }
  getMyFactionOrganizedCrimeHistory(params, options) {
    return executeOperation(this.client, "getMyFactionOrganizedCrimeHistory", params, options);
  }
  getFactionBasicInformation(params, options) {
    return executeOperation(this.client, "getFactionBasicInformation", params, options);
  }
  getFactionChain(params, options) {
    return executeOperation(this.client, "getFactionChain", params, options);
  }
  getFactionCompletedChains(params, options) {
    return executeOperation(this.client, "getFactionCompletedChains", params, options);
  }
  getFactionHoF(params, options) {
    return executeOperation(this.client, "getFactionHoF", params, options);
  }
  getFactionMembers(params, options) {
    return executeOperation(this.client, "getFactionMembers", params, options);
  }
  getFactionRaidsHistory(params, options) {
    return executeOperation(this.client, "getFactionRaidsHistory", params, options);
  }
  getFactionRankedWarsHistory(params, options) {
    return executeOperation(this.client, "getFactionRankedWarsHistory", params, options);
  }
  getFactionTerritory(params, options) {
    return executeOperation(this.client, "getFactionTerritory", params, options);
  }
  getFactionTerritoryWarsHistory(params, options) {
    return executeOperation(this.client, "getFactionTerritoryWarsHistory", params, options);
  }
  getFactionWars(params, options) {
    return executeOperation(this.client, "getFactionWars", params, options);
  }
  getRaidReport(params, options) {
    return executeOperation(this.client, "getRaidReport", params, options);
  }
  getRankedWarReport(params, options) {
    return executeOperation(this.client, "getRankedWarReport", params, options);
  }
  getTerritoryWarReport(params, options) {
    return executeOperation(this.client, "getTerritoryWarReport", params, options);
  }
  getMyFactionApplications(params = {}, options) {
    return executeOperation(this.client, "getMyFactionApplications", params, options);
  }
  getMyFactionAttacks(params = {}, options) {
    return executeOperation(this.client, "getMyFactionAttacks", params, options);
  }
  getMyFactionAttacksSimplified(params = {}, options) {
    return executeOperation(this.client, "getMyFactionAttacksSimplified", params, options);
  }
  getMyFactionBalance(params = {}, options) {
    return executeOperation(this.client, "getMyFactionBalance", params, options);
  }
  getMyFactionBasicInformation(params = {}, options) {
    return executeOperation(this.client, "getMyFactionBasicInformation", params, options);
  }
  getMyFactionChain(params = {}, options) {
    return executeOperation(this.client, "getMyFactionChain", params, options);
  }
  getMyFactionLatestChainReport(params = {}, options) {
    return executeOperation(this.client, "getMyFactionLatestChainReport", params, options);
  }
  getMyFactionCompletedChains(params = {}, options) {
    return executeOperation(this.client, "getMyFactionCompletedChains", params, options);
  }
  getMyFactionContributors(params, options) {
    return executeOperation(this.client, "getMyFactionContributors", params, options);
  }
  getMyFactionCrimeExp(params = {}, options) {
    return executeOperation(this.client, "getMyFactionCrimeExp", params, options);
  }
  getMyFactionOrganizedCrimes(params = {}, options) {
    return executeOperation(this.client, "getMyFactionOrganizedCrimes", params, options);
  }
  getWarfareDirtyBombs(params = {}, options) {
    return executeOperation(this.client, "getWarfareDirtyBombs", params, options);
  }
  getMyFactionHeadlines(params = {}, options) {
    return executeOperation(this.client, "getMyFactionHeadlines", params, options);
  }
  getMyFactionHoF(params = {}, options) {
    return executeOperation(this.client, "getMyFactionHoF", params, options);
  }
  getMyFactionInventory(params, options) {
    return executeOperation(this.client, "getMyFactionInventory", params, options);
  }
  getFactionLookup(params = {}, options) {
    return executeOperation(this.client, "getFactionLookup", params, options);
  }
  getMyFactionMembers(params = {}, options) {
    return executeOperation(this.client, "getMyFactionMembers", params, options);
  }
  getMyFactionNews(params, options) {
    return executeOperation(this.client, "getMyFactionNews", params, options);
  }
  getMyFactionPositions(params = {}, options) {
    return executeOperation(this.client, "getMyFactionPositions", params, options);
  }
  getFactionRackets(params = {}, options) {
    return executeOperation(this.client, "getFactionRackets", params, options);
  }
  getMyFactionRaidsHistory(params = {}, options) {
    return executeOperation(this.client, "getMyFactionRaidsHistory", params, options);
  }
  getMyFactionRankedWarsHistory(params = {}, options) {
    return executeOperation(this.client, "getMyFactionRankedWarsHistory", params, options);
  }
  getMyFactionReports(params = {}, options) {
    return executeOperation(this.client, "getMyFactionReports", params, options);
  }
  getMyFactionRevives(params = {}, options) {
    return executeOperation(this.client, "getMyFactionRevives", params, options);
  }
  getMyFactionRevivesSimplified(params = {}, options) {
    return executeOperation(this.client, "getMyFactionRevivesSimplified", params, options);
  }
  getFactionSearch(params = {}, options) {
    return executeOperation(this.client, "getFactionSearch", params, options);
  }
  getFactionsSnapshot(params = {}, options) {
    return executeOperation(this.client, "getFactionsSnapshot", params, options);
  }
  getMyFactionStats(params = {}, options) {
    return executeOperation(this.client, "getMyFactionStats", params, options);
  }
  getMyFactionTerritory(params = {}, options) {
    return executeOperation(this.client, "getMyFactionTerritory", params, options);
  }
  getTerritoryOwnership(params = {}, options) {
    return executeOperation(this.client, "getTerritoryOwnership", params, options);
  }
  getMyFactionTerritoryWarsHistory(params = {}, options) {
    return executeOperation(this.client, "getMyFactionTerritoryWarsHistory", params, options);
  }
  getFactionTimestamp(params = {}, options) {
    return executeOperation(this.client, "getFactionTimestamp", params, options);
  }
  getMyFactionUpgrades(params = {}, options) {
    return executeOperation(this.client, "getMyFactionUpgrades", params, options);
  }
  getWarfare(params, options) {
    return executeOperation(this.client, "getWarfare", params, options);
  }
  getWarfareChains(params, options) {
    return executeOperation(this.client, "getWarfareChains", params, options);
  }
  getWarfareRaids(params = {}, options) {
    return executeOperation(this.client, "getWarfareRaids", params, options);
  }
  getWarfareRankedWars(params = {}, options) {
    return executeOperation(this.client, "getWarfareRankedWars", params, options);
  }
  getWarfareTerritoryWars(params = {}, options) {
    return executeOperation(this.client, "getWarfareTerritoryWars", params, options);
  }
  getMyFactionWars(params = {}, options) {
    return executeOperation(this.client, "getMyFactionWars", params, options);
  }
  getForumGeneric(params = {}, options) {
    return executeOperation(this.client, "getForumGeneric", params, options);
  }
  getForumThreads(params, options) {
    return executeOperation(this.client, "getForumThreads", params, options);
  }
  getForumThreadPosts(params, options) {
    return executeOperation(this.client, "getForumThreadPosts", params, options);
  }
  getForumThread(params, options) {
    return executeOperation(this.client, "getForumThread", params, options);
  }
  getForumCategories(params = {}, options) {
    return executeOperation(this.client, "getForumCategories", params, options);
  }
  getForumLookup(params = {}, options) {
    return executeOperation(this.client, "getForumLookup", params, options);
  }
  searchForumPosts(params = {}, options) {
    return executeOperation(this.client, "searchForumPosts", params, options);
  }
  getForumAllThreads(params = {}, options) {
    return executeOperation(this.client, "getForumAllThreads", params, options);
  }
  getForumTimestamp(params = {}, options) {
    return executeOperation(this.client, "getForumTimestamp", params, options);
  }
  getKeyGeneric(params = {}, options) {
    return executeOperation(this.client, "getKeyGeneric", params, options);
  }
  getKeyInfo(params = {}, options) {
    return executeOperation(this.client, "getKeyInfo", params, options);
  }
  getKeyLog(params = {}, options) {
    return executeOperation(this.client, "getKeyLog", params, options);
  }
  getMarketGeneric(params = {}, options) {
    return executeOperation(this.client, "getMarketGeneric", params, options);
  }
  getMarketAuctionHouseItem(params, options) {
    return executeOperation(this.client, "getMarketAuctionHouseItem", params, options);
  }
  getMarketAuctionHouseListing(params, options) {
    return executeOperation(this.client, "getMarketAuctionHouseListing", params, options);
  }
  getMarketBazaarItem(params, options) {
    return executeOperation(this.client, "getMarketBazaarItem", params, options);
  }
  getMarketItemHistory(params, options) {
    return executeOperation(this.client, "getMarketItemHistory", params, options);
  }
  getMarketItemMarketItem(params, options) {
    return executeOperation(this.client, "getMarketItemMarketItem", params, options);
  }
  getMarketProperties(params, options) {
    return executeOperation(this.client, "getMarketProperties", params, options);
  }
  getMarketPropertiesRental(params, options) {
    return executeOperation(this.client, "getMarketPropertiesRental", params, options);
  }
  getMarketAuctionHouse(params = {}, options) {
    return executeOperation(this.client, "getMarketAuctionHouse", params, options);
  }
  getMarketBazaar(params = {}, options) {
    return executeOperation(this.client, "getMarketBazaar", params, options);
  }
  getMarketLookup(params = {}, options) {
    return executeOperation(this.client, "getMarketLookup", params, options);
  }
  getMarketPointsHistory(params = {}, options) {
    return executeOperation(this.client, "getMarketPointsHistory", params, options);
  }
  getMarketPoints(params = {}, options) {
    return executeOperation(this.client, "getMarketPoints", params, options);
  }
  getMarketTimestamp(params = {}, options) {
    return executeOperation(this.client, "getMarketTimestamp", params, options);
  }
  getPropertyGeneric(params, options) {
    return executeOperation(this.client, "getPropertyGeneric", params, options);
  }
  getProperty(params, options) {
    return executeOperation(this.client, "getProperty", params, options);
  }
  getPropertyLookup(params = {}, options) {
    return executeOperation(this.client, "getPropertyLookup", params, options);
  }
  getPropertyTimestamp(params = {}, options) {
    return executeOperation(this.client, "getPropertyTimestamp", params, options);
  }
  getRacingGeneric(params = {}, options) {
    return executeOperation(this.client, "getRacingGeneric", params, options);
  }
  getRacingRaceDetails(params, options) {
    return executeOperation(this.client, "getRacingRaceDetails", params, options);
  }
  getRacingTrackRecords(params, options) {
    return executeOperation(this.client, "getRacingTrackRecords", params, options);
  }
  getRacingCars(params = {}, options) {
    return executeOperation(this.client, "getRacingCars", params, options);
  }
  getRacingCarUpgrades(params = {}, options) {
    return executeOperation(this.client, "getRacingCarUpgrades", params, options);
  }
  getRacingLookup(params = {}, options) {
    return executeOperation(this.client, "getRacingLookup", params, options);
  }
  getRacingRaces(params = {}, options) {
    return executeOperation(this.client, "getRacingRaces", params, options);
  }
  getRacingTimestamp(params = {}, options) {
    return executeOperation(this.client, "getRacingTimestamp", params, options);
  }
  getRacingTracks(params = {}, options) {
    return executeOperation(this.client, "getRacingTracks", params, options);
  }
  getTornGeneric(params = {}, options) {
    return executeOperation(this.client, "getTornGeneric", params, options);
  }
  getTornSubcrimes(params, options) {
    return executeOperation(this.client, "getTornSubcrimes", params, options);
  }
  getTornEliminationTeam(params, options) {
    return executeOperation(this.client, "getTornEliminationTeam", params, options);
  }
  getTornHonorsSpecific(params, options) {
    return executeOperation(this.client, "getTornHonorsSpecific", params, options);
  }
  getTornItemBonusesSpecific(params, options) {
    return executeOperation(this.client, "getTornItemBonusesSpecific", params, options);
  }
  getTornItemDetails(params, options) {
    return executeOperation(this.client, "getTornItemDetails", params, options);
  }
  getTornItemsSpecific(params, options) {
    return executeOperation(this.client, "getTornItemsSpecific", params, options);
  }
  getTornItemStats(params, options) {
    return executeOperation(this.client, "getTornItemStats", params, options);
  }
  getTornMedalsSpecific(params, options) {
    return executeOperation(this.client, "getTornMedalsSpecific", params, options);
  }
  getTornLogTypesSpecific(params, options) {
    return executeOperation(this.client, "getTornLogTypesSpecific", params, options);
  }
  getTornCityShopSpecific(params, options) {
    return executeOperation(this.client, "getTornCityShopSpecific", params, options);
  }
  getSpecificTornStock(params, options) {
    return executeOperation(this.client, "getSpecificTornStock", params, options);
  }
  getTornCompaniesSpecific(params, options) {
    return executeOperation(this.client, "getTornCompaniesSpecific", params, options);
  }
  getTornAttackLog(params, options) {
    return executeOperation(this.client, "getTornAttackLog", params, options);
  }
  getTornBank(params = {}, options) {
    return executeOperation(this.client, "getTornBank", params, options);
  }
  getTornBounties(params = {}, options) {
    return executeOperation(this.client, "getTornBounties", params, options);
  }
  getTornCalendar(params = {}, options) {
    return executeOperation(this.client, "getTornCalendar", params, options);
  }
  getTornCards(params = {}, options) {
    return executeOperation(this.client, "getTornCards", params, options);
  }
  getTornCityShops(params = {}, options) {
    return executeOperation(this.client, "getTornCityShops", params, options);
  }
  getTornCompanies(params = {}, options) {
    return executeOperation(this.client, "getTornCompanies", params, options);
  }
  getTornCrimes(params = {}, options) {
    return executeOperation(this.client, "getTornCrimes", params, options);
  }
  getTornEducation(params = {}, options) {
    return executeOperation(this.client, "getTornEducation", params, options);
  }
  getTornElimination(params = {}, options) {
    return executeOperation(this.client, "getTornElimination", params, options);
  }
  getTornFactionHoF(params, options) {
    return executeOperation(this.client, "getTornFactionHoF", params, options);
  }
  getTornFactionTree(params = {}, options) {
    return executeOperation(this.client, "getTornFactionTree", params, options);
  }
  getTornGyms(params = {}, options) {
    return executeOperation(this.client, "getTornGyms", params, options);
  }
  getTornHalloween(params = {}, options) {
    return executeOperation(this.client, "getTornHalloween", params, options);
  }
  getTornHeadlines(params = {}, options) {
    return executeOperation(this.client, "getTornHeadlines", params, options);
  }
  getTornHoF(params, options) {
    return executeOperation(this.client, "getTornHoF", params, options);
  }
  getTornHonors(params = {}, options) {
    return executeOperation(this.client, "getTornHonors", params, options);
  }
  getTornItemAmmo(params = {}, options) {
    return executeOperation(this.client, "getTornItemAmmo", params, options);
  }
  getTornItemBonuses(params = {}, options) {
    return executeOperation(this.client, "getTornItemBonuses", params, options);
  }
  getTornItemMods(params = {}, options) {
    return executeOperation(this.client, "getTornItemMods", params, options);
  }
  getTornItems(params = {}, options) {
    return executeOperation(this.client, "getTornItems", params, options);
  }
  getTornLogCategories(params = {}, options) {
    return executeOperation(this.client, "getTornLogCategories", params, options);
  }
  getTornLogTypes(params = {}, options) {
    return executeOperation(this.client, "getTornLogTypes", params, options);
  }
  getTornLookup(params = {}, options) {
    return executeOperation(this.client, "getTornLookup", params, options);
  }
  getTornMedals(params = {}, options) {
    return executeOperation(this.client, "getTornMedals", params, options);
  }
  getTornMerits(params = {}, options) {
    return executeOperation(this.client, "getTornMerits", params, options);
  }
  getTornMuseum(params = {}, options) {
    return executeOperation(this.client, "getTornMuseum", params, options);
  }
  getTornOrganizedCrimes(params = {}, options) {
    return executeOperation(this.client, "getTornOrganizedCrimes", params, options);
  }
  getTornPokerTables(params = {}, options) {
    return executeOperation(this.client, "getTornPokerTables", params, options);
  }
  getTornProperties(params = {}, options) {
    return executeOperation(this.client, "getTornProperties", params, options);
  }
  getTornRankedWarTemplates(params = {}, options) {
    return executeOperation(this.client, "getTornRankedWarTemplates", params, options);
  }
  getTornRps(params = {}, options) {
    return executeOperation(this.client, "getTornRps", params, options);
  }
  getTornSearchForCash(params = {}, options) {
    return executeOperation(this.client, "getTornSearchForCash", params, options);
  }
  getTornShoplifting(params = {}, options) {
    return executeOperation(this.client, "getTornShoplifting", params, options);
  }
  getTornCityStats(params = {}, options) {
    return executeOperation(this.client, "getTornCityStats", params, options);
  }
  getTornStocks(params = {}, options) {
    return executeOperation(this.client, "getTornStocks", params, options);
  }
  getTornTerritory(params = {}, options) {
    return executeOperation(this.client, "getTornTerritory", params, options);
  }
  getTornTimestamp(params = {}, options) {
    return executeOperation(this.client, "getTornTimestamp", params, options);
  }
  getUserGeneric(params = {}, options) {
    return executeOperation(this.client, "getUserGeneric", params, options);
  }
  getMyCrimes(params, options) {
    return executeOperation(this.client, "getMyCrimes", params, options);
  }
  getUserBasicInformation(params, options) {
    return executeOperation(this.client, "getUserBasicInformation", params, options);
  }
  getUserBounties(params, options) {
    return executeOperation(this.client, "getUserBounties", params, options);
  }
  getUserCompetitionInfo(params, options) {
    return executeOperation(this.client, "getUserCompetitionInfo", params, options);
  }
  getUserCriminalRecord(params, options) {
    return executeOperation(this.client, "getUserCriminalRecord", params, options);
  }
  getUserDiscord(params, options) {
    return executeOperation(this.client, "getUserDiscord", params, options);
  }
  getUserDisplayCase(params, options) {
    return executeOperation(this.client, "getUserDisplayCase", params, options);
  }
  getUserFaction(params, options) {
    return executeOperation(this.client, "getUserFaction", params, options);
  }
  getUserForumPosts(params, options) {
    return executeOperation(this.client, "getUserForumPosts", params, options);
  }
  getUserForumThreads(params, options) {
    return executeOperation(this.client, "getUserForumThreads", params, options);
  }
  getUserHoF(params, options) {
    return executeOperation(this.client, "getUserHoF", params, options);
  }
  getUserIcons(params, options) {
    return executeOperation(this.client, "getUserIcons", params, options);
  }
  getUserJob(params, options) {
    return executeOperation(this.client, "getUserJob", params, options);
  }
  getUserMedals(params, options) {
    return executeOperation(this.client, "getUserMedals", params, options);
  }
  getUserPersonalStats(params, options) {
    return executeOperation(this.client, "getUserPersonalStats", params, options);
  }
  getUserProfile(params, options) {
    return executeOperation(this.client, "getUserProfile", params, options);
  }
  getUserProperties(params, options) {
    return executeOperation(this.client, "getUserProperties", params, options);
  }
  getUserProperty(params, options) {
    return executeOperation(this.client, "getUserProperty", params, options);
  }
  getMyDetailedTrade(params, options) {
    return executeOperation(this.client, "getMyDetailedTrade", params, options);
  }
  getMyAmmo(params = {}, options) {
    return executeOperation(this.client, "getMyAmmo", params, options);
  }
  getMyAttacks(params = {}, options) {
    return executeOperation(this.client, "getMyAttacks", params, options);
  }
  getMyAttacksSimplified(params = {}, options) {
    return executeOperation(this.client, "getMyAttacksSimplified", params, options);
  }
  getMyAuctionHouseListings(params = {}, options) {
    return executeOperation(this.client, "getMyAuctionHouseListings", params, options);
  }
  getMyBars(params = {}, options) {
    return executeOperation(this.client, "getMyBars", params, options);
  }
  getMyBasicInformation(params = {}, options) {
    return executeOperation(this.client, "getMyBasicInformation", params, options);
  }
  getMyBattlestats(params = {}, options) {
    return executeOperation(this.client, "getMyBattlestats", params, options);
  }
  getMyBazaar(params = {}, options) {
    return executeOperation(this.client, "getMyBazaar", params, options);
  }
  getMyBloodType(params = {}, options) {
    return executeOperation(this.client, "getMyBloodType", params, options);
  }
  getMyBounties(params = {}, options) {
    return executeOperation(this.client, "getMyBounties", params, options);
  }
  getMyCalendarTime(params = {}, options) {
    return executeOperation(this.client, "getMyCalendarTime", params, options);
  }
  getMyCasinoStreak(params = {}, options) {
    return executeOperation(this.client, "getMyCasinoStreak", params, options);
  }
  getMyCompetitionInfo(params = {}, options) {
    return executeOperation(this.client, "getMyCompetitionInfo", params, options);
  }
  getMyCooldowns(params = {}, options) {
    return executeOperation(this.client, "getMyCooldowns", params, options);
  }
  getMyCriminalRecord(params = {}, options) {
    return executeOperation(this.client, "getMyCriminalRecord", params, options);
  }
  getMyDiscord(params = {}, options) {
    return executeOperation(this.client, "getMyDiscord", params, options);
  }
  getMyDisplayCase(params = {}, options) {
    return executeOperation(this.client, "getMyDisplayCase", params, options);
  }
  getMyEducation(params = {}, options) {
    return executeOperation(this.client, "getMyEducation", params, options);
  }
  getMyEnlistedCars(params = {}, options) {
    return executeOperation(this.client, "getMyEnlistedCars", params, options);
  }
  getMyEquipment(params = {}, options) {
    return executeOperation(this.client, "getMyEquipment", params, options);
  }
  getMyEvents(params = {}, options) {
    return executeOperation(this.client, "getMyEvents", params, options);
  }
  getMyFaction(params = {}, options) {
    return executeOperation(this.client, "getMyFaction", params, options);
  }
  getMyForumFeed(params = {}, options) {
    return executeOperation(this.client, "getMyForumFeed", params, options);
  }
  getMyForumFriendsUpdates(params = {}, options) {
    return executeOperation(this.client, "getMyForumFriendsUpdates", params, options);
  }
  getMyForumPosts(params = {}, options) {
    return executeOperation(this.client, "getMyForumPosts", params, options);
  }
  getMyForumSubscribedThreads(params = {}, options) {
    return executeOperation(this.client, "getMyForumSubscribedThreads", params, options);
  }
  getMyForumThreads(params = {}, options) {
    return executeOperation(this.client, "getMyForumThreads", params, options);
  }
  getMyGym(params = {}, options) {
    return executeOperation(this.client, "getMyGym", params, options);
  }
  getMyHalloween(params = {}, options) {
    return executeOperation(this.client, "getMyHalloween", params, options);
  }
  getMyHoF(params = {}, options) {
    return executeOperation(this.client, "getMyHoF", params, options);
  }
  getMyHonors(params = {}, options) {
    return executeOperation(this.client, "getMyHonors", params, options);
  }
  getMyIcons(params = {}, options) {
    return executeOperation(this.client, "getMyIcons", params, options);
  }
  getMyInventory(params, options) {
    return executeOperation(this.client, "getMyInventory", params, options);
  }
  getMyItemMarketListings(params = {}, options) {
    return executeOperation(this.client, "getMyItemMarketListings", params, options);
  }
  getMyItemModsInformation(params = {}, options) {
    return executeOperation(this.client, "getMyItemModsInformation", params, options);
  }
  getMyJob(params = {}, options) {
    return executeOperation(this.client, "getMyJob", params, options);
  }
  getMyJobPoints(params = {}, options) {
    return executeOperation(this.client, "getMyJobPoints", params, options);
  }
  getMyJobRanks(params = {}, options) {
    return executeOperation(this.client, "getMyJobRanks", params, options);
  }
  getMyContactsList(params, options) {
    return executeOperation(this.client, "getMyContactsList", params, options);
  }
  getMyLogs(params = {}, options) {
    return executeOperation(this.client, "getMyLogs", params, options);
  }
  getUserLookup(params = {}, options) {
    return executeOperation(this.client, "getUserLookup", params, options);
  }
  getMyMedals(params = {}, options) {
    return executeOperation(this.client, "getMyMedals", params, options);
  }
  getMyMerits(params = {}, options) {
    return executeOperation(this.client, "getMyMerits", params, options);
  }
  getMyMessages(params = {}, options) {
    return executeOperation(this.client, "getMyMessages", params, options);
  }
  getMyMissions(params = {}, options) {
    return executeOperation(this.client, "getMyMissions", params, options);
  }
  getMyMoney(params = {}, options) {
    return executeOperation(this.client, "getMyMoney", params, options);
  }
  getMyNetworth(params = {}, options) {
    return executeOperation(this.client, "getMyNetworth", params, options);
  }
  getMyNewEvents(params = {}, options) {
    return executeOperation(this.client, "getMyNewEvents", params, options);
  }
  getMyNewMessages(params = {}, options) {
    return executeOperation(this.client, "getMyNewMessages", params, options);
  }
  getMyNotifications(params = {}, options) {
    return executeOperation(this.client, "getMyNotifications", params, options);
  }
  getMyOrganizedCrime(params = {}, options) {
    return executeOperation(this.client, "getMyOrganizedCrime", params, options);
  }
  getMyAvailableOrganizedCrimes(params = {}, options) {
    return executeOperation(this.client, "getMyAvailableOrganizedCrimes", params, options);
  }
  getMyPerks(params = {}, options) {
    return executeOperation(this.client, "getMyPerks", params, options);
  }
  getMyPersonalStats(params = {}, options) {
    return executeOperation(this.client, "getMyPersonalStats", params, options);
  }
  getMyPlayerLists(params, options) {
    return executeOperation(this.client, "getMyPlayerLists", params, options);
  }
  getMyProfile(params = {}, options) {
    return executeOperation(this.client, "getMyProfile", params, options);
  }
  getMyProperties(params = {}, options) {
    return executeOperation(this.client, "getMyProperties", params, options);
  }
  getMyProperty(params = {}, options) {
    return executeOperation(this.client, "getMyProperty", params, options);
  }
  getMyRaces(params = {}, options) {
    return executeOperation(this.client, "getMyRaces", params, options);
  }
  getMyRacingRecords(params = {}, options) {
    return executeOperation(this.client, "getMyRacingRecords", params, options);
  }
  getMyReferrals(params = {}, options) {
    return executeOperation(this.client, "getMyReferrals", params, options);
  }
  getMyRefills(params = {}, options) {
    return executeOperation(this.client, "getMyRefills", params, options);
  }
  getMyReports(params = {}, options) {
    return executeOperation(this.client, "getMyReports", params, options);
  }
  getMyRevives(params = {}, options) {
    return executeOperation(this.client, "getMyRevives", params, options);
  }
  getMyRevivesSimplified(params = {}, options) {
    return executeOperation(this.client, "getMyRevivesSimplified", params, options);
  }
  getUsersSearch(params = {}, options) {
    return executeOperation(this.client, "getUsersSearch", params, options);
  }
  getMySkills(params = {}, options) {
    return executeOperation(this.client, "getMySkills", params, options);
  }
  getUsersSnapshot(params = {}, options) {
    return executeOperation(this.client, "getUsersSnapshot", params, options);
  }
  getMyStocks(params = {}, options) {
    return executeOperation(this.client, "getMyStocks", params, options);
  }
  getUserTimestamp(params = {}, options) {
    return executeOperation(this.client, "getUserTimestamp", params, options);
  }
  getMyTrades(params = {}, options) {
    return executeOperation(this.client, "getMyTrades", params, options);
  }
  getMyTravelInformation(params = {}, options) {
    return executeOperation(this.client, "getMyTravelInformation", params, options);
  }
  getMyTravelInventory(params = {}, options) {
    return executeOperation(this.client, "getMyTravelInventory", params, options);
  }
  getMyVirusCodingInformation(params = {}, options) {
    return executeOperation(this.client, "getMyVirusCodingInformation", params, options);
  }
  getMyWeaponExp(params = {}, options) {
    return executeOperation(this.client, "getMyWeaponExp", params, options);
  }
  getMyWorkstats(params = {}, options) {
    return executeOperation(this.client, "getMyWorkstats", params, options);
  }
}

export { accessLevelOrder2, operationAccessLevels2, selectionAccessLevels2, accessLevelSatisfies2, requestFromLink2, pageLink2, pageItems2, itemsAtPaths2, OperationPager2, Pagers2, paginatedOperationIds2, OpenApi2 };

//# debugId=0A7E83DED463BD3E64756E2164756E21
//# sourceMappingURL=index-1nxteahn.js.map
