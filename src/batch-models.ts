/** Generated typed JSON batch coverage from the committed resource facade contracts. */
import type * as Manual from "./models/manual.ts";
import type * as Generated from "./generated/models.ts";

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

export const selectionModelDefinitions = {
  "user": {
    "ammo": {
      "model": "UserAmmoResponse",
      "manual": false,
      "inputRoots": [
        "ammo"
      ]
    },
    "attacks": {
      "model": "AttacksResponse",
      "manual": false,
      "inputRoots": [
        "attacks",
        "_metadata"
      ]
    },
    "attacksfull": {
      "model": "AttacksFullResponse",
      "manual": false,
      "inputRoots": [
        "attacks",
        "_metadata"
      ]
    },
    "auctionhouse": {
      "model": "UserAuctionHouseResponse",
      "manual": false,
      "inputRoots": [
        "auctionhouse",
        "_metadata"
      ]
    },
    "bars": {
      "model": "UserBarsResponse",
      "manual": false,
      "inputRoots": [
        "bars"
      ]
    },
    "basic": {
      "model": "UserBasicResponse",
      "manual": false,
      "inputRoots": [
        "profile"
      ]
    },
    "battlestats": {
      "model": "UserBattleStatsResponse",
      "manual": false,
      "inputRoots": [
        "battlestats"
      ]
    },
    "bazaar": {
      "model": "UserBazaarResponse",
      "manual": false,
      "inputRoots": [
        "bazaar",
        "_metadata"
      ]
    },
    "bloodtype": {
      "model": "UserBloodTypeResponse",
      "manual": false,
      "inputRoots": [
        "bloodtype"
      ]
    },
    "bounties": {
      "model": "UserBountiesResponse",
      "manual": false,
      "inputRoots": [
        "bounties",
        "bounties_timestamp",
        "bounties_delay"
      ]
    },
    "calendar": {
      "model": "UserCalendarResponse",
      "manual": false,
      "inputRoots": [
        "calendar"
      ]
    },
    "casino": {
      "model": "UserCasinoResponse",
      "manual": false,
      "inputRoots": [
        "casino"
      ]
    },
    "competition": {
      "model": "UserCompetitionResponse",
      "manual": false,
      "inputRoots": [
        "competition"
      ]
    },
    "cooldowns": {
      "model": "UserCooldownsResponse",
      "manual": false,
      "inputRoots": [
        "cooldowns"
      ]
    },
    "crimes": {
      "model": "UserCrimesResponse",
      "manual": false,
      "inputRoots": [
        "crimes"
      ]
    },
    "criminalrecord": {
      "model": "UserCriminalRecordResponse",
      "manual": false,
      "inputRoots": [
        "criminalrecord"
      ]
    },
    "discord": {
      "model": "UserDiscordResponse",
      "manual": false,
      "inputRoots": [
        "discord"
      ]
    },
    "display": {
      "model": "UserDisplayResponse",
      "manual": false,
      "inputRoots": [
        "display",
        "_metadata"
      ]
    },
    "education": {
      "model": "UserEducationResponse",
      "manual": false,
      "inputRoots": [
        "education"
      ]
    },
    "enlistedcars": {
      "model": "UserEnlistedCarsResponse",
      "manual": false,
      "inputRoots": [
        "enlistedcars"
      ]
    },
    "equipment": {
      "model": "UserEquipmentResponse",
      "manual": false,
      "inputRoots": [
        "equipment",
        "clothing"
      ]
    },
    "events": {
      "model": "UserEventsResponse",
      "manual": false,
      "inputRoots": [
        "events",
        "_metadata"
      ]
    },
    "faction": {
      "model": "UserFactionResponse",
      "manual": false,
      "inputRoots": [
        "faction"
      ]
    },
    "forumfeed": {
      "model": "UserForumFeedResponse",
      "manual": false,
      "inputRoots": [
        "forumFeed"
      ]
    },
    "forumfriends": {
      "model": "UserForumFriendsResponse",
      "manual": false,
      "inputRoots": [
        "forumFriends"
      ]
    },
    "forumposts": {
      "model": "UserForumPostsResponse",
      "manual": false,
      "inputRoots": [
        "forumPosts",
        "_metadata"
      ]
    },
    "forumsubscribedthreads": {
      "model": "UserForumSubscribedThreadsResponse",
      "manual": false,
      "inputRoots": [
        "forumSubscribedThreads"
      ]
    },
    "forumthreads": {
      "model": "UserForumThreadsResponse",
      "manual": false,
      "inputRoots": [
        "forumThreads",
        "_metadata"
      ]
    },
    "gym": {
      "model": "UserGymResponse",
      "manual": false,
      "inputRoots": [
        "gym"
      ]
    },
    "halloween": {
      "model": "UserHalloweenResponse",
      "manual": false,
      "inputRoots": [
        "halloween"
      ]
    },
    "hof": {
      "model": "UserHofResponse",
      "manual": false,
      "inputRoots": [
        "hof"
      ]
    },
    "honors": {
      "model": "UserHonorsResponse",
      "manual": false,
      "inputRoots": [
        "honors"
      ]
    },
    "icons": {
      "model": "UserIconsResponse",
      "manual": false,
      "inputRoots": [
        "icons"
      ]
    },
    "inventory": {
      "model": "UserInventoryResponse",
      "manual": false,
      "inputRoots": [
        "inventory",
        "_metadata"
      ]
    },
    "itemmarket": {
      "model": "UserItemMarketResponse",
      "manual": false,
      "inputRoots": [
        "itemmarket",
        "_metadata"
      ]
    },
    "itemmod": {
      "model": "UserItemModsResponse",
      "manual": false,
      "inputRoots": [
        "itemmods"
      ]
    },
    "itemmods": {
      "model": "UserItemModsResponse",
      "manual": false,
      "inputRoots": [
        "itemmods"
      ]
    },
    "job": {
      "model": "UserJobResponse",
      "manual": false,
      "inputRoots": [
        "job"
      ]
    },
    "jobpoints": {
      "model": "UserJobPointsResponse",
      "manual": false,
      "inputRoots": [
        "jobpoints"
      ]
    },
    "jobranks": {
      "model": "UserJobRanksResponse",
      "manual": false,
      "inputRoots": [
        "jobranks"
      ]
    },
    "list": {
      "model": "UserListResponse",
      "manual": false,
      "inputRoots": [
        "list",
        "_metadata"
      ]
    },
    "log": {
      "model": "UserLogsResponse",
      "manual": false,
      "inputRoots": [
        "log",
        "_metadata"
      ]
    },
    "lookup": {
      "model": "UserLookupResponse",
      "manual": false,
      "inputRoots": [
        "selections"
      ]
    },
    "medals": {
      "model": "UserMedalsResponse",
      "manual": false,
      "inputRoots": [
        "medals"
      ]
    },
    "merits": {
      "model": "UserMeritsResponse",
      "manual": false,
      "inputRoots": [
        "merits"
      ]
    },
    "messages": {
      "model": "UserMessagesResponse",
      "manual": false,
      "inputRoots": [
        "messages",
        "_metadata"
      ]
    },
    "missions": {
      "model": "UserMissionsResponse",
      "manual": false,
      "inputRoots": [
        "missions"
      ]
    },
    "money": {
      "model": "UserMoneyResponse",
      "manual": false,
      "inputRoots": [
        "money"
      ]
    },
    "networth": {
      "model": "UserNetworthResponse",
      "manual": false,
      "inputRoots": [
        "networth"
      ]
    },
    "newevents": {
      "model": "UserNewEventsResponse",
      "manual": false,
      "inputRoots": [
        "events"
      ]
    },
    "newmessages": {
      "model": "UserNewMessagesResponse",
      "manual": false,
      "inputRoots": [
        "messages"
      ]
    },
    "notifications": {
      "model": "UserNotificationsResponse",
      "manual": false,
      "inputRoots": [
        "notifications"
      ]
    },
    "organizedcrime": {
      "model": "UserOrganizedCrimeResponse",
      "manual": false,
      "inputRoots": [
        "organizedCrime"
      ]
    },
    "organizedcrimes": {
      "model": "UserOrganizedCrimesResponse",
      "manual": false,
      "inputRoots": [
        "organizedcrimes"
      ]
    },
    "perks": {
      "model": "UserPerksResponse",
      "manual": false,
      "inputRoots": [
        "perks"
      ]
    },
    "personalstats": {
      "model": "UserPersonalStatsResponse",
      "manual": false,
      "inputRoots": []
    },
    "playerlists": {
      "model": "UserPlayerListsResponse",
      "manual": false,
      "inputRoots": [
        "playerlists",
        "_metadata"
      ]
    },
    "profile": {
      "model": "UserProfileResponse",
      "manual": false,
      "inputRoots": [
        "profile"
      ]
    },
    "properties": {
      "model": "UserPropertiesResponse",
      "manual": false,
      "inputRoots": [
        "properties",
        "_metadata"
      ]
    },
    "property": {
      "model": "UserPropertyResponse",
      "manual": false,
      "inputRoots": [
        "property"
      ]
    },
    "races": {
      "model": "UserRacesResponse",
      "manual": false,
      "inputRoots": [
        "races",
        "_metadata"
      ]
    },
    "racingrecords": {
      "model": "UserRacingRecordsResponse",
      "manual": false,
      "inputRoots": [
        "racingrecords"
      ]
    },
    "referrals": {
      "model": "UserReferralsResponse",
      "manual": false,
      "inputRoots": [
        "referrals",
        "_metadata"
      ]
    },
    "refills": {
      "model": "UserRefillsResponse",
      "manual": false,
      "inputRoots": [
        "refills"
      ]
    },
    "reports": {
      "model": "ReportsResponse",
      "manual": false,
      "inputRoots": [
        "reports",
        "_metadata"
      ]
    },
    "revives": {
      "model": "RevivesResponse",
      "manual": false,
      "inputRoots": [
        "revives",
        "_metadata"
      ]
    },
    "revivesfull": {
      "model": "RevivesFullResponse",
      "manual": false,
      "inputRoots": [
        "revives",
        "_metadata"
      ]
    },
    "search": {
      "model": "UserSearchResponse",
      "manual": false,
      "inputRoots": [
        "search",
        "_metadata"
      ]
    },
    "skills": {
      "model": "UserSkillsResponse",
      "manual": false,
      "inputRoots": [
        "skills"
      ]
    },
    "stocks": {
      "model": "UserStocksResponse",
      "manual": false,
      "inputRoots": [
        "stocks"
      ]
    },
    "timestamp": {
      "model": "TimestampResponse",
      "manual": false,
      "inputRoots": [
        "timestamp"
      ]
    },
    "trade": {
      "model": "UserTradeResponse",
      "manual": false,
      "inputRoots": [
        "trade"
      ]
    },
    "trades": {
      "model": "UserTradesResponse",
      "manual": false,
      "inputRoots": [
        "trades",
        "_metadata"
      ]
    },
    "travel": {
      "model": "UserTravelResponse",
      "manual": false,
      "inputRoots": [
        "travel"
      ]
    },
    "travelinventory": {
      "model": "UserTravelInventoryResponse",
      "manual": false,
      "inputRoots": [
        "travelinventory"
      ]
    },
    "virus": {
      "model": "UserVirusResponse",
      "manual": false,
      "inputRoots": [
        "virus"
      ]
    },
    "weaponexp": {
      "model": "UserWeaponExpResponse",
      "manual": false,
      "inputRoots": [
        "weaponexp"
      ]
    },
    "workstats": {
      "model": "UserWorkStatsResponse",
      "manual": false,
      "inputRoots": [
        "workstats"
      ]
    },
    "revivesFull": {
      "model": "RevivesFullResponse",
      "manual": false,
      "inputRoots": [
        "revives",
        "_metadata"
      ]
    }
  },
  "company": {
    "applications": {
      "model": "CompanyApplicationsResponse",
      "manual": false,
      "inputRoots": [
        "applications"
      ]
    },
    "companies": {
      "model": "CompaniesResponse",
      "manual": false,
      "inputRoots": [
        "companies",
        "companies_timestamp",
        "companies_delay",
        "_metadata"
      ]
    },
    "employees": {
      "model": "CompanyEmployeesBundle",
      "manual": true,
      "inputRoots": [
        "company_employees",
        "employees"
      ]
    },
    "incomechart": {
      "model": "CompanyIncomeChartResponse",
      "manual": false,
      "inputRoots": [
        "incomechart"
      ]
    },
    "lookup": {
      "model": "CompanyLookupResponse",
      "manual": false,
      "inputRoots": [
        "selections"
      ]
    },
    "news": {
      "model": "NewsResponse",
      "manual": false,
      "inputRoots": [
        "news",
        "_metadata"
      ]
    },
    "profile": {
      "model": "CompanyProfileBundle",
      "manual": true,
      "inputRoots": [
        "company",
        "profile"
      ]
    },
    "search": {
      "model": "CompaniesSearchResponse",
      "manual": false,
      "inputRoots": [
        "search",
        "_metadata"
      ]
    },
    "stock": {
      "model": "CompanyStockResponse",
      "manual": false,
      "inputRoots": [
        "stock"
      ]
    },
    "timestamp": {
      "model": "TimestampResponse",
      "manual": false,
      "inputRoots": [
        "timestamp"
      ]
    }
  },
  "faction": {
    "applications": {
      "model": "FactionApplicationsResponse",
      "manual": false,
      "inputRoots": [
        "applications"
      ]
    },
    "armor": {
      "model": "FactionArmorBundle",
      "manual": true,
      "inputRoots": [
        "armor"
      ]
    },
    "attacks": {
      "model": "AttacksResponse",
      "manual": false,
      "inputRoots": [
        "attacks",
        "_metadata"
      ]
    },
    "attacksfull": {
      "model": "AttacksFullResponse",
      "manual": false,
      "inputRoots": [
        "attacks",
        "_metadata"
      ]
    },
    "balance": {
      "model": "FactionBalanceResponse",
      "manual": false,
      "inputRoots": [
        "balance"
      ]
    },
    "basic": {
      "model": "FactionBasicResponse",
      "manual": false,
      "inputRoots": [
        "basic"
      ]
    },
    "boosters": {
      "model": "FactionBoostersBundle",
      "manual": true,
      "inputRoots": [
        "boosters"
      ]
    },
    "caches": {
      "model": "FactionCachesBundle",
      "manual": true,
      "inputRoots": [
        "caches"
      ]
    },
    "cesium": {
      "model": "FactionCesiumBundle",
      "manual": true,
      "inputRoots": [
        "cesium"
      ]
    },
    "chain": {
      "model": "FactionOngoingChainResponse",
      "manual": false,
      "inputRoots": [
        "chain"
      ]
    },
    "chainreport": {
      "model": "FactionChainReportResponse",
      "manual": false,
      "inputRoots": [
        "chainreport"
      ]
    },
    "chains": {
      "model": "FactionChainsResponse",
      "manual": false,
      "inputRoots": [
        "chains",
        "_metadata"
      ]
    },
    "contributors": {
      "model": "FactionContributorsResponse",
      "manual": false,
      "inputRoots": [
        "contributors"
      ]
    },
    "crime": {
      "model": "FactionCrimeResponse",
      "manual": false,
      "inputRoots": [
        "crime"
      ]
    },
    "crimeexp": {
      "model": "FactionCrimeExpResponse",
      "manual": false,
      "inputRoots": [
        "crimeexp"
      ]
    },
    "crimes": {
      "model": "FactionCrimesResponse",
      "manual": false,
      "inputRoots": [
        "crimes",
        "_metadata"
      ]
    },
    "dirtbombs": {
      "model": "FactionWarfareDirtyBombsResponse",
      "manual": false,
      "inputRoots": [
        "dirtybombs"
      ]
    },
    "dirtybombs": {
      "model": "FactionWarfareDirtyBombsResponse",
      "manual": false,
      "inputRoots": [
        "dirtybombs"
      ]
    },
    "drugs": {
      "model": "FactionDrugsBundle",
      "manual": true,
      "inputRoots": [
        "drugs"
      ]
    },
    "headlines": {
      "model": "FactionHeadlinesResponse",
      "manual": false,
      "inputRoots": [
        "headlines"
      ]
    },
    "hof": {
      "model": "FactionHofResponse",
      "manual": false,
      "inputRoots": [
        "hof"
      ]
    },
    "inventory": {
      "model": "FactionInventoryResponse",
      "manual": false,
      "inputRoots": [
        "inventory_timestamp",
        "inventory",
        "_metadata"
      ]
    },
    "lookup": {
      "model": "FactionLookupResponse",
      "manual": false,
      "inputRoots": [
        "selections"
      ]
    },
    "medical": {
      "model": "FactionMedicalBundle",
      "manual": true,
      "inputRoots": [
        "medical"
      ]
    },
    "members": {
      "model": "FactionMembersResponse",
      "manual": false,
      "inputRoots": [
        "members"
      ]
    },
    "news": {
      "model": "FactionNewsResponse",
      "manual": false,
      "inputRoots": [
        "news",
        "_metadata"
      ]
    },
    "ochistory": {
      "model": "FactionOcHistoryResponse",
      "manual": false,
      "inputRoots": [
        "ochistory"
      ]
    },
    "positions": {
      "model": "FactionPositionsResponse",
      "manual": false,
      "inputRoots": [
        "positions"
      ]
    },
    "rackets": {
      "model": "FactionRacketsResponse",
      "manual": false,
      "inputRoots": [
        "rackets"
      ]
    },
    "raidreport": {
      "model": "FactionRaidWarReportResponse",
      "manual": false,
      "inputRoots": [
        "raidreport"
      ]
    },
    "raids": {
      "model": "FactionRaidsResponse",
      "manual": false,
      "inputRoots": [
        "raids",
        "_metadata"
      ]
    },
    "rankedwarreport": {
      "model": "FactionRankedWarReportResponse",
      "manual": false,
      "inputRoots": [
        "rankedwarreport"
      ]
    },
    "rankedwars": {
      "model": "FactionRankedWarResponse",
      "manual": false,
      "inputRoots": [
        "rankedwars",
        "_metadata"
      ]
    },
    "reports": {
      "model": "ReportsResponse",
      "manual": false,
      "inputRoots": [
        "reports",
        "_metadata"
      ]
    },
    "revives": {
      "model": "RevivesResponse",
      "manual": false,
      "inputRoots": [
        "revives",
        "_metadata"
      ]
    },
    "revivesfull": {
      "model": "RevivesFullResponse",
      "manual": false,
      "inputRoots": [
        "revives",
        "_metadata"
      ]
    },
    "search": {
      "model": "FactionSearchResponse",
      "manual": false,
      "inputRoots": [
        "search",
        "_metadata"
      ]
    },
    "stats": {
      "model": "FactionStatsResponse",
      "manual": false,
      "inputRoots": [
        "stats"
      ]
    },
    "temporary": {
      "model": "FactionTemporaryBundle",
      "manual": true,
      "inputRoots": [
        "temporary"
      ]
    },
    "territory": {
      "model": "FactionTerritoriesResponse",
      "manual": false,
      "inputRoots": [
        "territory"
      ]
    },
    "territoryownership": {
      "model": "FactionTerritoriesOwnershipResponse",
      "manual": false,
      "inputRoots": [
        "territoryOwnership"
      ]
    },
    "territorywarreport": {
      "model": "FactionTerritoryWarReportResponse",
      "manual": false,
      "inputRoots": [
        "territorywarreport"
      ]
    },
    "territorywars": {
      "model": "FactionTerritoryWarsHistoryResponse",
      "manual": false,
      "inputRoots": [
        "territorywars"
      ]
    },
    "timestamp": {
      "model": "TimestampResponse",
      "manual": false,
      "inputRoots": [
        "timestamp"
      ]
    },
    "upgrades": {
      "model": "FactionUpgradesResponse",
      "manual": false,
      "inputRoots": [
        "upgrades",
        "state"
      ]
    },
    "utilities": {
      "model": "FactionUtilitiesBundle",
      "manual": true,
      "inputRoots": [
        "utilities"
      ]
    },
    "warfare": {
      "model": "FactionWarfareResponse",
      "manual": false,
      "inputRoots": [
        "warfare",
        "_metadata"
      ]
    },
    "warfarechains": {
      "model": "FactionWarfareChainsResponse",
      "manual": false,
      "inputRoots": [
        "warfarechains",
        "_metadata"
      ]
    },
    "warfareraids": {
      "model": "FactionWarfareRaidsResponse",
      "manual": false,
      "inputRoots": [
        "warfareraids",
        "_metadata"
      ]
    },
    "warfareranked": {
      "model": "FactionWarfareRankedResponse",
      "manual": false,
      "inputRoots": [
        "warfareranked",
        "_metadata"
      ]
    },
    "warfareterritory": {
      "model": "FactionWarfareTerritoryWarsResponse",
      "manual": false,
      "inputRoots": [
        "warfareterritory",
        "_metadata"
      ]
    },
    "wars": {
      "model": "FactionWarsResponse",
      "manual": false,
      "inputRoots": [
        "pacts",
        "wars"
      ]
    },
    "weapons": {
      "model": "FactionWeaponsBundle",
      "manual": true,
      "inputRoots": [
        "weapons"
      ]
    },
    "revivesFull": {
      "model": "RevivesFullResponse",
      "manual": false,
      "inputRoots": [
        "revives",
        "_metadata"
      ]
    }
  },
  "forum": {
    "categories": {
      "model": "ForumCategoriesResponse",
      "manual": false,
      "inputRoots": [
        "categories"
      ]
    },
    "lookup": {
      "model": "ForumLookupResponse",
      "manual": false,
      "inputRoots": [
        "selections"
      ]
    },
    "posts": {
      "model": "ForumPostsResponse",
      "manual": false,
      "inputRoots": [
        "posts",
        "_metadata"
      ]
    },
    "search": {
      "model": "ForumSearchResponse",
      "manual": false,
      "inputRoots": [
        "search",
        "_metadata"
      ]
    },
    "thread": {
      "model": "ForumThreadResponse",
      "manual": false,
      "inputRoots": [
        "thread"
      ]
    },
    "threads": {
      "model": "ForumThreadsResponse",
      "manual": false,
      "inputRoots": [
        "threads",
        "_metadata"
      ]
    },
    "timestamp": {
      "model": "TimestampResponse",
      "manual": false,
      "inputRoots": [
        "timestamp"
      ]
    }
  },
  "key": {
    "info": {
      "model": "KeyInfoResponse",
      "manual": false,
      "inputRoots": [
        "info"
      ]
    },
    "log": {
      "model": "KeyLogResponse",
      "manual": false,
      "inputRoots": [
        "log"
      ]
    }
  },
  "market": {
    "auctionhouse": {
      "model": "AuctionHouseResponse",
      "manual": false,
      "inputRoots": [
        "auctionhouse",
        "auctionhouse_timestamp",
        "auctionhouse_delay",
        "_metadata"
      ]
    },
    "auctionhouselisting": {
      "model": "AuctionHouseListingResponse",
      "manual": false,
      "inputRoots": [
        "auctionhouselisting"
      ]
    },
    "bazaar": {
      "model": "MarketBazaarBundle",
      "manual": true,
      "inputRoots": [
        "bazaar"
      ]
    },
    "itemhistory": {
      "model": "MarketItemHistoryResponse",
      "manual": false,
      "inputRoots": [
        "itemhistory",
        "_metadata"
      ]
    },
    "itemmarket": {
      "model": "MarketItemMarketResponse",
      "manual": false,
      "inputRoots": [
        "itemmarket",
        "_metadata"
      ]
    },
    "lookup": {
      "model": "MarketLookupResponse",
      "manual": false,
      "inputRoots": [
        "selections"
      ]
    },
    "pointshistory": {
      "model": "MarketPointsHistoryResponse",
      "manual": false,
      "inputRoots": [
        "pointshistory",
        "_metadata"
      ]
    },
    "pointsmarket": {
      "model": "PointsMarketResponse",
      "manual": false,
      "inputRoots": [
        "pointsmarket"
      ]
    },
    "properties": {
      "model": "MarketPropertiesResponse",
      "manual": false,
      "inputRoots": [
        "properties",
        "properties_timestamp",
        "properties_delay",
        "_metadata"
      ]
    },
    "rentals": {
      "model": "MarketRentalsResponse",
      "manual": false,
      "inputRoots": [
        "rentals",
        "rentals_timestamp",
        "rentals_delay",
        "_metadata"
      ]
    },
    "timestamp": {
      "model": "TimestampResponse",
      "manual": false,
      "inputRoots": [
        "timestamp"
      ]
    }
  },
  "property": {
    "lookup": {
      "model": "PropertyLookupResponse",
      "manual": false,
      "inputRoots": [
        "selections"
      ]
    },
    "property": {
      "model": "PropertyPropertyResponse",
      "manual": false,
      "inputRoots": [
        "property"
      ]
    },
    "timestamp": {
      "model": "TimestampResponse",
      "manual": false,
      "inputRoots": [
        "timestamp"
      ]
    }
  },
  "racing": {
    "cars": {
      "model": "RacingCarsResponse",
      "manual": false,
      "inputRoots": [
        "cars"
      ]
    },
    "carupgrades": {
      "model": "RacingCarUpgradesResponse",
      "manual": false,
      "inputRoots": [
        "carupgrades"
      ]
    },
    "lookup": {
      "model": "RacingLookupResponse",
      "manual": false,
      "inputRoots": [
        "selections"
      ]
    },
    "race": {
      "model": "RacingRaceDetailsResponse",
      "manual": false,
      "inputRoots": [
        "race"
      ]
    },
    "races": {
      "model": "RacingRacesResponse",
      "manual": false,
      "inputRoots": [
        "races",
        "_metadata"
      ]
    },
    "records": {
      "model": "RacingTrackRecordsResponse",
      "manual": false,
      "inputRoots": [
        "records"
      ]
    },
    "timestamp": {
      "model": "TimestampResponse",
      "manual": false,
      "inputRoots": [
        "timestamp"
      ]
    },
    "tracks": {
      "model": "RacingTracksResponse",
      "manual": false,
      "inputRoots": [
        "tracks"
      ]
    }
  },
  "torn": {
    "attacklog": {
      "model": "AttackLogResponse",
      "manual": false,
      "inputRoots": [
        "attacklog",
        "_metadata"
      ]
    },
    "bank": {
      "model": "TornBankResponse",
      "manual": false,
      "inputRoots": [
        "bank"
      ]
    },
    "bounties": {
      "model": "TornBountiesResponse",
      "manual": false,
      "inputRoots": [
        "bounties",
        "bounties_timestamp",
        "bounties_delay",
        "_metadata"
      ]
    },
    "calendar": {
      "model": "TornCalendarResponse",
      "manual": false,
      "inputRoots": [
        "calendar"
      ]
    },
    "cards": {
      "model": "TornCardsResponse",
      "manual": false,
      "inputRoots": [
        "cards"
      ]
    },
    "cityshops": {
      "model": "TornCityShopsResponse",
      "manual": false,
      "inputRoots": [
        "cityshops"
      ]
    },
    "companies": {
      "model": "TornCompaniesResponse",
      "manual": false,
      "inputRoots": [
        "companies"
      ]
    },
    "competition": {
      "model": "TornCompetitionBundle",
      "manual": true,
      "inputRoots": [
        "competition"
      ]
    },
    "crimes": {
      "model": "TornCrimesResponse",
      "manual": false,
      "inputRoots": [
        "crimes"
      ]
    },
    "education": {
      "model": "TornEducationResponse",
      "manual": false,
      "inputRoots": [
        "education"
      ]
    },
    "elimination": {
      "model": "TornEliminationTeamsResponse",
      "manual": false,
      "inputRoots": [
        "elimination"
      ]
    },
    "eliminationteam": {
      "model": "TornEliminationTeamPlayersResponse",
      "manual": false,
      "inputRoots": [
        "eliminationteam",
        "_metadata"
      ]
    },
    "factionhof": {
      "model": "TornFactionHofResponse",
      "manual": false,
      "inputRoots": [
        "factionhof",
        "_metadata"
      ]
    },
    "factiontree": {
      "model": "TornFactionTreeResponse",
      "manual": false,
      "inputRoots": [
        "factionTree"
      ]
    },
    "gyms": {
      "model": "TornGymsResponse",
      "manual": false,
      "inputRoots": [
        "gyms"
      ]
    },
    "halloween": {
      "model": "TornHalloweenResponse",
      "manual": false,
      "inputRoots": [
        "halloween"
      ]
    },
    "headlines": {
      "model": "TornHeadlinesResponse",
      "manual": false,
      "inputRoots": [
        "headlines"
      ]
    },
    "hof": {
      "model": "TornHofResponse",
      "manual": false,
      "inputRoots": [
        "hof",
        "_metadata"
      ]
    },
    "honors": {
      "model": "TornHonorsResponse",
      "manual": false,
      "inputRoots": [
        "honors"
      ]
    },
    "itemammo": {
      "model": "TornItemAmmoResponse",
      "manual": false,
      "inputRoots": [
        "itemammo"
      ]
    },
    "itembonuses": {
      "model": "TornItemBonusesResponse",
      "manual": false,
      "inputRoots": [
        "itembonuses"
      ]
    },
    "itemdetails": {
      "model": "TornItemDetailsResponse",
      "manual": false,
      "inputRoots": [
        "itemdetails"
      ]
    },
    "itemmods": {
      "model": "TornItemModsResponse",
      "manual": false,
      "inputRoots": [
        "itemmods"
      ]
    },
    "items": {
      "model": "TornItemsResponse",
      "manual": false,
      "inputRoots": [
        "items"
      ]
    },
    "itemstats": {
      "model": "TornItemStatsResponse",
      "manual": false,
      "inputRoots": [
        "itemstats"
      ]
    },
    "logcategories": {
      "model": "TornLogCategoriesResponse",
      "manual": false,
      "inputRoots": [
        "logcategories"
      ]
    },
    "logtypes": {
      "model": "TornLogTypesResponse",
      "manual": false,
      "inputRoots": [
        "logtypes"
      ]
    },
    "lookup": {
      "model": "TornLookupResponse",
      "manual": false,
      "inputRoots": [
        "selections"
      ]
    },
    "medals": {
      "model": "TornMedalsResponse",
      "manual": false,
      "inputRoots": [
        "medals"
      ]
    },
    "merits": {
      "model": "TornMeritsResponse",
      "manual": false,
      "inputRoots": [
        "merits"
      ]
    },
    "museum": {
      "model": "TornMuseumResponse",
      "manual": false,
      "inputRoots": [
        "museum"
      ]
    },
    "organisedcrimes": {
      "model": "TornOrganisedCrimesBundle",
      "manual": true,
      "inputRoots": [
        "organisedcrimes"
      ]
    },
    "organizedcrimes": {
      "model": "TornOrganizedCrimeResponse",
      "manual": false,
      "inputRoots": [
        "organizedcrimes"
      ]
    },
    "pawnshop": {
      "model": "TornPawnshopBundle",
      "manual": true,
      "inputRoots": [
        "pawnshop"
      ]
    },
    "pokertables": {
      "model": "TornPokerTablesResponse",
      "manual": false,
      "inputRoots": [
        "pokertables"
      ]
    },
    "properties": {
      "model": "TornProperties",
      "manual": false,
      "inputRoots": [
        "properties"
      ]
    },
    "rankedwartemplates": {
      "model": "TornRankedWarTemplatesResponse",
      "manual": false,
      "inputRoots": [
        "rankedwartemplates"
      ]
    },
    "rockpaperscissors": {
      "model": "TornRockPaperScissorsResponse",
      "manual": false,
      "inputRoots": [
        "rockpaperscissors"
      ]
    },
    "searchforcash": {
      "model": "TornSearchForCashResponse",
      "manual": false,
      "inputRoots": [
        "searchforcash"
      ]
    },
    "shoplifting": {
      "model": "TornShopliftingResponse",
      "manual": false,
      "inputRoots": [
        "shoplifting"
      ]
    },
    "stats": {
      "model": "TornCityStatsResponse",
      "manual": false,
      "inputRoots": [
        "stats"
      ]
    },
    "stocks": {
      "model": "TornStocksBundle",
      "manual": true,
      "inputRoots": [
        "stocks"
      ]
    },
    "subcrimes": {
      "model": "TornSubcrimesResponse",
      "manual": false,
      "inputRoots": [
        "subcrimes"
      ]
    },
    "territory": {
      "model": "TornTerritoriesResponse",
      "manual": false,
      "inputRoots": [
        "territory",
        "_metadata"
      ]
    },
    "timestamp": {
      "model": "TimestampResponse",
      "manual": false,
      "inputRoots": [
        "timestamp"
      ]
    }
  }
} as const;
