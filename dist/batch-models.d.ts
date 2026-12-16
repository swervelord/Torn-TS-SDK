/** Generated typed JSON batch coverage from the committed resource facade contracts. */
import type * as Manual from "./models/manual.js";
import type * as Generated from "./generated/models.js";
export interface SelectionModelMap {
    user: {
        "ammo": Generated.UserAmmoResponse;
        "attacks": Generated.AttacksResponse;
        "attacksfull": Generated.AttacksFullResponse;
        "auctionhouse": Generated.UserAuctionHouseResponse;
        "bars": Generated.UserBarsResponse;
        "basic": Generated.UserBasicResponse;
        "battlestats": Generated.UserBattleStatsResponse;
        "bazaar": Generated.UserBazaarResponse;
        "bloodtype": Generated.UserBloodTypeResponse;
        "bounties": Generated.UserBountiesResponse;
        "calendar": Generated.UserCalendarResponse;
        "casino": Generated.UserCasinoResponse;
        "competition": Generated.UserCompetitionResponse;
        "cooldowns": Generated.UserCooldownsResponse;
        "crimes": Generated.UserCrimesResponse;
        "criminalrecord": Generated.UserCriminalRecordResponse;
        "discord": Generated.UserDiscordResponse;
        "display": Generated.UserDisplayResponse;
        "education": Generated.UserEducationResponse;
        "enlistedcars": Generated.UserEnlistedCarsResponse;
        "equipment": Generated.UserEquipmentResponse;
        "events": Generated.UserEventsResponse;
        "faction": Generated.UserFactionResponse;
        "forumfeed": Generated.UserForumFeedResponse;
        "forumfriends": Generated.UserForumFriendsResponse;
        "forumposts": Generated.UserForumPostsResponse;
        "forumsubscribedthreads": Generated.UserForumSubscribedThreadsResponse;
        "forumthreads": Generated.UserForumThreadsResponse;
        "gym": Generated.UserGymResponse;
        "halloween": Generated.UserHalloweenResponse;
        "hof": Generated.UserHofResponse;
        "honors": Generated.UserHonorsResponse;
        "icons": Generated.UserIconsResponse;
        "inventory": Generated.UserInventoryResponse;
        "itemmarket": Generated.UserItemMarketResponse;
        "itemmod": Generated.UserItemModsResponse;
        "itemmods": Generated.UserItemModsResponse;
        "job": Generated.UserJobResponse;
        "jobpoints": Generated.UserJobPointsResponse;
        "jobranks": Generated.UserJobRanksResponse;
        "list": Generated.UserListResponse;
        "log": Generated.UserLogsResponse;
        "lookup": Generated.UserLookupResponse;
        "medals": Generated.UserMedalsResponse;
        "merits": Generated.UserMeritsResponse;
        "messages": Generated.UserMessagesResponse;
        "missions": Generated.UserMissionsResponse;
        "money": Generated.UserMoneyResponse;
        "networth": Generated.UserNetworthResponse;
        "newevents": Generated.UserNewEventsResponse;
        "newmessages": Generated.UserNewMessagesResponse;
        "notifications": Generated.UserNotificationsResponse;
        "organizedcrime": Generated.UserOrganizedCrimeResponse;
        "organizedcrimes": Generated.UserOrganizedCrimesResponse;
        "perks": Generated.UserPerksResponse;
        "personalstats": Generated.UserPersonalStatsResponse;
        "playerlists": Generated.UserPlayerListsResponse;
        "profile": Generated.UserProfileResponse;
        "properties": Generated.UserPropertiesResponse;
        "property": Generated.UserPropertyResponse;
        "races": Generated.UserRacesResponse;
        "racingrecords": Generated.UserRacingRecordsResponse;
        "referrals": Generated.UserReferralsResponse;
        "refills": Generated.UserRefillsResponse;
        "reports": Generated.ReportsResponse;
        "revives": Generated.RevivesResponse;
        "revivesfull": Generated.RevivesFullResponse;
        "search": Generated.UserSearchResponse;
        "skills": Generated.UserSkillsResponse;
        "stocks": Generated.UserStocksResponse;
        "timestamp": Generated.TimestampResponse;
        "trade": Generated.UserTradeResponse;
        "trades": Generated.UserTradesResponse;
        "travel": Generated.UserTravelResponse;
        "travelinventory": Generated.UserTravelInventoryResponse;
        "virus": Generated.UserVirusResponse;
        "weaponexp": Generated.UserWeaponExpResponse;
        "workstats": Generated.UserWorkStatsResponse;
        "revivesFull": Generated.RevivesFullResponse;
    };
    company: {
        "applications": Generated.CompanyApplicationsResponse;
        "companies": Generated.CompaniesResponse;
        "employees": Manual.CompanyEmployeesBundle;
        "incomechart": Generated.CompanyIncomeChartResponse;
        "lookup": Generated.CompanyLookupResponse;
        "news": Generated.NewsResponse;
        "profile": Manual.CompanyProfileBundle;
        "search": Generated.CompaniesSearchResponse;
        "stock": Generated.CompanyStockResponse;
        "timestamp": Generated.TimestampResponse;
    };
    faction: {
        "applications": Generated.FactionApplicationsResponse;
        "armor": Manual.FactionArmorBundle;
        "attacks": Generated.AttacksResponse;
        "attacksfull": Generated.AttacksFullResponse;
        "balance": Generated.FactionBalanceResponse;
        "basic": Generated.FactionBasicResponse;
        "boosters": Manual.FactionBoostersBundle;
        "caches": Manual.FactionCachesBundle;
        "cesium": Manual.FactionCesiumBundle;
        "chain": Generated.FactionOngoingChainResponse;
        "chainreport": Generated.FactionChainReportResponse;
        "chains": Generated.FactionChainsResponse;
        "contributors": Generated.FactionContributorsResponse;
        "crime": Generated.FactionCrimeResponse;
        "crimeexp": Generated.FactionCrimeExpResponse;
        "crimes": Generated.FactionCrimesResponse;
        "dirtbombs": Generated.FactionWarfareDirtyBombsResponse;
        "dirtybombs": Generated.FactionWarfareDirtyBombsResponse;
        "drugs": Manual.FactionDrugsBundle;
        "headlines": Generated.FactionHeadlinesResponse;
        "hof": Generated.FactionHofResponse;
        "inventory": Generated.FactionInventoryResponse;
        "lookup": Generated.FactionLookupResponse;
        "medical": Manual.FactionMedicalBundle;
        "members": Generated.FactionMembersResponse;
        "news": Generated.FactionNewsResponse;
        "ochistory": Generated.FactionOcHistoryResponse;
        "positions": Generated.FactionPositionsResponse;
        "rackets": Generated.FactionRacketsResponse;
        "raidreport": Generated.FactionRaidWarReportResponse;
        "raids": Generated.FactionRaidsResponse;
        "rankedwarreport": Generated.FactionRankedWarReportResponse;
        "rankedwars": Generated.FactionRankedWarResponse;
        "reports": Generated.ReportsResponse;
        "revives": Generated.RevivesResponse;
        "revivesfull": Generated.RevivesFullResponse;
        "search": Generated.FactionSearchResponse;
        "stats": Generated.FactionStatsResponse;
        "temporary": Manual.FactionTemporaryBundle;
        "territory": Generated.FactionTerritoriesResponse;
        "territoryownership": Generated.FactionTerritoriesOwnershipResponse;
        "territorywarreport": Generated.FactionTerritoryWarReportResponse;
        "territorywars": Generated.FactionTerritoryWarsHistoryResponse;
        "timestamp": Generated.TimestampResponse;
        "upgrades": Generated.FactionUpgradesResponse;
        "utilities": Manual.FactionUtilitiesBundle;
        "warfare": Generated.FactionWarfareResponse;
        "warfarechains": Generated.FactionWarfareChainsResponse;
        "warfareraids": Generated.FactionWarfareRaidsResponse;
        "warfareranked": Generated.FactionWarfareRankedResponse;
        "warfareterritory": Generated.FactionWarfareTerritoryWarsResponse;
        "wars": Generated.FactionWarsResponse;
        "weapons": Manual.FactionWeaponsBundle;
        "revivesFull": Generated.RevivesFullResponse;
    };
    forum: {
        "categories": Generated.ForumCategoriesResponse;
        "lookup": Generated.ForumLookupResponse;
        "posts": Generated.ForumPostsResponse;
        "search": Generated.ForumSearchResponse;
        "thread": Generated.ForumThreadResponse;
        "threads": Generated.ForumThreadsResponse;
        "timestamp": Generated.TimestampResponse;
    };
    key: {
        "info": Generated.KeyInfoResponse;
        "log": Generated.KeyLogResponse;
    };
    market: {
        "auctionhouse": Generated.AuctionHouseResponse;
        "auctionhouselisting": Generated.AuctionHouseListingResponse;
        "bazaar": Manual.MarketBazaarBundle;
        "itemhistory": Generated.MarketItemHistoryResponse;
        "itemmarket": Generated.MarketItemMarketResponse;
        "lookup": Generated.MarketLookupResponse;
        "pointshistory": Generated.MarketPointsHistoryResponse;
        "pointsmarket": Generated.PointsMarketResponse;
        "properties": Generated.MarketPropertiesResponse;
        "rentals": Generated.MarketRentalsResponse;
        "timestamp": Generated.TimestampResponse;
    };
    property: {
        "lookup": Generated.PropertyLookupResponse;
        "property": Generated.PropertyPropertyResponse;
        "timestamp": Generated.TimestampResponse;
    };
    racing: {
        "cars": Generated.RacingCarsResponse;
        "carupgrades": Generated.RacingCarUpgradesResponse;
        "lookup": Generated.RacingLookupResponse;
        "race": Generated.RacingRaceDetailsResponse;
        "races": Generated.RacingRacesResponse;
        "records": Generated.RacingTrackRecordsResponse;
        "timestamp": Generated.TimestampResponse;
        "tracks": Generated.RacingTracksResponse;
    };
    torn: {
        "attacklog": Generated.AttackLogResponse;
        "bank": Generated.TornBankResponse;
        "bounties": Generated.TornBountiesResponse;
        "calendar": Generated.TornCalendarResponse;
        "cards": Generated.TornCardsResponse;
        "cityshops": Generated.TornCityShopsResponse;
        "companies": Generated.TornCompaniesResponse;
        "competition": Manual.TornCompetitionBundle;
        "crimes": Generated.TornCrimesResponse;
        "education": Generated.TornEducationResponse;
        "elimination": Generated.TornEliminationTeamsResponse;
        "eliminationteam": Generated.TornEliminationTeamPlayersResponse;
        "factionhof": Generated.TornFactionHofResponse;
        "factiontree": Generated.TornFactionTreeResponse;
        "gyms": Generated.TornGymsResponse;
        "halloween": Generated.TornHalloweenResponse;
        "headlines": Generated.TornHeadlinesResponse;
        "hof": Generated.TornHofResponse;
        "honors": Generated.TornHonorsResponse;
        "itemammo": Generated.TornItemAmmoResponse;
        "itembonuses": Generated.TornItemBonusesResponse;
        "itemdetails": Generated.TornItemDetailsResponse;
        "itemmods": Generated.TornItemModsResponse;
        "items": Generated.TornItemsResponse;
        "itemstats": Generated.TornItemStatsResponse;
        "logcategories": Generated.TornLogCategoriesResponse;
        "logtypes": Generated.TornLogTypesResponse;
        "lookup": Generated.TornLookupResponse;
        "medals": Generated.TornMedalsResponse;
        "merits": Generated.TornMeritsResponse;
        "museum": Generated.TornMuseumResponse;
        "organisedcrimes": Manual.TornOrganisedCrimesBundle;
        "organizedcrimes": Generated.TornOrganizedCrimeResponse;
        "pawnshop": Manual.TornPawnshopBundle;
        "pokertables": Generated.TornPokerTablesResponse;
        "properties": Generated.TornProperties;
        "rankedwartemplates": Generated.TornRankedWarTemplatesResponse;
        "rockpaperscissors": Generated.TornRockPaperScissorsResponse;
        "searchforcash": Generated.TornSearchForCashResponse;
        "shoplifting": Generated.TornShopliftingResponse;
        "stats": Generated.TornCityStatsResponse;
        "stocks": Manual.TornStocksBundle | Manual.TornStockBundle;
        "subcrimes": Generated.TornSubcrimesResponse;
        "territory": Generated.TornTerritoriesResponse;
        "timestamp": Generated.TimestampResponse;
    };
}
export declare const selectionModelDefinitions: {
    readonly user: {
        readonly ammo: {
            readonly model: "UserAmmoResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["ammo"];
        };
        readonly attacks: {
            readonly model: "AttacksResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["attacks", "_metadata"];
        };
        readonly attacksfull: {
            readonly model: "AttacksFullResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["attacks", "_metadata"];
        };
        readonly auctionhouse: {
            readonly model: "UserAuctionHouseResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["auctionhouse", "_metadata"];
        };
        readonly bars: {
            readonly model: "UserBarsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["bars"];
        };
        readonly basic: {
            readonly model: "UserBasicResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["profile"];
        };
        readonly battlestats: {
            readonly model: "UserBattleStatsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["battlestats"];
        };
        readonly bazaar: {
            readonly model: "UserBazaarResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["bazaar", "_metadata"];
        };
        readonly bloodtype: {
            readonly model: "UserBloodTypeResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["bloodtype"];
        };
        readonly bounties: {
            readonly model: "UserBountiesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["bounties", "bounties_timestamp", "bounties_delay"];
        };
        readonly calendar: {
            readonly model: "UserCalendarResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["calendar"];
        };
        readonly casino: {
            readonly model: "UserCasinoResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["casino"];
        };
        readonly competition: {
            readonly model: "UserCompetitionResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["competition"];
        };
        readonly cooldowns: {
            readonly model: "UserCooldownsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["cooldowns"];
        };
        readonly crimes: {
            readonly model: "UserCrimesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["crimes"];
        };
        readonly criminalrecord: {
            readonly model: "UserCriminalRecordResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["criminalrecord"];
        };
        readonly discord: {
            readonly model: "UserDiscordResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["discord"];
        };
        readonly display: {
            readonly model: "UserDisplayResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["display", "_metadata"];
        };
        readonly education: {
            readonly model: "UserEducationResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["education"];
        };
        readonly enlistedcars: {
            readonly model: "UserEnlistedCarsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["enlistedcars"];
        };
        readonly equipment: {
            readonly model: "UserEquipmentResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["equipment", "clothing"];
        };
        readonly events: {
            readonly model: "UserEventsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["events", "_metadata"];
        };
        readonly faction: {
            readonly model: "UserFactionResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["faction"];
        };
        readonly forumfeed: {
            readonly model: "UserForumFeedResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["forumFeed"];
        };
        readonly forumfriends: {
            readonly model: "UserForumFriendsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["forumFriends"];
        };
        readonly forumposts: {
            readonly model: "UserForumPostsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["forumPosts", "_metadata"];
        };
        readonly forumsubscribedthreads: {
            readonly model: "UserForumSubscribedThreadsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["forumSubscribedThreads"];
        };
        readonly forumthreads: {
            readonly model: "UserForumThreadsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["forumThreads", "_metadata"];
        };
        readonly gym: {
            readonly model: "UserGymResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["gym"];
        };
        readonly halloween: {
            readonly model: "UserHalloweenResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["halloween"];
        };
        readonly hof: {
            readonly model: "UserHofResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["hof"];
        };
        readonly honors: {
            readonly model: "UserHonorsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["honors"];
        };
        readonly icons: {
            readonly model: "UserIconsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["icons"];
        };
        readonly inventory: {
            readonly model: "UserInventoryResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["inventory", "_metadata"];
        };
        readonly itemmarket: {
            readonly model: "UserItemMarketResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["itemmarket", "_metadata"];
        };
        readonly itemmod: {
            readonly model: "UserItemModsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["itemmods"];
        };
        readonly itemmods: {
            readonly model: "UserItemModsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["itemmods"];
        };
        readonly job: {
            readonly model: "UserJobResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["job"];
        };
        readonly jobpoints: {
            readonly model: "UserJobPointsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["jobpoints"];
        };
        readonly jobranks: {
            readonly model: "UserJobRanksResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["jobranks"];
        };
        readonly list: {
            readonly model: "UserListResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["list", "_metadata"];
        };
        readonly log: {
            readonly model: "UserLogsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["log", "_metadata"];
        };
        readonly lookup: {
            readonly model: "UserLookupResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["selections"];
        };
        readonly medals: {
            readonly model: "UserMedalsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["medals"];
        };
        readonly merits: {
            readonly model: "UserMeritsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["merits"];
        };
        readonly messages: {
            readonly model: "UserMessagesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["messages", "_metadata"];
        };
        readonly missions: {
            readonly model: "UserMissionsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["missions"];
        };
        readonly money: {
            readonly model: "UserMoneyResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["money"];
        };
        readonly networth: {
            readonly model: "UserNetworthResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["networth"];
        };
        readonly newevents: {
            readonly model: "UserNewEventsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["events"];
        };
        readonly newmessages: {
            readonly model: "UserNewMessagesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["messages"];
        };
        readonly notifications: {
            readonly model: "UserNotificationsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["notifications"];
        };
        readonly organizedcrime: {
            readonly model: "UserOrganizedCrimeResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["organizedCrime"];
        };
        readonly organizedcrimes: {
            readonly model: "UserOrganizedCrimesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["organizedcrimes"];
        };
        readonly perks: {
            readonly model: "UserPerksResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["perks"];
        };
        readonly personalstats: {
            readonly model: "UserPersonalStatsResponse";
            readonly manual: false;
            readonly inputRoots: readonly [];
        };
        readonly playerlists: {
            readonly model: "UserPlayerListsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["playerlists", "_metadata"];
        };
        readonly profile: {
            readonly model: "UserProfileResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["profile"];
        };
        readonly properties: {
            readonly model: "UserPropertiesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["properties", "_metadata"];
        };
        readonly property: {
            readonly model: "UserPropertyResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["property"];
        };
        readonly races: {
            readonly model: "UserRacesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["races", "_metadata"];
        };
        readonly racingrecords: {
            readonly model: "UserRacingRecordsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["racingrecords"];
        };
        readonly referrals: {
            readonly model: "UserReferralsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["referrals", "_metadata"];
        };
        readonly refills: {
            readonly model: "UserRefillsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["refills"];
        };
        readonly reports: {
            readonly model: "ReportsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["reports", "_metadata"];
        };
        readonly revives: {
            readonly model: "RevivesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["revives", "_metadata"];
        };
        readonly revivesfull: {
            readonly model: "RevivesFullResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["revives", "_metadata"];
        };
        readonly search: {
            readonly model: "UserSearchResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["search", "_metadata"];
        };
        readonly skills: {
            readonly model: "UserSkillsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["skills"];
        };
        readonly stocks: {
            readonly model: "UserStocksResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["stocks"];
        };
        readonly timestamp: {
            readonly model: "TimestampResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["timestamp"];
        };
        readonly trade: {
            readonly model: "UserTradeResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["trade"];
        };
        readonly trades: {
            readonly model: "UserTradesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["trades", "_metadata"];
        };
        readonly travel: {
            readonly model: "UserTravelResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["travel"];
        };
        readonly travelinventory: {
            readonly model: "UserTravelInventoryResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["travelinventory"];
        };
        readonly virus: {
            readonly model: "UserVirusResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["virus"];
        };
        readonly weaponexp: {
            readonly model: "UserWeaponExpResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["weaponexp"];
        };
        readonly workstats: {
            readonly model: "UserWorkStatsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["workstats"];
        };
        readonly revivesFull: {
            readonly model: "RevivesFullResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["revives", "_metadata"];
        };
    };
    readonly company: {
        readonly applications: {
            readonly model: "CompanyApplicationsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["applications"];
        };
        readonly companies: {
            readonly model: "CompaniesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["companies", "companies_timestamp", "companies_delay", "_metadata"];
        };
        readonly employees: {
            readonly model: "CompanyEmployeesBundle";
            readonly manual: true;
            readonly inputRoots: readonly ["company_employees", "employees"];
        };
        readonly incomechart: {
            readonly model: "CompanyIncomeChartResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["incomechart"];
        };
        readonly lookup: {
            readonly model: "CompanyLookupResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["selections"];
        };
        readonly news: {
            readonly model: "NewsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["news", "_metadata"];
        };
        readonly profile: {
            readonly model: "CompanyProfileBundle";
            readonly manual: true;
            readonly inputRoots: readonly ["company", "profile"];
        };
        readonly search: {
            readonly model: "CompaniesSearchResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["search", "_metadata"];
        };
        readonly stock: {
            readonly model: "CompanyStockResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["stock"];
        };
        readonly timestamp: {
            readonly model: "TimestampResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["timestamp"];
        };
    };
    readonly faction: {
        readonly applications: {
            readonly model: "FactionApplicationsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["applications"];
        };
        readonly armor: {
            readonly model: "FactionArmorBundle";
            readonly manual: true;
            readonly inputRoots: readonly ["armor"];
        };
        readonly attacks: {
            readonly model: "AttacksResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["attacks", "_metadata"];
        };
        readonly attacksfull: {
            readonly model: "AttacksFullResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["attacks", "_metadata"];
        };
        readonly balance: {
            readonly model: "FactionBalanceResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["balance"];
        };
        readonly basic: {
            readonly model: "FactionBasicResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["basic"];
        };
        readonly boosters: {
            readonly model: "FactionBoostersBundle";
            readonly manual: true;
            readonly inputRoots: readonly ["boosters"];
        };
        readonly caches: {
            readonly model: "FactionCachesBundle";
            readonly manual: true;
            readonly inputRoots: readonly ["caches"];
        };
        readonly cesium: {
            readonly model: "FactionCesiumBundle";
            readonly manual: true;
            readonly inputRoots: readonly ["cesium"];
        };
        readonly chain: {
            readonly model: "FactionOngoingChainResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["chain"];
        };
        readonly chainreport: {
            readonly model: "FactionChainReportResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["chainreport"];
        };
        readonly chains: {
            readonly model: "FactionChainsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["chains", "_metadata"];
        };
        readonly contributors: {
            readonly model: "FactionContributorsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["contributors"];
        };
        readonly crime: {
            readonly model: "FactionCrimeResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["crime"];
        };
        readonly crimeexp: {
            readonly model: "FactionCrimeExpResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["crimeexp"];
        };
        readonly crimes: {
            readonly model: "FactionCrimesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["crimes", "_metadata"];
        };
        readonly dirtbombs: {
            readonly model: "FactionWarfareDirtyBombsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["dirtybombs"];
        };
        readonly dirtybombs: {
            readonly model: "FactionWarfareDirtyBombsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["dirtybombs"];
        };
        readonly drugs: {
            readonly model: "FactionDrugsBundle";
            readonly manual: true;
            readonly inputRoots: readonly ["drugs"];
        };
        readonly headlines: {
            readonly model: "FactionHeadlinesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["headlines"];
        };
        readonly hof: {
            readonly model: "FactionHofResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["hof"];
        };
        readonly inventory: {
            readonly model: "FactionInventoryResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["inventory_timestamp", "inventory", "_metadata"];
        };
        readonly lookup: {
            readonly model: "FactionLookupResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["selections"];
        };
        readonly medical: {
            readonly model: "FactionMedicalBundle";
            readonly manual: true;
            readonly inputRoots: readonly ["medical"];
        };
        readonly members: {
            readonly model: "FactionMembersResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["members"];
        };
        readonly news: {
            readonly model: "FactionNewsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["news", "_metadata"];
        };
        readonly ochistory: {
            readonly model: "FactionOcHistoryResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["ochistory"];
        };
        readonly positions: {
            readonly model: "FactionPositionsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["positions"];
        };
        readonly rackets: {
            readonly model: "FactionRacketsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["rackets"];
        };
        readonly raidreport: {
            readonly model: "FactionRaidWarReportResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["raidreport"];
        };
        readonly raids: {
            readonly model: "FactionRaidsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["raids", "_metadata"];
        };
        readonly rankedwarreport: {
            readonly model: "FactionRankedWarReportResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["rankedwarreport"];
        };
        readonly rankedwars: {
            readonly model: "FactionRankedWarResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["rankedwars", "_metadata"];
        };
        readonly reports: {
            readonly model: "ReportsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["reports", "_metadata"];
        };
        readonly revives: {
            readonly model: "RevivesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["revives", "_metadata"];
        };
        readonly revivesfull: {
            readonly model: "RevivesFullResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["revives", "_metadata"];
        };
        readonly search: {
            readonly model: "FactionSearchResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["search", "_metadata"];
        };
        readonly stats: {
            readonly model: "FactionStatsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["stats"];
        };
        readonly temporary: {
            readonly model: "FactionTemporaryBundle";
            readonly manual: true;
            readonly inputRoots: readonly ["temporary"];
        };
        readonly territory: {
            readonly model: "FactionTerritoriesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["territory"];
        };
        readonly territoryownership: {
            readonly model: "FactionTerritoriesOwnershipResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["territoryOwnership"];
        };
        readonly territorywarreport: {
            readonly model: "FactionTerritoryWarReportResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["territorywarreport"];
        };
        readonly territorywars: {
            readonly model: "FactionTerritoryWarsHistoryResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["territorywars"];
        };
        readonly timestamp: {
            readonly model: "TimestampResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["timestamp"];
        };
        readonly upgrades: {
            readonly model: "FactionUpgradesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["upgrades", "state"];
        };
        readonly utilities: {
            readonly model: "FactionUtilitiesBundle";
            readonly manual: true;
            readonly inputRoots: readonly ["utilities"];
        };
        readonly warfare: {
            readonly model: "FactionWarfareResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["warfare", "_metadata"];
        };
        readonly warfarechains: {
            readonly model: "FactionWarfareChainsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["warfarechains", "_metadata"];
        };
        readonly warfareraids: {
            readonly model: "FactionWarfareRaidsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["warfareraids", "_metadata"];
        };
        readonly warfareranked: {
            readonly model: "FactionWarfareRankedResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["warfareranked", "_metadata"];
        };
        readonly warfareterritory: {
            readonly model: "FactionWarfareTerritoryWarsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["warfareterritory", "_metadata"];
        };
        readonly wars: {
            readonly model: "FactionWarsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["pacts", "wars"];
        };
        readonly weapons: {
            readonly model: "FactionWeaponsBundle";
            readonly manual: true;
            readonly inputRoots: readonly ["weapons"];
        };
        readonly revivesFull: {
            readonly model: "RevivesFullResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["revives", "_metadata"];
        };
    };
    readonly forum: {
        readonly categories: {
            readonly model: "ForumCategoriesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["categories"];
        };
        readonly lookup: {
            readonly model: "ForumLookupResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["selections"];
        };
        readonly posts: {
            readonly model: "ForumPostsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["posts", "_metadata"];
        };
        readonly search: {
            readonly model: "ForumSearchResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["search", "_metadata"];
        };
        readonly thread: {
            readonly model: "ForumThreadResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["thread"];
        };
        readonly threads: {
            readonly model: "ForumThreadsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["threads", "_metadata"];
        };
        readonly timestamp: {
            readonly model: "TimestampResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["timestamp"];
        };
    };
    readonly key: {
        readonly info: {
            readonly model: "KeyInfoResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["info"];
        };
        readonly log: {
            readonly model: "KeyLogResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["log"];
        };
    };
    readonly market: {
        readonly auctionhouse: {
            readonly model: "AuctionHouseResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["auctionhouse", "auctionhouse_timestamp", "auctionhouse_delay", "_metadata"];
        };
        readonly auctionhouselisting: {
            readonly model: "AuctionHouseListingResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["auctionhouselisting"];
        };
        readonly bazaar: {
            readonly model: "MarketBazaarBundle";
            readonly manual: true;
            readonly inputRoots: readonly ["bazaar"];
        };
        readonly itemhistory: {
            readonly model: "MarketItemHistoryResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["itemhistory", "_metadata"];
        };
        readonly itemmarket: {
            readonly model: "MarketItemMarketResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["itemmarket", "_metadata"];
        };
        readonly lookup: {
            readonly model: "MarketLookupResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["selections"];
        };
        readonly pointshistory: {
            readonly model: "MarketPointsHistoryResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["pointshistory", "_metadata"];
        };
        readonly pointsmarket: {
            readonly model: "PointsMarketResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["pointsmarket"];
        };
        readonly properties: {
            readonly model: "MarketPropertiesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["properties", "properties_timestamp", "properties_delay", "_metadata"];
        };
        readonly rentals: {
            readonly model: "MarketRentalsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["rentals", "rentals_timestamp", "rentals_delay", "_metadata"];
        };
        readonly timestamp: {
            readonly model: "TimestampResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["timestamp"];
        };
    };
    readonly property: {
        readonly lookup: {
            readonly model: "PropertyLookupResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["selections"];
        };
        readonly property: {
            readonly model: "PropertyPropertyResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["property"];
        };
        readonly timestamp: {
            readonly model: "TimestampResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["timestamp"];
        };
    };
    readonly racing: {
        readonly cars: {
            readonly model: "RacingCarsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["cars"];
        };
        readonly carupgrades: {
            readonly model: "RacingCarUpgradesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["carupgrades"];
        };
        readonly lookup: {
            readonly model: "RacingLookupResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["selections"];
        };
        readonly race: {
            readonly model: "RacingRaceDetailsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["race"];
        };
        readonly races: {
            readonly model: "RacingRacesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["races", "_metadata"];
        };
        readonly records: {
            readonly model: "RacingTrackRecordsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["records"];
        };
        readonly timestamp: {
            readonly model: "TimestampResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["timestamp"];
        };
        readonly tracks: {
            readonly model: "RacingTracksResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["tracks"];
        };
    };
    readonly torn: {
        readonly attacklog: {
            readonly model: "AttackLogResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["attacklog", "_metadata"];
        };
        readonly bank: {
            readonly model: "TornBankResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["bank"];
        };
        readonly bounties: {
            readonly model: "TornBountiesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["bounties", "bounties_timestamp", "bounties_delay", "_metadata"];
        };
        readonly calendar: {
            readonly model: "TornCalendarResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["calendar"];
        };
        readonly cards: {
            readonly model: "TornCardsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["cards"];
        };
        readonly cityshops: {
            readonly model: "TornCityShopsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["cityshops"];
        };
        readonly companies: {
            readonly model: "TornCompaniesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["companies"];
        };
        readonly competition: {
            readonly model: "TornCompetitionBundle";
            readonly manual: true;
            readonly inputRoots: readonly ["competition"];
        };
        readonly crimes: {
            readonly model: "TornCrimesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["crimes"];
        };
        readonly education: {
            readonly model: "TornEducationResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["education"];
        };
        readonly elimination: {
            readonly model: "TornEliminationTeamsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["elimination"];
        };
        readonly eliminationteam: {
            readonly model: "TornEliminationTeamPlayersResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["eliminationteam", "_metadata"];
        };
        readonly factionhof: {
            readonly model: "TornFactionHofResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["factionhof", "_metadata"];
        };
        readonly factiontree: {
            readonly model: "TornFactionTreeResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["factionTree"];
        };
        readonly gyms: {
            readonly model: "TornGymsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["gyms"];
        };
        readonly halloween: {
            readonly model: "TornHalloweenResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["halloween"];
        };
        readonly headlines: {
            readonly model: "TornHeadlinesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["headlines"];
        };
        readonly hof: {
            readonly model: "TornHofResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["hof", "_metadata"];
        };
        readonly honors: {
            readonly model: "TornHonorsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["honors"];
        };
        readonly itemammo: {
            readonly model: "TornItemAmmoResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["itemammo"];
        };
        readonly itembonuses: {
            readonly model: "TornItemBonusesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["itembonuses"];
        };
        readonly itemdetails: {
            readonly model: "TornItemDetailsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["itemdetails"];
        };
        readonly itemmods: {
            readonly model: "TornItemModsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["itemmods"];
        };
        readonly items: {
            readonly model: "TornItemsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["items"];
        };
        readonly itemstats: {
            readonly model: "TornItemStatsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["itemstats"];
        };
        readonly logcategories: {
            readonly model: "TornLogCategoriesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["logcategories"];
        };
        readonly logtypes: {
            readonly model: "TornLogTypesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["logtypes"];
        };
        readonly lookup: {
            readonly model: "TornLookupResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["selections"];
        };
        readonly medals: {
            readonly model: "TornMedalsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["medals"];
        };
        readonly merits: {
            readonly model: "TornMeritsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["merits"];
        };
        readonly museum: {
            readonly model: "TornMuseumResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["museum"];
        };
        readonly organisedcrimes: {
            readonly model: "TornOrganisedCrimesBundle";
            readonly manual: true;
            readonly inputRoots: readonly ["organisedcrimes"];
        };
        readonly organizedcrimes: {
            readonly model: "TornOrganizedCrimeResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["organizedcrimes"];
        };
        readonly pawnshop: {
            readonly model: "TornPawnshopBundle";
            readonly manual: true;
            readonly inputRoots: readonly ["pawnshop"];
        };
        readonly pokertables: {
            readonly model: "TornPokerTablesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["pokertables"];
        };
        readonly properties: {
            readonly model: "TornProperties";
            readonly manual: false;
            readonly inputRoots: readonly ["properties"];
        };
        readonly rankedwartemplates: {
            readonly model: "TornRankedWarTemplatesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["rankedwartemplates"];
        };
        readonly rockpaperscissors: {
            readonly model: "TornRockPaperScissorsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["rockpaperscissors"];
        };
        readonly searchforcash: {
            readonly model: "TornSearchForCashResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["searchforcash"];
        };
        readonly shoplifting: {
            readonly model: "TornShopliftingResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["shoplifting"];
        };
        readonly stats: {
            readonly model: "TornCityStatsResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["stats"];
        };
        readonly stocks: {
            readonly model: "TornStocksBundle";
            readonly manual: true;
            readonly inputRoots: readonly ["stocks"];
        };
        readonly subcrimes: {
            readonly model: "TornSubcrimesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["subcrimes"];
        };
        readonly territory: {
            readonly model: "TornTerritoriesResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["territory", "_metadata"];
        };
        readonly timestamp: {
            readonly model: "TimestampResponse";
            readonly manual: false;
            readonly inputRoots: readonly ["timestamp"];
        };
    };
};
