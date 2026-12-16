/** Public facade inventory retained for exhaustive dispatch and coverage tests. */
export declare const facadeManifest: {
    readonly user: {
        readonly selections: readonly ["revivesFull", "search", "virus", "organizedcrimes", "snapshot", "ammo", "attacks", "attacksfull", "bars", "basic", "battlestats", "bazaar", "bounties", "calendar", "casino", "competition", "cooldowns", "crimes", "criminalrecord", "discord", "display", "education", "enlistedcars", "equipment", "events", "faction", "forumfeed", "forumfriends", "forumposts", "forumsubscribedthreads", "forumthreads", "gym", "hof", "honors", "icons", "inventory", "itemmods", "itemmod", "itemmarket", "job", "jobpoints", "jobranks", "bloodtype", "playerlists", "referrals", "list", "log", "lookup", "medals", "merits", "messages", "missions", "money", "newevents", "networth", "newmessages", "notifications", "organizedcrime", "perks", "personalstats", "profile", "properties", "property", "races", "racingrecords", "refills", "reports", "revives", "revivesfull", "skills", "stocks", "timestamp", "trade", "trades", "travel", "weaponexp", "workstats", "halloween", "travelinventory", "auctionhouse"];
        readonly options: readonly ["crime_id", "trade_id"];
        readonly methods: readonly [{
            readonly method: "search";
            readonly returnType: "UserSearchResponse";
            readonly selection: "search";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "virus";
            readonly returnType: "UserVirusResponse";
            readonly selection: "virus";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "organizedcrimes";
            readonly returnType: "UserOrganizedCrimesResponse";
            readonly selection: "organizedcrimes";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "snapshot";
            readonly returnType: "string";
            readonly selection: "snapshot";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "itemmod";
            readonly returnType: "UserItemModsResponse";
            readonly selection: "itemmod";
            readonly alias: "itemmods";
            readonly idArgument: false;
        }, {
            readonly method: "profile";
            readonly returnType: "UserProfileResponse";
            readonly selection: "profile";
            readonly alias: null;
            readonly idArgument: true;
        }, {
            readonly method: "basic";
            readonly returnType: "UserBasicResponse";
            readonly selection: "basic";
            readonly alias: null;
            readonly idArgument: true;
        }, {
            readonly method: "discord";
            readonly returnType: "UserDiscordResponse";
            readonly selection: "discord";
            readonly alias: null;
            readonly idArgument: true;
        }, {
            readonly method: "casino";
            readonly returnType: "UserCasinoResponse";
            readonly selection: "casino";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "faction";
            readonly returnType: "UserFactionResponse";
            readonly selection: "faction";
            readonly alias: null;
            readonly idArgument: true;
        }, {
            readonly method: "money";
            readonly returnType: "UserMoneyResponse";
            readonly selection: "money";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "bars";
            readonly returnType: "UserBarsResponse";
            readonly selection: "bars";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "cooldowns";
            readonly returnType: "UserCooldownsResponse";
            readonly selection: "cooldowns";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "ammo";
            readonly returnType: "UserAmmoResponse";
            readonly selection: "ammo";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "battlestats";
            readonly returnType: "UserBattleStatsResponse";
            readonly selection: "battlestats";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "equipment";
            readonly returnType: "UserEquipmentResponse";
            readonly selection: "equipment";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "missions";
            readonly returnType: "UserMissionsResponse";
            readonly selection: "missions";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "timestamp";
            readonly returnType: "TimestampResponse";
            readonly selection: "timestamp";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "notifications";
            readonly returnType: "UserNotificationsResponse";
            readonly selection: "notifications";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "icons";
            readonly returnType: "UserIconsResponse";
            readonly selection: "icons";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "enlistedcars";
            readonly returnType: "UserEnlistedCarsResponse";
            readonly selection: "enlistedcars";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "job";
            readonly returnType: "UserJobResponse";
            readonly selection: "job";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "jobpoints";
            readonly returnType: "UserJobPointsResponse";
            readonly selection: "jobpoints";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "bloodtype";
            readonly returnType: "UserBloodTypeResponse";
            readonly selection: "bloodtype";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "playerlists";
            readonly returnType: "UserPlayerListsResponse";
            readonly selection: "playerlists";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "referrals";
            readonly returnType: "UserReferralsResponse";
            readonly selection: "referrals";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "jobranks";
            readonly returnType: "UserJobRanksResponse";
            readonly selection: "jobranks";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "refills";
            readonly returnType: "UserRefillsResponse";
            readonly selection: "refills";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "skills";
            readonly returnType: "UserSkillsResponse";
            readonly selection: "skills";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "stocks";
            readonly returnType: "UserStocksResponse";
            readonly selection: "stocks";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "calendar";
            readonly returnType: "UserCalendarResponse";
            readonly selection: "calendar";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "lookup";
            readonly returnType: "UserLookupResponse";
            readonly selection: "lookup";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "events";
            readonly returnType: "UserEventsResponse";
            readonly selection: "events";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "newevents";
            readonly returnType: "UserNewEventsResponse";
            readonly selection: "newevents";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "messages";
            readonly returnType: "UserMessagesResponse";
            readonly selection: "messages";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "newmessages";
            readonly returnType: "UserNewMessagesResponse";
            readonly selection: "newmessages";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "races";
            readonly returnType: "UserRacesResponse";
            readonly selection: "races";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "attacks";
            readonly returnType: "AttacksResponse";
            readonly selection: "attacks";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "attacksfull";
            readonly returnType: "AttacksFullResponse";
            readonly selection: "attacksfull";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "revives";
            readonly returnType: "RevivesResponse";
            readonly selection: "revives";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "revivesfull";
            readonly returnType: "RevivesFullResponse";
            readonly selection: "revivesfull";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "hof";
            readonly returnType: "UserHofResponse";
            readonly selection: "hof";
            readonly alias: null;
            readonly idArgument: true;
        }, {
            readonly method: "bounties";
            readonly returnType: "UserBountiesResponse";
            readonly selection: "bounties";
            readonly alias: null;
            readonly idArgument: true;
        }, {
            readonly method: "properties";
            readonly returnType: "UserPropertiesResponse";
            readonly selection: "properties";
            readonly alias: null;
            readonly idArgument: true;
        }, {
            readonly method: "property";
            readonly returnType: "UserPropertyResponse";
            readonly selection: "property";
            readonly alias: null;
            readonly idArgument: true;
        }, {
            readonly method: "forumthreads";
            readonly returnType: "UserForumThreadsResponse";
            readonly selection: "forumthreads";
            readonly alias: null;
            readonly idArgument: true;
        }, {
            readonly method: "forumposts";
            readonly returnType: "UserForumPostsResponse";
            readonly selection: "forumposts";
            readonly alias: null;
            readonly idArgument: true;
        }, {
            readonly method: "forumsubscribedthreads";
            readonly returnType: "UserForumSubscribedThreadsResponse";
            readonly selection: "forumsubscribedthreads";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "forumfriends";
            readonly returnType: "UserForumFriendsResponse";
            readonly selection: "forumfriends";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "forumfeed";
            readonly returnType: "UserForumFeedResponse";
            readonly selection: "forumfeed";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "workstats";
            readonly returnType: "UserWorkStatsResponse";
            readonly selection: "workstats";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "merits";
            readonly returnType: "UserMeritsResponse";
            readonly selection: "merits";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "itemmarket";
            readonly returnType: "UserItemMarketResponse";
            readonly selection: "itemmarket";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "itemmods";
            readonly returnType: "UserItemModsResponse";
            readonly selection: "itemmods";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "organizedcrime";
            readonly returnType: "UserOrganizedCrimeResponse";
            readonly selection: "organizedcrime";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "education";
            readonly returnType: "UserEducationResponse";
            readonly selection: "education";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "competition";
            readonly returnType: "UserCompetitionResponse";
            readonly selection: "competition";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "weaponexp";
            readonly returnType: "UserWeaponExpResponse";
            readonly selection: "weaponexp";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "racingrecords";
            readonly returnType: "UserRacingRecordsResponse";
            readonly selection: "racingrecords";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "honors";
            readonly returnType: "UserHonorsResponse";
            readonly selection: "honors";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "medals";
            readonly returnType: "UserMedalsResponse";
            readonly selection: "medals";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "inventory";
            readonly returnType: "UserInventoryResponse";
            readonly selection: "inventory";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "trades";
            readonly returnType: "UserTradesResponse";
            readonly selection: "trades";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "trade";
            readonly returnType: "UserTradeResponse";
            readonly selection: "trade";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "travel";
            readonly returnType: "UserTravelResponse";
            readonly selection: "travel";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "display";
            readonly returnType: "UserDisplayResponse";
            readonly selection: "display";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "gym";
            readonly returnType: "UserGymResponse";
            readonly selection: "gym";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "perks";
            readonly returnType: "UserPerksResponse";
            readonly selection: "perks";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "criminalrecord";
            readonly returnType: "UserCriminalRecordResponse";
            readonly selection: "criminalrecord";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "bazaar";
            readonly returnType: "UserBazaarResponse";
            readonly selection: "bazaar";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "reports";
            readonly returnType: "ReportsResponse";
            readonly selection: "reports";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "crimes";
            readonly returnType: "UserCrimesResponse";
            readonly selection: "crimes";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "list";
            readonly returnType: "UserListResponse";
            readonly selection: "list";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "log";
            readonly returnType: "UserLogsResponse";
            readonly selection: "log";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "networth";
            readonly returnType: "UserNetworthResponse";
            readonly selection: "networth";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "personalstats";
            readonly returnType: "UserPersonalStatsResponse";
            readonly selection: "personalstats";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "halloween";
            readonly returnType: "UserHalloweenResponse";
            readonly selection: "halloween";
            readonly alias: null;
        }, {
            readonly method: "travelinventory";
            readonly returnType: "UserTravelInventoryResponse";
            readonly selection: "travelinventory";
            readonly alias: null;
        }, {
            readonly method: "auctionhouse";
            readonly returnType: "UserAuctionHouseResponse";
            readonly selection: "auctionhouse";
            readonly alias: null;
        }, {
            readonly method: "honorsDetailed";
            readonly returnType: "UserHonorsDetailedResponse";
            readonly selection: "honors";
            readonly alias: null;
        }, {
            readonly method: "medalsDetailed";
            readonly returnType: "UserMedalsDetailedResponse";
            readonly selection: "medals";
            readonly alias: null;
        }];
        readonly rawMethods: readonly [readonly ["searchRaw", "search"], readonly ["virusRaw", "virus"], readonly ["organizedcrimesRaw", "organizedcrimes"], readonly ["networthRaw", "networth"], readonly ["neweventsRaw", "newevents"], readonly ["missionsRaw", "missions"], readonly ["moneyRaw", "money"], readonly ["organizedcrimeRaw", "organizedcrime"], readonly ["perksRaw", "perks"], readonly ["newmessagesRaw", "newmessages"], readonly ["notificationsRaw", "notifications"], readonly ["listRaw", "list"], readonly ["logRaw", "log"], readonly ["jobpointsRaw", "jobpoints"], readonly ["bloodtypeRaw", "bloodtype"], readonly ["playerlistsRaw", "playerlists"], readonly ["referralsRaw", "referrals"], readonly ["jobranksRaw", "jobranks"], readonly ["meritsRaw", "merits"], readonly ["messagesRaw", "messages"], readonly ["lookupRaw", "lookup"], readonly ["medalsRaw", "medals"], readonly ["personalstatsRaw", "personalstats"], readonly ["stocksRaw", "stocks"], readonly ["timestampRaw", "timestamp"], readonly ["tradeRaw", "trade"], readonly ["tradesRaw", "trades"], readonly ["revivesfullRaw", "revivesfull"], readonly ["skillsRaw", "skills"], readonly ["workstatsRaw", "workstats"], readonly ["travelRaw", "travel"], readonly ["weaponexpRaw", "weaponexp"], readonly ["propertyRaw", "property"], readonly ["racesRaw", "races"], readonly ["profileRaw", "profile"], readonly ["propertiesRaw", "properties"], readonly ["reportsRaw", "reports"], readonly ["revivesRaw", "revives"], readonly ["racingrecordsRaw", "racingrecords"], readonly ["refillsRaw", "refills"], readonly ["cooldownsRaw", "cooldowns"], readonly ["crimesRaw", "crimes"], readonly ["calendarRaw", "calendar"], readonly ["casinoRaw", "casino"], readonly ["competitionRaw", "competition"], readonly ["displayRaw", "display"], readonly ["educationRaw", "education"], readonly ["criminalrecordRaw", "criminalrecord"], readonly ["discordRaw", "discord"], readonly ["attacksfullRaw", "attacksfull"], readonly ["barsRaw", "bars"], readonly ["ammoRaw", "ammo"], readonly ["attacksRaw", "attacks"], readonly ["bazaarRaw", "bazaar"], readonly ["bountiesRaw", "bounties"], readonly ["basicRaw", "basic"], readonly ["battlestatsRaw", "battlestats"], readonly ["enlistedcarsRaw", "enlistedcars"], readonly ["hofRaw", "hof"], readonly ["honorsRaw", "honors"], readonly ["forumthreadsRaw", "forumthreads"], readonly ["gymRaw", "gym"], readonly ["itemmarketRaw", "itemmarket"], readonly ["itemmodsRaw", "itemmods"], readonly ["jobRaw", "job"], readonly ["iconsRaw", "icons"], readonly ["inventoryRaw", "inventory"], readonly ["factionRaw", "faction"], readonly ["equipmentRaw", "equipment"], readonly ["eventsRaw", "events"], readonly ["forumpostsRaw", "forumposts"], readonly ["forumsubscribedthreadsRaw", "forumsubscribedthreads"], readonly ["forumfeedRaw", "forumfeed"], readonly ["forumfriendsRaw", "forumfriends"], readonly ["halloweenRaw", "halloween"], readonly ["travelinventoryRaw", "travelinventory"], readonly ["auctionhouseRaw", "auctionhouse"]];
    };
    readonly company: {
        readonly selections: readonly ["applications", "companies", "employees", "lookup", "news", "profile", "search", "snapshot", "stock", "incomechart", "timestamp"];
        readonly options: readonly [];
        readonly methods: readonly [{
            readonly method: "lookup";
            readonly returnType: "CompanyLookupResponse";
            readonly selection: "lookup";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "applications";
            readonly returnType: "CompanyApplicationsResponse";
            readonly selection: "applications";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "companies";
            readonly returnType: "CompaniesResponse";
            readonly selection: "companies";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "timestamp";
            readonly returnType: "TimestampResponse";
            readonly selection: "timestamp";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "profile";
            readonly returnType: "CompanyProfileBundle";
            readonly selection: "profile";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "detailed";
            readonly returnType: "CompanyDetailedBundle";
            readonly selection: "detailed";
            readonly alias: "profile";
            readonly idArgument: false;
        }, {
            readonly method: "employees";
            readonly returnType: "CompanyEmployeesBundle";
            readonly selection: "employees";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "news";
            readonly returnType: "NewsResponse";
            readonly selection: "news";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "search";
            readonly returnType: "CompaniesSearchResponse";
            readonly selection: "search";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "snapshot";
            readonly returnType: "string";
            readonly selection: "snapshot";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "incomechart";
            readonly returnType: "CompanyIncomeChartResponse";
            readonly selection: "incomechart";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "stock";
            readonly returnType: "CompanyStockResponse";
            readonly selection: "stock";
            readonly alias: null;
            readonly idArgument: false;
        }];
        readonly rawMethods: readonly [readonly ["applicationsRaw", "applications"], readonly ["companiesRaw", "companies"], readonly ["employeesRaw", "employees"], readonly ["lookupRaw", "lookup"], readonly ["newsRaw", "news"], readonly ["profileRaw", "profile"], readonly ["searchRaw", "search"], readonly ["incomechartRaw", "incomechart"], readonly ["stockRaw", "stock"], readonly ["timestampRaw", "timestamp"]];
    };
    readonly faction: {
        readonly selections: readonly ["revivesFull", "dirtybombs", "dirtbombs", "inventory", "warfarechains", "warfareraids", "warfareranked", "warfareterritory", "snapshot", "revives", "reports", "revivesfull", "stats", "search", "rankedwars", "rackets", "positions", "raidreport", "rankedwarreport", "raids", "utilities", "upgrades", "warfare", "weapons", "wars", "timestamp", "territory", "temporary", "territoryownership", "territorywars", "territorywarreport", "caches", "boosters", "cesium", "chainreport", "chain", "basic", "armor", "applications", "attacks", "balance", "attacksfull", "lookup", "hof", "medical", "news", "members", "drugs", "contributors", "chains", "crime", "crimes", "crimeexp", "headlines", "ochistory"];
        readonly options: readonly ["chain_id", "crime_id", "raid_war_id", "ranked_war_id", "territory_war_id"];
        readonly methods: readonly [{
            readonly method: "dirtybombs";
            readonly returnType: "FactionWarfareDirtyBombsResponse";
            readonly selection: "dirtybombs";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "inventory";
            readonly returnType: "FactionInventoryResponse";
            readonly selection: "inventory";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "warfarechains";
            readonly returnType: "FactionWarfareChainsResponse";
            readonly selection: "warfarechains";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "warfareraids";
            readonly returnType: "FactionWarfareRaidsResponse";
            readonly selection: "warfareraids";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "warfareranked";
            readonly returnType: "FactionWarfareRankedResponse";
            readonly selection: "warfareranked";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "warfareterritory";
            readonly returnType: "FactionWarfareTerritoryWarsResponse";
            readonly selection: "warfareterritory";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "snapshot";
            readonly returnType: "string";
            readonly selection: "snapshot";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "dirtbombs";
            readonly returnType: "FactionWarfareDirtyBombsResponse";
            readonly selection: "dirtbombs";
            readonly alias: "dirtybombs";
            readonly idArgument: false;
        }, {
            readonly method: "basic";
            readonly returnType: "FactionBasicResponse";
            readonly selection: "basic";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "members";
            readonly returnType: "FactionMembersResponse";
            readonly selection: "members";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "wars";
            readonly returnType: "FactionWarsResponse";
            readonly selection: "wars";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "rankedwars";
            readonly returnType: "FactionRankedWarResponse";
            readonly selection: "rankedwars";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "attacks";
            readonly returnType: "AttacksResponse";
            readonly selection: "attacks";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "attacksfull";
            readonly returnType: "AttacksFullResponse";
            readonly selection: "attacksfull";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "applications";
            readonly returnType: "FactionApplicationsResponse";
            readonly selection: "applications";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "armor";
            readonly returnType: "FactionArmorBundle";
            readonly selection: "armor";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "boosters";
            readonly returnType: "FactionBoostersBundle";
            readonly selection: "boosters";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "caches";
            readonly returnType: "FactionCachesBundle";
            readonly selection: "caches";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "cesium";
            readonly returnType: "FactionCesiumBundle";
            readonly selection: "cesium";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "lookup";
            readonly returnType: "FactionLookupResponse";
            readonly selection: "lookup";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "chain";
            readonly returnType: "FactionOngoingChainResponse";
            readonly selection: "chain";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "chains";
            readonly returnType: "FactionChainsResponse";
            readonly selection: "chains";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "chainreport";
            readonly returnType: "FactionChainReportResponse";
            readonly selection: "chainreport";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "balance";
            readonly returnType: "FactionBalanceResponse";
            readonly selection: "balance";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "contributors";
            readonly returnType: "FactionContributorsResponse";
            readonly selection: "contributors";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "crime";
            readonly returnType: "FactionCrimeResponse";
            readonly selection: "crime";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "crimeexp";
            readonly returnType: "FactionCrimeExpResponse";
            readonly selection: "crimeexp";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "crimes";
            readonly returnType: "FactionCrimesResponse";
            readonly selection: "crimes";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "drugs";
            readonly returnType: "FactionDrugsBundle";
            readonly selection: "drugs";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "rackets";
            readonly returnType: "FactionRacketsResponse";
            readonly selection: "rackets";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "medical";
            readonly returnType: "FactionMedicalBundle";
            readonly selection: "medical";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "hof";
            readonly returnType: "FactionHofResponse";
            readonly selection: "hof";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "positions";
            readonly returnType: "FactionPositionsResponse";
            readonly selection: "positions";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "search";
            readonly returnType: "FactionSearchResponse";
            readonly selection: "search";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "stats";
            readonly returnType: "FactionStatsResponse";
            readonly selection: "stats";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "raids";
            readonly returnType: "FactionRaidsResponse";
            readonly selection: "raids";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "raidreport";
            readonly returnType: "FactionRaidWarReportResponse";
            readonly selection: "raidreport";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "rankedwarreport";
            readonly returnType: "FactionRankedWarReportResponse";
            readonly selection: "rankedwarreport";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "reports";
            readonly returnType: "ReportsResponse";
            readonly selection: "reports";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "revives";
            readonly returnType: "RevivesResponse";
            readonly selection: "revives";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "revivesfull";
            readonly returnType: "RevivesFullResponse";
            readonly selection: "revivesfull";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "timestamp";
            readonly returnType: "TimestampResponse";
            readonly selection: "timestamp";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "temporary";
            readonly returnType: "FactionTemporaryBundle";
            readonly selection: "temporary";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "territory";
            readonly returnType: "FactionTerritoriesResponse";
            readonly selection: "territory";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "territoryownership";
            readonly returnType: "FactionTerritoriesOwnershipResponse";
            readonly selection: "territoryownership";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "territorywars";
            readonly returnType: "FactionTerritoryWarsHistoryResponse";
            readonly selection: "territorywars";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "territorywarreport";
            readonly returnType: "FactionTerritoryWarReportResponse";
            readonly selection: "territorywarreport";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "utilities";
            readonly returnType: "FactionUtilitiesBundle";
            readonly selection: "utilities";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "warfare";
            readonly returnType: "FactionWarfareResponse";
            readonly selection: "warfare";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "weapons";
            readonly returnType: "FactionWeaponsBundle";
            readonly selection: "weapons";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "news";
            readonly returnType: "FactionNewsResponse";
            readonly selection: "news";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "upgrades";
            readonly returnType: "FactionUpgradesResponse";
            readonly selection: "upgrades";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "headlines";
            readonly returnType: "FactionHeadlinesResponse";
            readonly selection: "headlines";
            readonly alias: null;
        }, {
            readonly method: "ochistory";
            readonly returnType: "FactionOcHistoryResponse";
            readonly selection: "ochistory";
            readonly alias: null;
        }];
        readonly rawMethods: readonly [readonly ["dirtybombsRaw", "dirtybombs"], readonly ["inventoryRaw", "inventory"], readonly ["warfarechainsRaw", "warfarechains"], readonly ["warfareraidsRaw", "warfareraids"], readonly ["warfarerankedRaw", "warfareranked"], readonly ["warfareterritoryRaw", "warfareterritory"], readonly ["revivesRaw", "revives"], readonly ["reportsRaw", "reports"], readonly ["revivesfullRaw", "revivesfull"], readonly ["statsRaw", "stats"], readonly ["searchRaw", "search"], readonly ["rankedwarsRaw", "rankedwars"], readonly ["racketsRaw", "rackets"], readonly ["positionsRaw", "positions"], readonly ["raidreportRaw", "raidreport"], readonly ["rankedwarreportRaw", "rankedwarreport"], readonly ["raidsRaw", "raids"], readonly ["utilitiesRaw", "utilities"], readonly ["upgradesRaw", "upgrades"], readonly ["warfareRaw", "warfare"], readonly ["weaponsRaw", "weapons"], readonly ["warsRaw", "wars"], readonly ["timestampRaw", "timestamp"], readonly ["territoryRaw", "territory"], readonly ["temporaryRaw", "temporary"], readonly ["territoryownershipRaw", "territoryownership"], readonly ["territorywarsRaw", "territorywars"], readonly ["territorywarreportRaw", "territorywarreport"], readonly ["cachesRaw", "caches"], readonly ["boostersRaw", "boosters"], readonly ["cesiumRaw", "cesium"], readonly ["chainreportRaw", "chainreport"], readonly ["chainRaw", "chain"], readonly ["basicRaw", "basic"], readonly ["armorRaw", "armor"], readonly ["applicationsRaw", "applications"], readonly ["attacksRaw", "attacks"], readonly ["balanceRaw", "balance"], readonly ["attacksfullRaw", "attacksfull"], readonly ["lookupRaw", "lookup"], readonly ["hofRaw", "hof"], readonly ["medicalRaw", "medical"], readonly ["newsRaw", "news"], readonly ["membersRaw", "members"], readonly ["drugsRaw", "drugs"], readonly ["contributorsRaw", "contributors"], readonly ["chainsRaw", "chains"], readonly ["crimeRaw", "crime"], readonly ["crimesRaw", "crimes"], readonly ["crimeexpRaw", "crimeexp"], readonly ["headlinesRaw", "headlines"], readonly ["ochistoryRaw", "ochistory"]];
    };
    readonly forum: {
        readonly selections: readonly ["thread", "threads", "timestamp", "categories", "lookup", "posts", "search"];
        readonly options: readonly ["category_ids", "thread_id"];
        readonly methods: readonly [{
            readonly method: "thread";
            readonly returnType: "ForumThreadResponse";
            readonly selection: "thread";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "categories";
            readonly returnType: "ForumCategoriesResponse";
            readonly selection: "categories";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "lookup";
            readonly returnType: "ForumLookupResponse";
            readonly selection: "lookup";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "threads";
            readonly returnType: "ForumThreadsResponse";
            readonly selection: "threads";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "posts";
            readonly returnType: "ForumPostsResponse";
            readonly selection: "posts";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "search";
            readonly returnType: "ForumSearchResponse";
            readonly selection: "search";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "timestamp";
            readonly returnType: "TimestampResponse";
            readonly selection: "timestamp";
            readonly alias: null;
            readonly idArgument: false;
        }];
        readonly rawMethods: readonly [readonly ["threadRaw", "thread"], readonly ["threadsRaw", "threads"], readonly ["timestampRaw", "timestamp"], readonly ["categoriesRaw", "categories"], readonly ["searchRaw", "search"], readonly ["lookupRaw", "lookup"], readonly ["postsRaw", "posts"]];
    };
    readonly key: {
        readonly selections: readonly ["log", "info"];
        readonly options: readonly [];
        readonly methods: readonly [{
            readonly method: "info";
            readonly returnType: "KeyInfoResponse";
            readonly selection: "info";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "log";
            readonly returnType: "KeyLogResponse";
            readonly selection: "log";
            readonly alias: null;
            readonly idArgument: false;
        }];
        readonly rawMethods: readonly [readonly ["logRaw", "log"], readonly ["infoRaw", "info"]];
    };
    readonly market: {
        readonly selections: readonly ["properties", "pointsmarket", "timestamp", "rentals", "lookup", "auctionhouselisting", "auctionhouse", "itemmarket", "bazaar", "pointshistory", "itemhistory"];
        readonly options: readonly ["property_type_id"];
        readonly methods: readonly [{
            readonly method: "bazaar";
            readonly returnType: "MarketBazaarBundle";
            readonly selection: "bazaar";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "lookup";
            readonly returnType: "MarketLookupResponse";
            readonly selection: "lookup";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "timestamp";
            readonly returnType: "TimestampResponse";
            readonly selection: "timestamp";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "pointsmarket";
            readonly returnType: "PointsMarketResponse";
            readonly selection: "pointsmarket";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "properties";
            readonly returnType: "MarketPropertiesResponse";
            readonly selection: "properties";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "rentals";
            readonly returnType: "MarketRentalsResponse";
            readonly selection: "rentals";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "itemmarket";
            readonly returnType: "MarketItemMarketResponse";
            readonly selection: "itemmarket";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "auctionhouse";
            readonly returnType: "AuctionHouseResponse";
            readonly selection: "auctionhouse";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "auctionhouselisting";
            readonly returnType: "AuctionHouseListingResponse";
            readonly selection: "auctionhouselisting";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "pointshistory";
            readonly returnType: "MarketPointsHistoryResponse";
            readonly selection: "pointshistory";
            readonly alias: null;
        }, {
            readonly method: "itemhistory";
            readonly returnType: "MarketItemHistoryResponse";
            readonly selection: "itemhistory";
            readonly alias: null;
        }];
        readonly rawMethods: readonly [readonly ["propertiesRaw", "properties"], readonly ["pointsmarketRaw", "pointsmarket"], readonly ["timestampRaw", "timestamp"], readonly ["rentalsRaw", "rentals"], readonly ["lookupRaw", "lookup"], readonly ["auctionhouselistingRaw", "auctionhouselisting"], readonly ["auctionhouseRaw", "auctionhouse"], readonly ["itemmarketRaw", "itemmarket"], readonly ["bazaarRaw", "bazaar"], readonly ["pointshistoryRaw", "pointshistory"], readonly ["itemhistoryRaw", "itemhistory"]];
    };
    readonly property: {
        readonly selections: readonly ["timestamp", "property", "lookup"];
        readonly options: readonly [];
        readonly methods: readonly [{
            readonly method: "property";
            readonly returnType: "PropertyPropertyResponse";
            readonly selection: "property";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "lookup";
            readonly returnType: "PropertyLookupResponse";
            readonly selection: "lookup";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "timestamp";
            readonly returnType: "TimestampResponse";
            readonly selection: "timestamp";
            readonly alias: null;
            readonly idArgument: false;
        }];
        readonly rawMethods: readonly [readonly ["timestampRaw", "timestamp"], readonly ["propertyRaw", "property"], readonly ["lookupRaw", "lookup"]];
    };
    readonly racing: {
        readonly selections: readonly ["records", "races", "tracks", "timestamp", "carupgrades", "cars", "race", "lookup"];
        readonly options: readonly ["race_id", "track_id"];
        readonly methods: readonly [{
            readonly method: "race";
            readonly returnType: "RacingRaceDetailsResponse";
            readonly selection: "race";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "races";
            readonly returnType: "RacingRacesResponse";
            readonly selection: "races";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "records";
            readonly returnType: "RacingTrackRecordsResponse";
            readonly selection: "records";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "tracks";
            readonly returnType: "RacingTracksResponse";
            readonly selection: "tracks";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "cars";
            readonly returnType: "RacingCarsResponse";
            readonly selection: "cars";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "carupgrades";
            readonly returnType: "RacingCarUpgradesResponse";
            readonly selection: "carupgrades";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "lookup";
            readonly returnType: "RacingLookupResponse";
            readonly selection: "lookup";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "timestamp";
            readonly returnType: "TimestampResponse";
            readonly selection: "timestamp";
            readonly alias: null;
            readonly idArgument: false;
        }];
        readonly rawMethods: readonly [readonly ["recordsRaw", "records"], readonly ["racesRaw", "races"], readonly ["tracksRaw", "tracks"], readonly ["timestampRaw", "timestamp"], readonly ["carupgradesRaw", "carupgrades"], readonly ["carsRaw", "cars"], readonly ["raceRaw", "race"], readonly ["lookupRaw", "lookup"]];
    };
    readonly torn: {
        readonly selections: readonly ["museum", "merits", "medals", "organisedcrimes", "pawnshop", "organizedcrimes", "itemstats", "items", "logcategories", "lookup", "logtypes", "stocks", "stats", "subcrimes", "timestamp", "territory", "properties", "pokertables", "rockpaperscissors", "shoplifting", "searchforcash", "companies", "cityshops", "competition", "education", "crimes", "bank", "attacklog", "bounties", "cards", "calendar", "honors", "itembonuses", "hof", "itemammo", "itemmods", "itemdetails", "eliminationteam", "elimination", "factionhof", "gyms", "factiontree", "halloween", "headlines", "rankedwartemplates"];
        readonly options: readonly ["crime_id", "ids", "log_category_id", "stock_id"];
        readonly methods: readonly [{
            readonly method: "museum";
            readonly returnType: "TornMuseumResponse";
            readonly selection: "museum";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "calendar";
            readonly returnType: "TornCalendarResponse";
            readonly selection: "calendar";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "items";
            readonly returnType: "TornItemsResponse";
            readonly selection: "items";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "itembonuses";
            readonly returnType: "TornItemBonusesResponse";
            readonly selection: "itembonuses";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "honors";
            readonly returnType: "TornHonorsResponse";
            readonly selection: "honors";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "medals";
            readonly returnType: "TornMedalsResponse";
            readonly selection: "medals";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "logcategories";
            readonly returnType: "TornLogCategoriesResponse";
            readonly selection: "logcategories";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "logtypes";
            readonly returnType: "TornLogTypesResponse";
            readonly selection: "logtypes";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "merits";
            readonly returnType: "TornMeritsResponse";
            readonly selection: "merits";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "itemammo";
            readonly returnType: "TornItemAmmoResponse";
            readonly selection: "itemammo";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "itemmods";
            readonly returnType: "TornItemModsResponse";
            readonly selection: "itemmods";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "properties";
            readonly returnType: "TornProperties";
            readonly selection: "properties";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "stocks";
            readonly returnType: "TornStocksBundle";
            readonly selection: "stocks";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "stock";
            readonly returnType: "TornStockBundle";
            readonly selection: "stocks";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "bounties";
            readonly returnType: "TornBountiesResponse";
            readonly selection: "bounties";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "bank";
            readonly returnType: "TornBankResponse";
            readonly selection: "bank";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "attacklog";
            readonly returnType: "AttackLogResponse";
            readonly selection: "attacklog";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "cards";
            readonly returnType: "TornCardsResponse";
            readonly selection: "cards";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "cityshops";
            readonly returnType: "TornCityShopsResponse";
            readonly selection: "cityshops";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "companies";
            readonly returnType: "TornCompaniesResponse";
            readonly selection: "companies";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "gyms";
            readonly returnType: "TornGymsResponse";
            readonly selection: "gyms";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "itemstats";
            readonly returnType: "TornItemStatsResponse";
            readonly selection: "itemstats";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "itemdetails";
            readonly returnType: "TornItemDetailsResponse";
            readonly selection: "itemdetails";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "pawnshop";
            readonly returnType: "TornPawnshopBundle";
            readonly selection: "pawnshop";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "pokertables";
            readonly returnType: "TornPokerTablesResponse";
            readonly selection: "pokertables";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "lookup";
            readonly returnType: "TornLookupResponse";
            readonly selection: "lookup";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "timestamp";
            readonly returnType: "TimestampResponse";
            readonly selection: "timestamp";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "competition";
            readonly returnType: "TornCompetitionBundle";
            readonly selection: "competition";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "crimes";
            readonly returnType: "TornCrimesResponse";
            readonly selection: "crimes";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "education";
            readonly returnType: "TornEducationResponse";
            readonly selection: "education";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "elimination";
            readonly returnType: "TornEliminationTeamsResponse";
            readonly selection: "elimination";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "eliminationteam";
            readonly returnType: "TornEliminationTeamPlayersResponse";
            readonly selection: "eliminationteam";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "factionhof";
            readonly returnType: "TornFactionHofResponse";
            readonly selection: "factionhof";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "factiontree";
            readonly returnType: "TornFactionTreeResponse";
            readonly selection: "factiontree";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "hof";
            readonly returnType: "TornHofResponse";
            readonly selection: "hof";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "organisedcrimes";
            readonly returnType: "TornOrganisedCrimesBundle";
            readonly selection: "organisedcrimes";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "organizedcrimes";
            readonly returnType: "TornOrganizedCrimeResponse";
            readonly selection: "organizedcrimes";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "rockpaperscissors";
            readonly returnType: "TornRockPaperScissorsResponse";
            readonly selection: "rockpaperscissors";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "searchforcash";
            readonly returnType: "TornSearchForCashResponse";
            readonly selection: "searchforcash";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "shoplifting";
            readonly returnType: "TornShopliftingResponse";
            readonly selection: "shoplifting";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "stats";
            readonly returnType: "TornCityStatsResponse";
            readonly selection: "stats";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "subcrimes";
            readonly returnType: "TornSubcrimesResponse";
            readonly selection: "subcrimes";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "territory";
            readonly returnType: "TornTerritoriesResponse";
            readonly selection: "territory";
            readonly alias: null;
            readonly idArgument: false;
        }, {
            readonly method: "halloween";
            readonly returnType: "TornHalloweenResponse";
            readonly selection: "halloween";
            readonly alias: null;
        }, {
            readonly method: "headlines";
            readonly returnType: "TornHeadlinesResponse";
            readonly selection: "headlines";
            readonly alias: null;
        }, {
            readonly method: "rankedwartemplates";
            readonly returnType: "TornRankedWarTemplatesResponse";
            readonly selection: "rankedwartemplates";
            readonly alias: null;
        }];
        readonly rawMethods: readonly [readonly ["museumRaw", "museum"], readonly ["meritsRaw", "merits"], readonly ["medalsRaw", "medals"], readonly ["organisedcrimesRaw", "organisedcrimes"], readonly ["pawnshopRaw", "pawnshop"], readonly ["organizedcrimesRaw", "organizedcrimes"], readonly ["itemstatsRaw", "itemstats"], readonly ["itemsRaw", "items"], readonly ["logcategoriesRaw", "logcategories"], readonly ["lookupRaw", "lookup"], readonly ["logtypesRaw", "logtypes"], readonly ["stocksRaw", "stocks"], readonly ["statsRaw", "stats"], readonly ["subcrimesRaw", "subcrimes"], readonly ["timestampRaw", "timestamp"], readonly ["territoryRaw", "territory"], readonly ["propertiesRaw", "properties"], readonly ["pokertablesRaw", "pokertables"], readonly ["rockpaperscissorsRaw", "rockpaperscissors"], readonly ["shopliftingRaw", "shoplifting"], readonly ["searchforcashRaw", "searchforcash"], readonly ["companiesRaw", "companies"], readonly ["cityshopsRaw", "cityshops"], readonly ["competitionRaw", "competition"], readonly ["educationRaw", "education"], readonly ["crimesRaw", "crimes"], readonly ["bankRaw", "bank"], readonly ["attacklogRaw", "attacklog"], readonly ["bountiesRaw", "bounties"], readonly ["cardsRaw", "cards"], readonly ["calendarRaw", "calendar"], readonly ["itembonusesRaw", "itembonuses"], readonly ["honorsRaw", "honors"], readonly ["hofRaw", "hof"], readonly ["itemammoRaw", "itemammo"], readonly ["itemmodsRaw", "itemmods"], readonly ["itemdetailsRaw", "itemdetails"], readonly ["eliminationteamRaw", "eliminationteam"], readonly ["eliminationRaw", "elimination"], readonly ["factionhofRaw", "factionhof"], readonly ["gymsRaw", "gyms"], readonly ["factiontreeRaw", "factiontree"], readonly ["halloweenRaw", "halloween"], readonly ["headlinesRaw", "headlines"], readonly ["rankedwartemplatesRaw", "rankedwartemplates"]];
    };
};
