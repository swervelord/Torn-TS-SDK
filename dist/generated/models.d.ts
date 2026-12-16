import type { Integer, JsonValue } from '../types.js';
export type AmmoId = Integer;
export type ApiError = (ErrorUnknown) | (ErrorKeyEmpty) | (ErrorIncorrectKey) | (ErrorWrongType) | (ErrorWrongFields) | (ErrorTooManyRequests) | (ErrorIncorrectId) | (ErrorIncorrectIdEntityRelation) | (ErrorIpBlocked) | (ErrorApiDisabled) | (ErrorKeyOwnerInFederalJail) | (ErrorKeyChangeCooldown) | (ErrorKeyReadError) | (ErrorKeyTemporaryDisabled) | (ErrorDailyReadLimitReached) | (ErrorLogUnavailable) | (ErrorAccessLevelTooLow) | (ErrorBackendError) | (ErrorApiKeyPaused) | (ErrorMustMigrateToCrimesV2) | (ErrorRaceNotFinished) | (ErrorIncorrectCategory) | (ErrorOnlyAvailableInApiV1) | (ErrorOnlyAvailableInApiV2) | (ErrorClosedTemporarily) | (ErrorInvalidStatRequested) | (ErrorOnlyCategoryOrStatsAllowed) | (ErrorMustMigrateToOrganizedCrimesV2) | (ErrorIncorrectLogId) | (ErrorCategorySelectionUnavailableForInteractionLogs) | (ErrorFileDoesNotExist) | (ErrorCityStatsCronFailed) | (ErrorEndpointClosedUntilAttackingPeriod) | (ErrorNoCompetitionAvailable);
export type ApiError400 = (ErrorWrongFields) | (ErrorIncorrectCategory) | (ErrorOnlyAvailableInApiV1) | (ErrorOnlyAvailableInApiV2) | (ErrorInvalidStatRequested) | (ErrorOnlyCategoryOrStatsAllowed) | (ErrorIncorrectLogId) | (ErrorCategorySelectionUnavailableForInteractionLogs);
export type ApiError401 = (ErrorKeyEmpty) | (ErrorIncorrectKey);
export type ApiError403 = (ErrorIncorrectIdEntityRelation) | (ErrorIpBlocked) | (ErrorKeyOwnerInFederalJail) | (ErrorKeyTemporaryDisabled) | (ErrorLogUnavailable) | (ErrorAccessLevelTooLow) | (ErrorApiKeyPaused);
export type ApiError404 = (ErrorWrongType) | (ErrorIncorrectId) | (ErrorFileDoesNotExist) | (ErrorCityStatsCronFailed) | (ErrorNoCompetitionAvailable);
export type ApiError409 = (ErrorMustMigrateToCrimesV2) | (ErrorRaceNotFinished) | (ErrorMustMigrateToOrganizedCrimesV2) | (ErrorEndpointClosedUntilAttackingPeriod);
export type ApiError429 = (ErrorTooManyRequests) | (ErrorKeyChangeCooldown) | (ErrorDailyReadLimitReached);
export type ApiError500 = (ErrorUnknown) | (ErrorKeyReadError) | (ErrorBackendError);
export type ApiError503 = (ErrorApiDisabled) | (ErrorClosedTemporarily);
export type ApiFiltersAttacksRevivesEnum = "incoming" | "outgoing" | "idFilter" | (string & {});
export type ApiKeyAccessTypeEnum = "Custom" | "Public Only" | "Minimal Access" | "Limited Access" | "Full Access" | (string & {});
export type ApplicationStatusEnum = "accepted" | "declined" | "withdrawn" | "active" | (string & {});
export type Attack = {
    "id": AttackId;
    "code": AttackCode; /** Attack start timestamp. */
    "started": Integer; /** Attack end timestamp. */
    "ended": Integer;
    "attacker": (AttackPlayer) | (null);
    "defender": AttackPlayer;
    "result": FactionAttackResult;
    "respect_gain": number;
    "respect_loss": number; /** Important! Starting January 1st, 2027, the value '0' will be replaced with 'null'. */
    "chain": (Integer) | (null); /** This is an experimental flag which should help determine 'assist' attacks which have not contributed to the chain. For example, attacks such as where the opponent lost to someoene else before the attacker could finish the attack. This flag might not work entirely correctly, so use with caution. */
    "is_interrupted": boolean;
    "is_stealthed": boolean;
    "is_raid": boolean;
    "is_ranked_war": boolean;
    "is_territory_war": boolean;
    "territory_war_id": (TerritoryWarId) | (null);
    "finishing_hit_effects": Array<AttackingFinishingHitEffects>;
    "modifiers": {
        "fair_fight": number;
        "war": number;
        "retaliation": number;
        "group": number;
        "overseas": number;
        "chain": number;
        "warlord": number;
    };
};
export type AttackActionEnum = "attackerhosp" | "busy" | "critical hit" | "attackerjail" | "escapefail" | "hit" | "hosp" | "joinfight" | "leave" | "loot" | "lost" | "missed" | "mug" | "noAmmo" | "onItemUseEff" | "opponenthosp" | "opponentjail" | "paralyzed" | "reload" | "runaway" | "specialTemp" | "specialTempI" | "stalemate" | "startfight" | "stunned" | "suppressed" | "timeout" | "won" | (string & {});
export type AttackCode = string;
export type AttackFinishingHitEffect = "proficience" | "stricken" | "revitalize" | "warlord" | "plunder" | "irradiate" | (string & {});
export type AttackId = Integer;
export type AttackingFinishingHitEffects = {
    "name": AttackFinishingHitEffect; /** Advanced weapon bonus value in percentage. */
    "value": Integer;
};
export type AttackLog = {
    "text": string;
    "timestamp": Integer;
    "action": AttackActionEnum;
    "icon": string; /** This value is null in stealthed attacks. */
    "attacker": (AttackLogAttacker) | (null); /** This value is null in stealthed attacks. */
    "defender": (AttackLogDefender) | (null); /** This field only exists if the attacker is stealthed and they used a temporary item. It is null if the item could not be resolved. */
    "attacker_item"?: (AttackLogItem) | (null) | null;
};
export type AttackLogAttacker = {
    "id": UserId;
    "name": string; /** This value is null if there was no item being used in this turn or during this effect. */
    "item": (AttackLogItem) | (null);
};
export type AttackLogDefender = {
    "id": UserId;
    "name": string;
};
export type AttackLogItem = {
    "id": ItemId;
    "name": string;
};
export type AttackLogResponse = {
    "attacklog": {
        "log": Array<AttackLog>;
        "summary": Array<AttackLogSummary>;
    };
    "_metadata": RequestMetadataWithLinks;
};
export type AttackLogSummary = {
    "id": (UserId) | (null);
    "name": (string) | (null);
    "hits": Integer;
    "misses": Integer;
    "damage": Integer;
};
export type AttackPlayer = {
    "id": UserId;
    "name": string;
    "level": Integer;
    "faction": (UserFactionBasic) | (null);
};
export type AttackPlayerSimplified = {
    "id": UserId;
    "faction_id": (FactionId) | (null);
};
export type AttacksFullResponse = {
    "attacks": Array<AttackSimplified>;
    "_metadata": RequestMetadataWithLinks;
};
export type AttackSimplified = {
    "id": AttackId;
    "code": AttackCode; /** Attack start timestamp. */
    "started": Integer; /** Attack end timestamp. */
    "ended": Integer;
    "attacker": (AttackPlayerSimplified) | (null);
    "defender": AttackPlayerSimplified;
    "result": FactionAttackResult;
    "respect_gain": number;
    "respect_loss": number;
};
export type AttacksResponse = {
    "attacks": Array<Attack>;
    "_metadata": RequestMetadataWithLinks;
};
export type AuctionHouseListing = {
    "id": AuctionListingId;
    "seller": BasicUser;
    "buyer": BasicUser; /** Timestamp when the auction ended. */
    "timestamp": Integer;
    "price": Integer;
    "bids": Integer;
    "item": (AuctionHouseStackableItem) | (TornItemDetails);
};
export type AuctionHouseListingResponse = {
    "auctionhouselisting": AuctionHouseListing;
};
export type AuctionHouseResponse = {
    "auctionhouse": Array<AuctionHouseListing>;
    "auctionhouse_timestamp"?: Integer | null;
    "auctionhouse_delay"?: Integer | null;
    "_metadata": RequestMetadataWithLinks;
};
export type AuctionHouseStackableItem = {
    "id": ItemId;
    "uid": ItemUid;
    "name": string;
    "type": TornItemTypeEnum;
};
export type AuctionListingId = Integer;
export type AwardCrimesVersionEnum = "v1" | "v2" | (string & {});
export type BasicProperty = {
    "id": PropertyTypeId;
    "name": string;
};
export type BasicUser = {
    "id": UserId;
    "name": string;
};
export type Bazaar = {
    "id": UserId;
    "name": string;
    "is_open": boolean;
};
export type BazaarAdvancedItemSales = (Bazaar) & ({
    "advanced_item_sales": Integer;
});
export type BazaarBargainSales = (Bazaar) & ({
    "bargain_sales": Integer;
});
export type BazaarBulkSales = (Bazaar) & ({
    "bulk_sales": Integer;
});
export type BazaarDollarSales = (Bazaar) & ({
    "dollar_sales": Integer;
});
export type BazaarRecentFavorites = (Bazaar) & ({
    "recent_favorites": Integer;
});
export type BazaarResponse = {
    "bazaar": (BazaarWeekly) | (BazaarSpecialized);
};
export type BazaarResponseSpecialized = {
    "bazaar": BazaarSpecialized;
};
export type BazaarSpecialized = {
    "specialized": Array<BazaarWeeklyCustomers>;
};
export type BazaarTotalFavorites = (Bazaar) & ({
    "total_favorites": Integer;
});
export type BazaarWeekly = {
    "busiest": Array<BazaarWeeklyCustomers>;
    "most_popular": Array<BazaarTotalFavorites>;
    "trending": Array<BazaarRecentFavorites>;
    "top_grossing": Array<BazaarWeeklyIncome>;
    "bulk": Array<BazaarBulkSales>;
    "advanced_item": Array<BazaarAdvancedItemSales>;
    "bargain": Array<BazaarBargainSales>;
    "dollar_sale": Array<BazaarDollarSales>;
};
export type BazaarWeeklyCustomers = (Bazaar) & ({
    "weekly_customers": Integer;
});
export type BazaarWeeklyIncome = (Bazaar) & ({
    "weekly_income": Integer;
});
export type Bounty = {
    "target_id": UserId;
    "target_name": string;
    "target_level": Integer;
    "lister_id": (UserId) | (null); /** If the bounty is anonymous this field is null. */
    "lister_name": (string) | (null);
    "reward": Integer;
    "reason": (string) | (null);
    "quantity": Integer;
    "is_anonymous": boolean;
    "valid_until": Integer;
};
export type ChainId = Integer;
export type CityShopId = Integer;
export type CompaniesResponse = {
    "companies": Array<CompanyProfile>;
    "companies_timestamp": Integer; /** The minimum amount of time needed before the cache timestamp can change. */
    "companies_delay": Integer;
    "_metadata": RequestMetadataWithLinksAndTotal;
};
export type CompaniesSearchResponse = {
    "search": Array<CompanySearchProfile>;
    "_metadata": RequestMetadataWithLinks;
};
export type CompanyApplication = {
    "player": CompanyApplicationPlayer;
    "message": (string) | (null);
    "expires_at": Integer;
    "status": ApplicationStatusEnum;
};
export type CompanyApplicationPlayer = {
    "id": UserId;
    "name": string;
    "level": Integer;
    "stats": CompanyApplicationPlayerStats;
};
export type CompanyApplicationPlayerStats = {
    "manual_labor": Integer;
    "intelligence": Integer;
    "endurance": Integer;
};
export type CompanyApplicationsResponse = {
    "applications": Array<CompanyApplication>;
};
export type CompanyCustomers = {
    "daily": Integer;
    "weekly": Integer;
};
export type CompanyDirector = {
    "id": UserId;
    "name": string;
    "status": UserStatus;
    "last_action": UserLastAction;
};
export type CompanyEmployee = {
    "id": UserId;
    "name": string;
    "position": CompanyEmployeePosition;
    "days_in_company": Integer;
    "status": UserStatus;
    "last_action": UserLastAction;
};
export type CompanyEmployeeEffectiveness = {
    "working_stats": Integer;
    "settled_in": Integer;
    "book": Integer;
    "merits": Integer;
    "director_education": Integer;
    "management": Integer;
    "wrong_gender": Integer;
    "addiction": Integer;
    "inactivity": Integer;
    "total": Integer;
};
export type CompanyEmployeeExtended = (CompanyEmployee) & ({
    "stats": CompanyEmployeeStats;
    "effectiveness": CompanyEmployeeEffectiveness;
});
export type CompanyEmployeeFull = (CompanyEmployeeExtended) & ({
    "joined_at": Integer;
    "wage": Integer; /** This value is null if you don't have a secretary. */
    "value": (Integer) | (null);
});
export type CompanyEmployeePosition = {
    "id": CompanyPositionId;
    "name": string;
};
export type CompanyEmployees = {
    "hired": Integer;
    "capacity": Integer;
};
export type CompanyEmployeesResponse = {
    "employees": Array<(CompanyEmployee) | (CompanyEmployeeExtended) | (CompanyEmployeeFull)>;
};
export type CompanyEmployeesResponseBasic = {
    "employees": Array<CompanyEmployee>;
};
export type CompanyEmployeeStats = {
    "manual_labor": Integer;
    "intelligence": Integer;
    "endurance": Integer;
};
export type CompanyId = Integer;
export type CompanyIncome = {
    "daily": Integer;
    "weekly": Integer;
};
export type CompanyIncomeChart = {
    "chart": Array<CompanyIncomeChartDay>;
    "totals": CompanyIncomeChartTotals;
};
export type CompanyIncomeChartCategoryEnum = "month" | "full" | (string & {});
export type CompanyIncomeChartDay = {
    "timestamp": Integer;
    "income": Integer;
    "stock": Array<CompanyIncomeChartStock>;
};
export type CompanyIncomeChartResponse = {
    "incomechart": CompanyIncomeChart;
};
export type CompanyIncomeChartStock = {
    "id": CompanyStockId;
    "income": Integer;
    "amount": Integer;
};
export type CompanyIncomeChartTotals = {
    "income": Integer;
    "amount": Integer;
    "stock": Array<CompanyIncomeChartStock>;
};
export type CompanyLookupResponse = {
    "selections": Array<CompanySelectionName>;
};
export type CompanyNewsCategory = "main" | "funds" | "training" | "employees" | "all" | (string & {});
export type CompanyPositionId = Integer;
export type CompanyProfile = {
    "id": CompanyId;
    "name": string;
    "created_at": Integer;
    "days_old": Integer;
    "image": (string) | (null);
    "type": CompanyType;
    "rating": Integer;
    "director": CompanyDirector;
    "employees": CompanyEmployees;
    "income": CompanyIncome;
    "customers": CompanyCustomers;
    "applications_allowed": boolean;
};
export type CompanyProfileExtended = (CompanyProfile) & ({
    "funds": Integer;
    "popularity": Integer;
    "efficiency": Integer;
    "environment": Integer;
    "trains": Integer;
    "advertisement_budget": Integer;
    "upgrades": CompanyUpgrades;
    "value": Integer;
});
export type CompanyProfileExtendedResponse = {
    "profile": CompanyProfileExtended;
};
export type CompanyProfileResponse = {
    "profile": CompanyProfile;
};
export type CompanyProfileResponseMixed = {
    "profile": (CompanyProfile) | (CompanyProfileExtended);
};
export type CompanySearchProfile = {
    "id": CompanyId;
    "name": string;
    "created_at": Integer;
    "days_old": Integer;
    "image": (string) | (null);
    "type": CompanyType;
    "rating": Integer;
    "employees": CompanyEmployees;
    "income": CompanyIncome;
    "customers": CompanyCustomers;
    "applications_allowed": boolean;
};
export type CompanySelectionName = ("applications" | "companies" | "employees" | "incomechart" | "news" | "profile" | "stock" | "lookup" | "timestamp" | (string & {})) | (string);
export type CompanySpecialId = Integer;
export type CompanyStaffRoomSizeEnum = "No staff room" | "Small staff room" | "Standard staff room" | "Large staff room" | "Very large staff room" | "Huge staff room" | "Colossal staff room" | (string & {});
export type CompanyStockId = Integer;
export type CompanyStockItem = {
    "name": string;
    "id": CompanyStockId;
    "cost": Integer;
    "rrp": Integer;
    "price": Integer;
    "in_stock": Integer;
    "on_order": Integer;
    "sold_amount": Integer;
    "sold_worth": Integer;
};
export type CompanyStockResponse = {
    "stock": Array<CompanyStockItem>;
};
export type CompanyStorageSizeEnum = "Small room" | "Standard room" | "Large room" | "Huge room" | "Warehouse" | "Large warehouse" | "Huge warehouse" | (string & {});
export type CompanyType = {
    "id": CompanyTypeId;
    "name": string;
};
export type CompanyTypeId = Integer;
export type CompanyUpgrades = {
    "staff_room": CompanyStaffRoomSizeEnum;
    "storage": string;
    "storage_capacity": Integer;
};
export type CountryEnum = "Mexico" | "Hawaii" | "South Africa" | "Japan" | "China" | "Argentina" | "Switzerland" | "Canada" | "United Kingdom" | "UAE" | "Cayman Islands" | "Torn" | (string & {});
export type DirtyBombId = Integer;
export type DiscordId = string;
export type EducationId = Integer;
export type EliminationTeamId = Integer;
export type ErrorAccessLevelTooLow = {
    "code": 16 | (number & {});
    "error": string;
};
export type ErrorApiDisabled = {
    "code": 9 | (number & {});
    "error": string;
};
export type ErrorApiKeyPaused = {
    "code": 18 | (number & {});
    "error": string;
};
export type ErrorBackendError = {
    "code": 17 | (number & {});
    "error": string;
};
export type ErrorCategorySelectionUnavailableForInteractionLogs = {
    "code": 29 | (number & {});
    "error": string;
};
export type ErrorCityStatsCronFailed = {
    "code": 31 | (number & {});
    "error": string;
};
export type ErrorClosedTemporarily = {
    "code": 24 | (number & {});
    "error": string;
};
export type ErrorDailyReadLimitReached = {
    "code": 14 | (number & {});
    "error": string;
};
export type ErrorEndpointClosedUntilAttackingPeriod = {
    "code": 32 | (number & {});
    "error": string;
};
export type ErrorFileDoesNotExist = {
    "code": 30 | (number & {});
    "error": string;
};
export type ErrorIncorrectCategory = {
    "code": 21 | (number & {});
    "error": string;
};
export type ErrorIncorrectId = {
    "code": 6 | (number & {});
    "error": string;
};
export type ErrorIncorrectIdEntityRelation = {
    "code": 7 | (number & {});
    "error": string;
};
export type ErrorIncorrectKey = {
    "code": 2 | (number & {});
    "error": string;
};
export type ErrorIncorrectLogId = {
    "code": 28 | (number & {});
    "error": string;
};
export type ErrorInvalidStatRequested = {
    "code": 25 | (number & {});
    "error": string;
};
export type ErrorIpBlocked = {
    "code": 8 | (number & {});
    "error": string;
};
export type ErrorKeyChangeCooldown = {
    "code": 11 | (number & {});
    "error": string;
};
export type ErrorKeyEmpty = {
    "code": 1 | (number & {});
    "error": string;
};
export type ErrorKeyOwnerInFederalJail = {
    "code": 10 | (number & {});
    "error": string;
};
export type ErrorKeyReadError = {
    "code": 12 | (number & {});
    "error": string;
};
export type ErrorKeyTemporaryDisabled = {
    "code": 13 | (number & {});
    "error": string;
};
export type ErrorLogUnavailable = {
    "code": 15 | (number & {});
    "error": string;
};
export type ErrorMustMigrateToCrimesV2 = {
    "code": 19 | (number & {});
    "error": string;
};
export type ErrorMustMigrateToOrganizedCrimesV2 = {
    "code": 27 | (number & {});
    "error": string;
};
export type ErrorNoCompetitionAvailable = {
    "code": 33 | (number & {});
    "error": string;
};
export type ErrorOnlyAvailableInApiV1 = {
    "code": 22 | (number & {});
    "error": string;
};
export type ErrorOnlyAvailableInApiV2 = {
    "code": 23 | (number & {});
    "error": string;
};
export type ErrorOnlyCategoryOrStatsAllowed = {
    "code": 26 | (number & {});
    "error": string;
};
export type ErrorRaceNotFinished = {
    "code": 20 | (number & {});
    "error": string;
};
export type ErrorTooManyRequests = {
    "code": 5 | (number & {});
    "error": string;
};
export type ErrorUnknown = {
    "code": 0 | (number & {});
    "error": string;
};
export type ErrorWrongFields = {
    "code": 4 | (number & {});
    "error": string;
};
export type ErrorWrongType = {
    "code": 3 | (number & {});
    "error": string;
};
export type FactionApplication = {
    "id": Integer;
    "user": {
        "id": UserId;
        "name": string;
        "level": Integer;
        "stats": ({
            "strength": Integer;
            "speed": Integer;
            "dexterity": Integer;
            "defense": Integer;
        }) | (null);
    };
    "message": (string) | (null);
    "valid_until": Integer;
    "status": ApplicationStatusEnum;
};
export type FactionApplicationsResponse = {
    "applications": Array<FactionApplication>;
};
export type FactionArmoryCategoryEnum = "weapons" | "armor" | "temporary" | "medical" | "consumables" | "drugs" | "boosters" | "utilities" | "loot" | (string & {});
export type FactionAttackResult = "None" | "Attacked" | "Mugged" | "Hospitalized" | "Arrested" | "Looted" | "Lost" | "Stalemate" | "Assist" | "Escape" | "Timeout" | "Special" | "Bounty" | "Interrupted" | (string & {});
export type FactionBalance = {
    "faction": {
        "money": Integer;
        "points": Integer;
        "scope": Integer;
    };
    "members": Array<{
        "id": UserId;
        "username": string;
        "money": Integer;
        "points": Integer;
    }>;
};
export type FactionBalanceResponse = {
    "balance": FactionBalance;
};
export type FactionBasic = {
    "id": FactionId;
    "name": string;
    "tag": string;
    "tag_image": string;
    "banner_image": string;
    "leader_id": UserId;
    "co_leader_id": UserId;
    "respect": Integer;
    "days_old": Integer;
    "capacity": Integer;
    "members": Integer; /** Indicates if the faction is enlisted for ranked wars. Available only with faction AA permissions for your own faction. */
    "is_enlisted": (boolean) | (null);
    "rank": FactionRank;
    "best_chain": Integer;
    "note"?: string | null;
};
export type FactionBasicResponse = {
    "basic": FactionBasic;
};
export type FactionBranchDetails = {
    "name": string;
    "order": Integer; /** Respect cost multiplier. */
    "multiplier": Integer;
    "upgrades": Array<FactionUpgradeDetails>;
};
export type FactionBranchId = Integer;
export type FactionBranchStateEnum = "war" | "peace" | (string & {});
export type FactionChain = {
    "id": ChainId;
    "chain": Integer;
    "respect": number;
    "start": Integer;
    "end": Integer;
};
export type FactionChainReport = {
    "id": ChainId;
    "faction_id": FactionId;
    "start": Integer;
    "end": Integer;
    "details": FactionChainReportDetails;
    "bonuses": Array<FactionChainReportBonus>;
    "attackers": Array<FactionChainReportAttacker>;
    "non_attackers": Array<UserId>;
};
export type FactionChainReportAttacker = {
    "id": UserId;
    "respect": FactionChainReportAttackerRespect;
    "attacks": FactionChainReportAttackerAttacks;
};
export type FactionChainReportAttackerAttacks = {
    "total": Integer;
    "leave": Integer;
    "mug": Integer;
    "hospitalize": Integer;
    "assists": Integer;
    "retaliations": Integer;
    "overseas": Integer;
    "draws": Integer;
    "escapes": Integer;
    "losses": Integer;
    "war": Integer;
    "bonuses": Integer;
};
export type FactionChainReportAttackerRespect = {
    "total": number;
    "average": number;
    "best": number;
};
export type FactionChainReportBonus = {
    "attacker_id": UserId;
    "defender_id": UserId;
    "chain": Integer;
    "respect": Integer;
};
export type FactionChainReportDetails = {
    "chain": Integer;
    "respect": number;
    "members": Integer;
    "targets": Integer;
    "war": Integer;
    "best": number;
    "leave": Integer;
    "mug": Integer;
    "hospitalize": Integer;
    "assists": Integer;
    "retaliations": Integer;
    "overseas": Integer;
    "draws": Integer;
    "escapes": Integer;
    "losses": Integer;
};
export type FactionChainReportResponse = {
    "chainreport": FactionChainReport;
};
export type FactionChainsResponse = {
    "chains": Array<FactionChain>;
    "_metadata": RequestMetadataWithLinks;
};
export type FactionChainWarfare = (FactionChain) & ({
    "faction": {
        "id": FactionId;
        "name": string;
    };
});
export type FactionContributor = {
    "id": UserId;
    "username": string;
    "value": Integer;
    "in_faction": boolean;
};
export type FactionContributorsResponse = {
    "contributors": Array<FactionContributor>;
};
export type FactionCrime = {
    "id": FactionCrimeId;
    "previous_crime_id": (FactionCrimeId) | (null);
    "name": OrganizedCrimeName;
    "difficulty": Integer;
    "status": FactionCrimeStatusEnum; /** The timestamp at which the crime was created. */
    "created_at": Integer; /** The timestamp at which the planning phase for the crime has begun. */
    "planning_at": (Integer) | (null); /** The timestamp at which the crime will be ready. */
    "ready_at": (Integer) | (null); /** The timestamp at which the crime will expire. */
    "expired_at": Integer; /** The timestamp at which the crime was executed. Note: this value is null for all crimes executed before January 15th, 2025. */
    "executed_at": (Integer) | (null);
    "slots": Array<FactionCrimeSlot>; /** Details about the crime rewards. Available only for crimes with 'Successful' status. */
    "rewards": (FactionCrimeReward) | (null);
};
export type FactionCrimeExpResponse = {
    "crimeexp": Array<UserId>;
};
export type FactionCrimeId = Integer;
export type FactionCrimeItemOutcomeEnum = "lost" | "used" | "unused" | (string & {});
export type FactionCrimeResponse = {
    "crime": FactionCrime;
};
export type FactionCrimeReward = {
    "money": Integer;
    "items": Array<FactionCrimeRewardItem>;
    "respect": Integer;
    "scope": Integer; /** Details about the crime payouts. This field is null if the crime has not been paid via the automatic payouts system. */
    "payout": (FactionCrimeRewardPayout) | (null);
};
export type FactionCrimeRewardItem = {
    "id": ItemId;
    "quantity": Integer;
    "uids"?: Array<ItemUid> | null;
};
export type FactionCrimeRewardPayout = {
    "type": FactionOrganizedCrimePayoutType; /** Total percentage split between all participants. */
    "percentage": number; /** Total money split between all participants. Null if the rewards included items. */
    "amount"?: (Integer) | (null) | null;
    "paid_by": UserId;
    "paid_at": Integer;
};
export type FactionCrimeSlot = {
    "position": string;
    "position_info": FactionSlotPositionInfo; /** Details of item required for the slot, if applicable. */
    "item_requirement": ({
        "id": ItemId; /** Shows if the item is reusable or consumed during the crime. Important note: There may be alternative paths which won't consume the item, even if the item is non-reusable. */
        "is_reusable": boolean; /** Shows if user has the required item. */
        "is_available": boolean;
    }) | (null); /** Details about the user joined the slot, if any. */
    "user": (FactionCrimeUser) | (null); /** Returns CPR for the player who joined the slot. If the slot is empty (availalbe), it shows your CPR for that slot. This value is 0 for expired crimes. */
    "checkpoint_pass_rate": Integer;
};
export type FactionCrimesResponse = {
    "crimes": Array<FactionCrime>;
    "_metadata": RequestMetadataWithLinks;
};
export type FactionCrimeStatusEnum = "Recruiting" | "Planning" | "Successful" | "Failure" | "Expired" | (string & {});
export type FactionCrimeUser = {
    "id": UserId;
    "name"?: string | null; /** This field will be null for old crimes. */
    "outcome": (FactionCrimeUserOutcome) | (null); /** This field is only populated for crimes completed after 25/07/2025 and only if the outcome is 'Jailed' or 'Hospitalized'. */
    "outcome_duration"?: (Integer) | (null) | null; /** This field is only populated for crimes completed after 25/07/2025 and only if the item was used or lost. */
    "item_outcome": (FactionCrimeUserItemOutcome) | (null); /** The timestamp at which the user joined the slot. */
    "joined_at": Integer; /** Current planning progress on the slot. */
    "progress": number;
};
export type FactionCrimeUserItemOutcome = {
    "owned_by": FactionCrimeUserItemOutcomeEnum;
    "item_id": ItemId;
    "item_uid": ItemUid;
    "outcome": FactionCrimeItemOutcomeEnum;
};
export type FactionCrimeUserItemOutcomeEnum = "user" | "faction" | (string & {});
export type FactionCrimeUserOutcome = "Successful" | "Failed" | "Jailed" | "Injured" | "Hospitalized" | (string & {});
export type FactionHeadlinesResponse = {
    "headlines": Array<TornHeadline>;
};
export type FactionHofResponse = {
    "hof": FactionHofStats;
};
export type FactionHofStats = {
    "rank": HofValueString;
    "respect": HofValue;
    "chain": HofValue;
};
export type FactionHofValues = {
    "chain": (Integer) | (null); /** The duration of the chain. Null if chosen category is 'rank' or 'respect'. */
    "chain_duration": (Integer) | (null); /** Null if chosen category is 'chain'. */
    "respect": (Integer) | (null);
};
export type FactionId = Integer;
export type FactionInventoryItem = {
    "id": ItemId;
    "name": string;
    "type": MarketSpecializedBazaarCategoryEnum;
    "amount": Integer; /** Returns up to 250 uids. */
    "uids": Array<ItemUid>;
    "loaned": ({
        "id": UserId;
        "name": string;
    }) | (null);
};
export type FactionInventoryResponse = {
    "inventory_timestamp": Integer;
    "inventory": Array<FactionInventoryItem>;
    "_metadata": RequestMetadataWithLinksAndTotal;
};
export type FactionLookupResponse = {
    "selections": Array<FactionSelectionName>;
};
/** Details about a faction member. */
export type FactionMember = {
    "id": UserId;
    "name": string;
    "position": string;
    "level": Integer;
    "days_in_faction": Integer;
    "is_revivable": boolean; /** Shows if the member is currently defending territory wall. */
    "is_on_wall": boolean; /** Shows if the member is currently participating in an organized crime. Show false for members of other factions. */
    "is_in_oc": boolean; /** Shows if the member is eligible for an early discharge from the hospital. */
    "has_early_discharge": boolean;
    "last_action": UserLastAction;
    "status": UserStatus;
    "revive_setting": ReviveSetting;
};
export type FactionMembersResponse = {
    "members": Array<FactionMember>;
};
export type FactionNewsCategory = "main" | "attack" | "armoryDeposit" | "armoryAction" | "territoryWar" | "rankedWar" | "territoryGain" | "chain" | "crime" | "membership" | "depositFunds" | "giveFunds" | (string & {});
export type FactionNewsResponse = {
    "news": Array<News>;
    "_metadata": RequestMetadataWithLinksAndNanostamp;
};
export type FactionOcHistory = {
    "crime_id": FactionCrimeId;
    "history": Array<FactionOcHistoryEntry>;
};
export type FactionOcHistoryActionEnum = "Joined" | "Left" | "Kicked" | "RoleChanged" | "Spawned" | "ItemUsed" | "ItemLost" | "Jailed" | "Hospitalized" | "Injured" | "Completed" | "Failed" | "Expired" | "Payout" | "PayoutReceived" | (string & {});
export type FactionOcHistoryEntry = {
    "id": Integer;
    "timestamp": Integer;
    "action": FactionOcHistoryActionEnum;
    "user": (BasicUser) | (null);
    "performed_by": (BasicUser) | (null);
    "text": string;
    "details": (FactionOcHistoryRoleDetails) | (FactionOcHistoryRoleChangeDetails) | (FactionOcHistorySpawnDetails) | (FactionOcHistoryItem) | (FactionOcHistoryPunishmentDetails) | (FactionOcHistoryInjuryDetails) | (FactionOcHistoryPayoutDetails) | (FactionOcHistoryPayoutReceivedDetails) | (null);
};
export type FactionOcHistoryInjuryDetails = {
    "life_lost": Integer;
};
export type FactionOcHistoryItem = {
    "item_id": ItemId;
    "item_name": string;
    "quantity": Integer;
};
export type FactionOcHistoryPayoutDestinationEnum = "wallet" | "balance" | (string & {});
export type FactionOcHistoryPayoutDetails = {
    "type": FactionOcHistoryPayoutTypeEnum;
    "destination": (FactionOcHistoryPayoutDestinationEnum) | (null);
    "percentage": number;
    "money": (Integer) | (null);
    "items": Array<FactionOcHistoryItem>;
    "participants": Array<UserId>;
};
export type FactionOcHistoryPayoutReceivedDetails = {
    "type": FactionOcHistoryPayoutTypeEnum;
    "destination": (FactionOcHistoryPayoutDestinationEnum) | (null);
    "percentage": number;
    "money": (Integer) | (null);
    "items": Array<FactionOcHistoryItem>;
    "role": FactionOcHistoryRole;
    "crime_id": (FactionCrimeId) | (null);
};
export type FactionOcHistoryPayoutTypeEnum = "money" | "item" | (string & {});
export type FactionOcHistoryPunishmentDetails = {
    "reason": (string) | (null);
    "duration": Integer;
};
export type FactionOcHistoryResponse = {
    "ochistory": FactionOcHistory;
};
export type FactionOcHistoryRole = {
    "id": (TornOrganizedCrimePositionId) | (null);
    "label": string;
};
export type FactionOcHistoryRoleChangeDetails = {
    "old_role": FactionOcHistoryRole;
    "new_role": FactionOcHistoryRole;
};
export type FactionOcHistoryRoleDetails = {
    "role": FactionOcHistoryRole;
};
export type FactionOcHistorySpawnDetails = {
    "scope": Integer;
};
export type FactionOngoingChain = {
    "id": ChainId;
    "current": Integer;
    "max": Integer; /** Seconds until chain breaks. */
    "timeout": Integer;
    "modifier": number; /** Timestamp until when chain is on cooldown. */
    "cooldown": Integer;
    "start": Integer;
    "end": Integer;
};
export type FactionOngoingChainResponse = {
    "chain": FactionOngoingChain;
};
export type FactionOrganizedCrimePayoutType = "balance" | "wallet" | "inventory" | (string & {});
export type FactionPact = {
    "faction_id": FactionId;
    "faction_name": string; /** The duration until when is the non-aggression pact valid. */
    "until": Integer;
};
export type FactionPosition = {
    "name": string;
    "is_default": boolean;
    "abilities": Array<FactionPositionAbilityEnum>;
};
export type FactionPositionAbilityEnum = "Medical Usage" | "Booster Usage" | "Drug Usage" | "Energy Refill Usage" | "Nerve Refill Usage" | "Temporary Loaning" | "Weapon & Armor Loaning" | "Item Retrieving" | "Organised Crimes" | "Faction API Access" | "Item Giving" | "Money Giving" | "Points Giving" | "Forum Management" | "Application Management" | "Kick Members" | "Balance Adjustment" | "War Management" | "Upgrade Management" | "Newsletter Sending" | "Announcement Changes" | "Description Changes" | "Utility Loaning" | "Consumable Usage" | "Medical Loaning" | "Consumable Loaning" | "Drug Loaning" | "Booster Loaning" | (string & {});
export type FactionPositionsResponse = {
    "positions": Array<FactionPosition>;
};
export type FactionRacketsResponse = {
    "rackets": Array<TornRacket>;
};
export type FactionRaidReport = {
    "id": RaidWarId;
    "start": Integer;
    "end": Integer;
    "aggressor": FactionRaidReportFaction;
    "defender": FactionRaidReportFaction;
};
export type FactionRaidReportAttacker = {
    "user": FactionRaidReportUser;
    "attacks": Integer;
    "damage": number;
};
export type FactionRaidReportFaction = {
    "id": FactionId;
    "name": string;
    "score": number;
    "attackers": Array<FactionRaidReportAttacker>;
    "non_attackers": Array<FactionRaidReportUser>;
};
export type FactionRaidReportUser = {
    "id": UserId;
    "name": string;
};
export type FactionRaidsResponse = {
    "raids": Array<FactionRaidWarfare>;
    "_metadata": RequestMetadataWithLinks;
};
export type FactionRaidWar = {
    "war_id": Integer;
    "start": Integer;
    "end": (Integer) | (null); /** The factions involved in the raid war. */
    "factions": Array<FactionRaidWarParticipant>;
};
export type FactionRaidWarfare = {
    "id": RaidWarId;
    "start": Integer;
    "end": (Integer) | (null);
    "aggressor": FactionRaidWarfareFaction;
    "defender": FactionRaidWarfareFaction;
};
/** The field 'chain' exists only if the field 'end' is NOT populated in FactionRaidWarfare schema. */
export type FactionRaidWarfareFaction = {
    "id": FactionId;
    "name": string;
    "score": number;
    "chain"?: Integer | null;
};
export type FactionRaidWarParticipant = {
    "id": FactionId;
    "name": string;
    "score": Integer; /** Faction's current chain. */
    "chain": Integer;
    "is_aggressor": boolean;
};
export type FactionRaidWarReportResponse = {
    "raidreport": FactionRaidReport;
};
export type FactionRank = {
    "level": Integer;
    "name": string;
    "division": Integer;
    "position": Integer;
    "wins": Integer;
};
export type FactionRankedWar = {
    "war_id": Integer;
    "template": FactionRankedWarTemplate;
    "start": Integer;
    "end": (Integer) | (null); /** The score target of the war. */
    "target": Integer;
    "winner": (Integer) | (null); /** The factions involved in the ranked war. */
    "factions": Array<FactionRankedWarParticipant>;
};
export type FactionRankedWarDetails = {
    "template": FactionRankedWarTemplate;
    "id": RankedWarId; /** Timestamp the war started at. */
    "start": Integer; /** Timestamp the war ended at. */
    "end": Integer;
    "target": Integer;
    "winner": (FactionId) | (null);
    "factions": Array<{
        "id": FactionId;
        "name": string;
        "score": Integer;
        "chain": Integer;
    }>;
};
export type FactionRankedWarMode = ("Tug of War" | (string & {})) | (string);
export type FactionRankedWarParticipant = {
    "id": FactionId;
    "name": string;
    "score": Integer; /** Faction's current chain. */
    "chain": Integer;
};
export type FactionRankedWarReportResponse = {
    "rankedwarreport": {
        "id": RankedWarId; /** Timestamp the war started at. */
        "start": Integer; /** Timestamp the war ended at. */
        "end": Integer;
        "winner": FactionId;
        "forfeit": boolean;
        "template": FactionRankedWarTemplate;
        "factions": Array<{
            "id": FactionId;
            "name": string;
            "score": Integer;
            "attacks": Integer;
            "rank": {
                "before": string;
                "after": string;
            };
            "rewards": {
                "respect": Integer;
                "points": Integer;
                "items": Array<{
                    "id": ItemId;
                    "name": string;
                    "quantity": Integer;
                }>;
            };
            "members": Array<{
                "id": UserId;
                "name": string;
                "level": Integer;
                "attacks": Integer;
                "score": number;
            }>;
        }>;
    };
};
export type FactionRankedWarResponse = {
    "rankedwars": Array<FactionRankedWarDetails>;
    "_metadata": RequestMetadataWithLinks;
};
export type FactionRankedWarRule = ("Day War" | "50% Reduced score requirement" | "Frying Pans" | (string & {})) | (string);
export type FactionRankedWarsCategoryEnum = "all" | "ongoing" | (string & {});
export type FactionRankedWarTemplate = {
    "mode": (FactionRankedWarMode) | (null);
    "rules": Array<FactionRankedWarRule>;
};
export type FactionRankEnum = "Unranked" | "Bronze" | "Silver" | "Gold" | "Platinum" | "Diamond" | (string & {});
export type FactionSearch = {
    "id": FactionId;
    "name": string;
    "respect": Integer;
    "members": Integer;
    "members_max": Integer;
    "leader": FactionSearchLeader;
    "co_leader": (FactionSearchLeader) | (null);
    "image": (string) | (null);
    "tag_image": (string) | (null);
    "tag": (string) | (null);
    "is_destroyed": boolean;
    "is_recruiting": boolean;
};
export type FactionSearchLeader = {
    "id": UserId;
    "name": string;
};
export type FactionSearchResponse = {
    "search": Array<FactionSearch>;
    "_metadata": RequestMetadataWithLinks;
};
export type FactionSelectionName = ("applications" | "attacks" | "attacksfull" | "balance" | "basic" | "chain" | "chainreport" | "chains" | "contributors" | "crime" | "crimeexp" | "crimes" | "dirtybombs" | "headlines" | "hof" | "inventory" | "members" | "news" | "ochistory" | "positions" | "rackets" | "raidreport" | "raids" | "rankedwarreport" | "rankedwars" | "reports" | "revives" | "revivesfull" | "stats" | "territory" | "territoryownership" | "territorywarreport" | "territorywars" | "upgrades" | "warfare" | "warfarechains" | "warfareraids" | "warfareranked" | "warfareterritory" | "wars" | "lookup" | "timestamp" | (string & {})) | (string);
export type FactionSlotPositionInfo = {
    "id": TornOrganizedCrimePositionId;
    "label": string; /** This field is no longer needed as there's 'label' field now. This field will be removed on 1st of June 2026. */
    "number": Integer;
};
export type FactionStat = {
    "name": FactionStatEnum;
    "value": Integer;
};
export type FactionStatEnum = "medicalitemsused" | "criminaloffences" | "organisedcrimerespect" | "organisedcrimemoney" | "organisedcrimesuccess" | "organisedcrimefail" | "attackswon" | "attackslost" | "attackschain" | "attacksleave" | "attacksmug" | "attackshosp" | "bestchain" | "busts" | "revives" | "jails" | "hosps" | "medicalitemrecovery" | "medicalcooldownused" | "gymtrains" | "gymstrength" | "gymspeed" | "gymenergy" | "gymdefense" | "gymdexterity" | "candyused" | "alcoholused" | "energydrinkused" | "drugsused" | "drugoverdoses" | "rehabs" | "caymaninterest" | "traveltimes" | "traveltime" | "hunting" | "attacksdamagehits" | "attacksdamage" | "hosptimegiven" | "hosptimereceived" | "attacksdamaging" | "attacksrunaway" | "highestterritories" | "territoryrespect" | "membersamount" | (string & {});
export type FactionStatsResponse = {
    "stats": Array<FactionStat>;
};
export type FactionTerritoriesOwnershipResponse = {
    "territoryOwnership": Array<FactionTerritoryOwnership>;
};
export type FactionTerritoriesResponse = {
    "territory": Array<FactionTerritory>;
};
export type FactionTerritory = {
    "id": FactionTerritoryEnum;
    "acquired_at": Integer;
    "sector": Integer;
    "size": Integer;
    "density": Integer;
    "slots": Integer;
    "respect": Integer;
    "coordinates": TornTerritoryCoordinates;
    "racket": (TornRacket) | (null);
};
export type FactionTerritoryEnum = "AAB" | "AAC" | "AAD" | "AAE" | "AAF" | "AAG" | "ABA" | "ABB" | "ABC" | "ABD" | "ABE" | "ABF" | "ACA" | "ACB" | "ACC" | "ACD" | "ACE" | "ACF" | "ACG" | "ADA" | "ADB" | "ADC" | "ADD" | "ADE" | "ADF" | "ADG" | "AEA" | "AEB" | "AEC" | "AED" | "AEE" | "AEF" | "AFA" | "AFB" | "AFC" | "AFD" | "AFE" | "AFF" | "AFG" | "AGA" | "AGB" | "AGC" | "AGD" | "AGE" | "AGF" | "AGG" | "AHA" | "AHB" | "AHC" | "AHD" | "AHE" | "AHF" | "AIA" | "AIB" | "AIC" | "AID" | "AIE" | "AIF" | "AJA" | "AJB" | "AJC" | "AJD" | "AJE" | "AJF" | "AKA" | "AKB" | "AKC" | "AKD" | "AKE" | "AKF" | "ALA" | "ALB" | "ALC" | "ALD" | "ALE" | "ALF" | "AMA" | "AMB" | "AMC" | "AMD" | "AME" | "AMF" | "ANB" | "ANC" | "AND" | "ANE" | "ANF" | "ANG" | "AOB" | "AOC" | "AOD" | "AOE" | "AOF" | "AOG" | "APB" | "APC" | "APD" | "APE" | "APF" | "APG" | "AQB" | "AQC" | "AQD" | "AQE" | "AQF" | "AQG" | "ARB" | "ARC" | "ARD" | "ARE" | "ARF" | "ASB" | "ASC" | "ASD" | "ASE" | "ASF" | "ASG" | "ATB" | "ATC" | "ATD" | "ATE" | "ATF" | "ATG" | "AUB" | "AUC" | "AUD" | "AUE" | "AUF" | "AUG" | "AVB" | "AVC" | "AVD" | "AVE" | "AVF" | "AVG" | "AWB" | "AWC" | "AWD" | "AWE" | "AWF" | "AWG" | "AXB" | "AXC" | "AXD" | "AXE" | "AXF" | "AXG" | "AYB" | "AYC" | "AYD" | "AYE" | "AYF" | "AYG" | "AZB" | "AZC" | "AZD" | "AZE" | "AZF" | "AZG" | "BAA" | "BAB" | "BAC" | "BAD" | "BAE" | "BAF" | "BAG" | "BBA" | "BBB" | "BBC" | "BBD" | "BBE" | "BBF" | "BBG" | "BCA" | "BCB" | "BCC" | "BCD" | "BCE" | "BCF" | "BCG" | "BDA" | "BDB" | "BDC" | "BDD" | "BDE" | "BDF" | "BDG" | "BEA" | "BEB" | "BEC" | "BED" | "BEE" | "BEF" | "BFA" | "BFB" | "BFC" | "BFD" | "BFE" | "BFF" | "BFG" | "BGA" | "BGB" | "BGC" | "BGD" | "BGE" | "BGF" | "BGG" | "BHA" | "BHB" | "BHC" | "BHD" | "BHE" | "BHF" | "BIA" | "BIB" | "BIC" | "BID" | "BIE" | "BIF" | "BJA" | "BJB" | "BJC" | "BJD" | "BJE" | "BJF" | "BKA" | "BKB" | "BKC" | "BKD" | "BKE" | "BKF" | "BLA" | "BLB" | "BLC" | "BLD" | "BLE" | "BLF" | "BMA" | "BMB" | "BMC" | "BMD" | "BME" | "BMF" | "BNB" | "BNC" | "BND" | "BNE" | "BNF" | "BNG" | "BOB" | "BOC" | "BOD" | "BOE" | "BOF" | "BPB" | "BPC" | "BPD" | "BPE" | "BPF" | "BPG" | "BQB" | "BQC" | "BQD" | "BQF" | "BQG" | "BRB" | "BRC" | "BRD" | "BRE" | "BRF" | "BRG" | "BSB" | "BSC" | "BSD" | "BSE" | "BSF" | "BTB" | "BTC" | "BTD" | "BTE" | "BTF" | "BTG" | "BUB" | "BUC" | "BUD" | "BUE" | "BUF" | "BUG" | "BVB" | "BVC" | "BVD" | "BVE" | "BVF" | "BVG" | "BWB" | "BWC" | "BWD" | "BWE" | "BWF" | "BWG" | "BXB" | "BXC" | "BXD" | "BXE" | "BXF" | "BXG" | "BYB" | "BYC" | "BYD" | "BYE" | "BYF" | "BYG" | "BZB" | "BZC" | "BZD" | "BZE" | "BZF" | "BZG" | "CAA" | "CAB" | "CAC" | "CAD" | "CAE" | "CAF" | "CAG" | "CBA" | "CBB" | "CBC" | "CBD" | "CBE" | "CBF" | "CBG" | "CCA" | "CCB" | "CCC" | "CCD" | "CCE" | "CCF" | "CCG" | "CDA" | "CDB" | "CDC" | "CDD" | "CDE" | "CDF" | "CDG" | "CEA" | "CEB" | "CEC" | "CED" | "CEE" | "CEF" | "CFA" | "CFB" | "CFC" | "CFD" | "CFE" | "CFG" | "CGA" | "CGB" | "CGC" | "CGD" | "CGE" | "CGF" | "CGG" | "CHA" | "CHB" | "CHC" | "CHD" | "CHE" | "CHF" | "CIA" | "CIB" | "CIC" | "CID" | "CIE" | "CIF" | "CJA" | "CJB" | "CJC" | "CJD" | "CJE" | "CJF" | "CKA" | "CKB" | "CKC" | "CKD" | "CKE" | "CKF" | "CLA" | "CLB" | "CLC" | "CLD" | "CLE" | "CLF" | "CMA" | "CMB" | "CMC" | "CMD" | "CME" | "CMF" | "CNB" | "CNC" | "CND" | "CNE" | "CNF" | "CNG" | "COB" | "COC" | "COD" | "COE" | "COF" | "COG" | "CPB" | "CPC" | "CPD" | "CPE" | "CPF" | "CPG" | "CQB" | "CQC" | "CQD" | "CQF" | "CQG" | "CRB" | "CRC" | "CRD" | "CRE" | "CRF" | "CRG" | "CSB" | "CSC" | "CSD" | "CSE" | "CSF" | "CSG" | "CTB" | "CTC" | "CTD" | "CTE" | "CTF" | "CTG" | "CUB" | "CUC" | "CUD" | "CUE" | "CUF" | "CUG" | "CVB" | "CVC" | "CVD" | "CVE" | "CVF" | "CVG" | "CWB" | "CWC" | "CWD" | "CWE" | "CWF" | "CWG" | "CXB" | "CXC" | "CXD" | "CXE" | "CXF" | "CXG" | "CYB" | "CYC" | "CYD" | "CYE" | "CYF" | "CZB" | "CZC" | "CZD" | "CZE" | "CZF" | "CZG" | "DAA" | "DAB" | "DAC" | "DAD" | "DAE" | "DAF" | "DAG" | "DBA" | "DBB" | "DBC" | "DBD" | "DBE" | "DBF" | "DBG" | "DCA" | "DCB" | "DCC" | "DCD" | "DCE" | "DCF" | "DCG" | "DDA" | "DDB" | "DDC" | "DDD" | "DDE" | "DDF" | "DDG" | "DEA" | "DEB" | "DEC" | "DED" | "DEE" | "DEF" | "DFA" | "DFB" | "DFC" | "DFD" | "DFE" | "DFF" | "DFG" | "DGA" | "DGB" | "DGC" | "DGD" | "DGE" | "DGF" | "DGG" | "DHA" | "DHB" | "DHC" | "DHD" | "DHE" | "DHF" | "DIA" | "DIB" | "DIC" | "DID" | "DIE" | "DIF" | "DJA" | "DJB" | "DJC" | "DJD" | "DJE" | "DKA" | "DKB" | "DKC" | "DKD" | "DKE" | "DKF" | "DLA" | "DLB" | "DLC" | "DLD" | "DLE" | "DLF" | "DMA" | "DMB" | "DMC" | "DMD" | "DME" | "DMF" | "DNB" | "DNC" | "DND" | "DNE" | "DNF" | "DNG" | "DOB" | "DOC" | "DOD" | "DOE" | "DOF" | "DOG" | "DPB" | "DPC" | "DPD" | "DPE" | "DPF" | "DPG" | "DQB" | "DQC" | "DQD" | "DQF" | "DQG" | "DRB" | "DRC" | "DRD" | "DRE" | "DRF" | "DRG" | "DSB" | "DSC" | "DSD" | "DSE" | "DSF" | "DSG" | "DTB" | "DTC" | "DTD" | "DTE" | "DTF" | "DTG" | "DUB" | "DUC" | "DUD" | "DUE" | "DUF" | "DUG" | "DVB" | "DVC" | "DVD" | "DVE" | "DVF" | "DVG" | "DWB" | "DWC" | "DWD" | "DWE" | "DWF" | "DWG" | "DXB" | "DXC" | "DXD" | "DXE" | "DXF" | "DXG" | "DYB" | "DYC" | "DYD" | "DYE" | "DYF" | "DYG" | "DZB" | "DZC" | "DZD" | "DZE" | "DZF" | "DZG" | "EAA" | "EAB" | "EAC" | "EAD" | "EAE" | "EAF" | "EAG" | "EBA" | "EBB" | "EBC" | "EBD" | "EBE" | "EBF" | "EBG" | "ECA" | "ECB" | "ECC" | "ECD" | "ECE" | "ECF" | "ECG" | "EDA" | "EDB" | "EDC" | "EDD" | "EDE" | "EDF" | "EDG" | "EEA" | "EEB" | "EEC" | "EED" | "EEE" | "EEF" | "EFA" | "EFB" | "EFC" | "EFD" | "EFE" | "EFF" | "EFG" | "EGA" | "EGB" | "EGC" | "EGD" | "EGE" | "EGF" | "EHA" | "EHB" | "EHC" | "EHD" | "EHE" | "EHF" | "EIA" | "EIB" | "EIC" | "EID" | "EIE" | "EIF" | "EJA" | "EJB" | "EJC" | "EJD" | "EJE" | "EKA" | "EKB" | "EKC" | "EKD" | "EKE" | "EKF" | "ELA" | "ELB" | "ELC" | "ELD" | "ELE" | "ELF" | "EMA" | "EMB" | "EMC" | "EMD" | "EME" | "EMF" | "ENB" | "ENC" | "END" | "ENE" | "ENF" | "ENG" | "EOB" | "EOC" | "EOD" | "EOE" | "EOF" | "EPB" | "EPC" | "EPD" | "EPE" | "EPF" | "EPG" | "EQB" | "EQC" | "EQD" | "EQF" | "EQG" | "ERB" | "ERC" | "ERD" | "ERE" | "ERF" | "ERG" | "ESB" | "ESC" | "ESD" | "ESE" | "ESF" | "ESG" | "ETB" | "ETC" | "ETD" | "ETE" | "ETF" | "ETG" | "EUB" | "EUC" | "EUD" | "EUE" | "EUF" | "EUG" | "EVB" | "EVC" | "EVD" | "EVE" | "EVF" | "EVG" | "EWB" | "EWC" | "EWD" | "EWE" | "EWF" | "EWG" | "EXB" | "EXC" | "EXD" | "EXE" | "EXF" | "EXG" | "EYB" | "EYC" | "EYD" | "EYE" | "EYF" | "EYG" | "EZB" | "EZC" | "EZD" | "EZE" | "EZF" | "EZG" | "FAA" | "FAB" | "FAC" | "FAD" | "FAE" | "FAF" | "XAG" | "FBA" | "FBB" | "FBC" | "FBD" | "FBF" | "FBG" | "FCA" | "FCB" | "FCC" | "FCD" | "FCE" | "FCF" | "FCG" | "FDA" | "FDB" | "FDC" | "FDD" | "FDE" | "FDF" | "FDG" | "FEA" | "FEB" | "FEC" | "FED" | "FEE" | "FEF" | "FFA" | "FFB" | "FFC" | "FFD" | "FFE" | "FFF" | "FFG" | "FGA" | "FGB" | "FGC" | "FGD" | "FGE" | "FGF" | "FGG" | "FHA" | "FHB" | "FHC" | "FHD" | "FHE" | "FHF" | "FIA" | "FIB" | "FIC" | "FID" | "FIE" | "FIF" | "FJA" | "FJB" | "FJC" | "FJD" | "FJE" | "FJF" | "FKA" | "FKB" | "FKC" | "FKD" | "FKE" | "FKF" | "FLA" | "FLB" | "FLC" | "FLD" | "FLE" | "FLF" | "FMA" | "FMC" | "FMD" | "FME" | "FMF" | "FNB" | "FNC" | "FND" | "FNE" | "FNF" | "FNG" | "FOB" | "FOC" | "FOD" | "FOE" | "FOF" | "FPB" | "FPC" | "FPD" | "FPE" | "FPF" | "FPG" | "FQB" | "FQC" | "FQD" | "FQF" | "FQG" | "FRB" | "FRC" | "FRD" | "FRE" | "FRF" | "FRG" | "FSB" | "FSC" | "FSD" | "FSE" | "FSF" | "FSG" | "FTB" | "FTC" | "FTD" | "FTE" | "FTF" | "FTG" | "FUB" | "FUC" | "FUD" | "FUE" | "FUF" | "FUG" | "FVB" | "FVC" | "FVD" | "FVE" | "FVF" | "FVG" | "FWB" | "FWC" | "FWD" | "FWE" | "FWF" | "FWG" | "FXB" | "FXC" | "FXD" | "FXE" | "FXF" | "FXG" | "FYB" | "FYC" | "FYD" | "FYE" | "FYF" | "FYG" | "FZB" | "FZC" | "FZD" | "FZE" | "FZF" | "FZG" | "GAA" | "GAB" | "GAC" | "GAD" | "GAE" | "GAF" | "GAG" | "GBA" | "GBB" | "GBC" | "GBD" | "GBE" | "GBF" | "GCA" | "GCB" | "GCC" | "GCD" | "GCE" | "GCF" | "GCG" | "GDA" | "GDB" | "GDC" | "GDD" | "GDE" | "GDF" | "GDG" | "GEA" | "GEB" | "GEC" | "GED" | "GEE" | "GEF" | "GFA" | "GFB" | "GFC" | "GFD" | "GFE" | "GFF" | "GFG" | "GGA" | "GGB" | "GGC" | "GGD" | "GGE" | "GGF" | "GHA" | "GHB" | "GHC" | "GHD" | "GHE" | "GHF" | "GIA" | "GIB" | "GIC" | "GID" | "GIE" | "GJA" | "GJB" | "GJC" | "GJD" | "GJE" | "GJF" | "GKA" | "GKB" | "GKC" | "GKD" | "GKE" | "GKF" | "GLA" | "GLB" | "GLC" | "GLD" | "GLE" | "GLF" | "GMA" | "GMC" | "GMD" | "GME" | "GMF" | "GNB" | "GNC" | "GND" | "GNE" | "GNF" | "GNG" | "GOB" | "GOC" | "GOD" | "GOE" | "GOF" | "GPB" | "GPC" | "GPD" | "GPE" | "GPF" | "GPG" | "GQC" | "GQD" | "GQF" | "GQG" | "GRB" | "GRC" | "GRD" | "GRE" | "GRF" | "GRG" | "GSB" | "GSC" | "GSD" | "GSE" | "GSF" | "GSG" | "GTB" | "GTC" | "GTD" | "GTE" | "GTF" | "GTG" | "GUB" | "GUC" | "GUD" | "GUF" | "GUG" | "GVB" | "GVC" | "GVD" | "GVE" | "GVF" | "GVG" | "GWB" | "GWC" | "GWD" | "GWE" | "GWF" | "GWG" | "GXB" | "GXC" | "GXD" | "GXE" | "GXF" | "GXG" | "GYB" | "GYC" | "GYD" | "GYE" | "GYF" | "GYG" | "GZB" | "GZC" | "GZD" | "GZE" | "GZF" | "GZG" | "HAA" | "HAB" | "HAC" | "HAD" | "HAE" | "HAF" | "HAG" | "HBA" | "HBB" | "HBC" | "HBD" | "HBE" | "HBF" | "HCA" | "HCB" | "HCC" | "HCD" | "HCE" | "HCF" | "HCG" | "HDA" | "HDB" | "HDC" | "HDD" | "HDE" | "HDF" | "HDG" | "HEA" | "HEB" | "HEC" | "HED" | "HEE" | "HEF" | "HFA" | "HFB" | "HFC" | "HFD" | "HFE" | "HFF" | "HGA" | "HGB" | "HGC" | "HGD" | "HGE" | "HGF" | "HHA" | "HHB" | "HHC" | "HHD" | "HHE" | "HHF" | "HIA" | "HIB" | "HIC" | "HID" | "HIE" | "HJA" | "HJB" | "HJC" | "HJD" | "HJE" | "HJF" | "HKA" | "HKB" | "HKC" | "HKD" | "HKE" | "HKF" | "HLA" | "HLB" | "HLC" | "HLD" | "HLE" | "HLF" | "HMA" | "HMC" | "HMD" | "HME" | "HMF" | "HNB" | "HNC" | "HND" | "HNE" | "HNF" | "HNG" | "HOB" | "HOC" | "HOD" | "HOE" | "HOF" | "HPB" | "HPC" | "HPD" | "HPE" | "HPF" | "HPG" | "HQB" | "HQC" | "HQD" | "HQF" | "HQG" | "HRB" | "HRC" | "HRD" | "HRE" | "HRF" | "HRG" | "HSB" | "HSC" | "HSD" | "HSE" | "HSF" | "HSG" | "HTB" | "HTC" | "HTD" | "HTE" | "HTF" | "HTG" | "HUB" | "HUC" | "HUD" | "HUE" | "HUF" | "HUG" | "HVB" | "HVC" | "HVD" | "HVE" | "HVF" | "HVG" | "HWB" | "HWC" | "HWD" | "HWE" | "HWF" | "HWG" | "HXB" | "HXC" | "HXD" | "HXE" | "HXF" | "HXG" | "HYB" | "HYC" | "HYD" | "HYE" | "HYF" | "HYG" | "HZB" | "HZC" | "HZD" | "HZE" | "HZF" | "HZG" | "IAA" | "IAB" | "IAC" | "IAD" | "IAE" | "IAF" | "IAG" | "IBA" | "IBB" | "IBC" | "IBD" | "IBE" | "IBF" | "ICA" | "ICB" | "ICC" | "ICD" | "ICE" | "ICF" | "ICG" | "IDA" | "IDB" | "IDC" | "IDD" | "IDE" | "IDF" | "IDG" | "IEA" | "IEB" | "IEC" | "IED" | "IEE" | "IEF" | "IFA" | "IFB" | "IFC" | "IFD" | "IFE" | "IFF" | "IFG" | "IGA" | "IGB" | "IGC" | "IGD" | "IGE" | "IGF" | "IGG" | "IHA" | "IHB" | "IHC" | "IHD" | "IHE" | "IHF" | "IIA" | "IIB" | "IIC" | "IID" | "IIE" | "IJA" | "IJB" | "IJC" | "IJD" | "IJE" | "IJF" | "IKA" | "IKB" | "IKC" | "IKD" | "IKE" | "IKF" | "ILA" | "ILB" | "ILC" | "ILD" | "ILE" | "ILF" | "IMA" | "IMB" | "IMC" | "IMD" | "IME" | "IMF" | "INB" | "INC" | "IND" | "INE" | "INF" | "ING" | "IOB" | "IOC" | "IOD" | "IOE" | "IOF" | "IPB" | "IPC" | "IPD" | "IPE" | "IPF" | "IPG" | "IQB" | "IQC" | "IQD" | "IQF" | "IQG" | "IRB" | "IRC" | "IRD" | "IRE" | "IRF" | "IRG" | "ISB" | "ISC" | "ISD" | "ISE" | "ISF" | "ISG" | "ITB" | "ITC" | "ITD" | "ITE" | "ITF" | "ITG" | "IUB" | "IUC" | "IUD" | "IUE" | "IUF" | "IUG" | "IVB" | "IVC" | "IVD" | "IVE" | "IVF" | "IVG" | "IWB" | "IWC" | "IWD" | "IWE" | "IWF" | "IWG" | "IXB" | "IXC" | "IXD" | "IXE" | "IXF" | "IXG" | "IYB" | "IYC" | "IYD" | "IYE" | "IYF" | "IYG" | "IZB" | "IZC" | "IZD" | "IZE" | "IZF" | "IZG" | "JAA" | "JAB" | "JAC" | "JAD" | "JAE" | "JAF" | "JAG" | "JBA" | "JBB" | "JBC" | "JBD" | "JBE" | "JBF" | "JCA" | "JCB" | "JCC" | "JCD" | "JCE" | "JCF" | "JCG" | "JDA" | "JDB" | "JDC" | "JDD" | "JDE" | "JDF" | "JDG" | "JEA" | "JEB" | "JEC" | "JED" | "JEE" | "JEF" | "JFA" | "JFB" | "JFC" | "JFD" | "JFE" | "JFF" | "JFG" | "JGA" | "JGB" | "JGC" | "JGD" | "JGE" | "JGF" | "JHA" | "JHB" | "JHC" | "JHD" | "JHE" | "JHF" | "JIA" | "JIB" | "JIC" | "JID" | "JIE" | "JIF" | "JJA" | "JJB" | "JJC" | "JJD" | "JJE" | "JJF" | "JKA" | "JKB" | "JKC" | "JKD" | "JKE" | "JKF" | "JLA" | "JLB" | "JLC" | "JLD" | "JLE" | "JLF" | "JMA" | "JMC" | "JMD" | "JME" | "JMF" | "JNB" | "JNC" | "JND" | "JNE" | "JNF" | "JNG" | "JOB" | "JOC" | "JOD" | "JOE" | "JOF" | "JPB" | "JPC" | "JPD" | "JPE" | "JPF" | "JPG" | "JQB" | "JQC" | "JQD" | "JQF" | "JQG" | "JRB" | "JRC" | "JRD" | "JRE" | "JRF" | "JRG" | "JSB" | "JSC" | "JSD" | "JSE" | "JSF" | "JSG" | "JTB" | "JTC" | "JTD" | "JTE" | "JTF" | "JTG" | "JUB" | "JUC" | "JUD" | "JUE" | "JUF" | "JUG" | "JVB" | "JVC" | "JVD" | "JVE" | "JVF" | "JVG" | "JWB" | "JWC" | "JWD" | "JWE" | "JWF" | "JWG" | "JXB" | "JXC" | "JXD" | "JXE" | "JXF" | "JXG" | "JYB" | "JYC" | "JYD" | "JYE" | "JYF" | "JYG" | "JZB" | "JZC" | "JZD" | "JZE" | "JZF" | "JZG" | "KAA" | "KAB" | "KAC" | "KAD" | "KAE" | "KAF" | "KAG" | "KBA" | "KBB" | "KBC" | "KBD" | "KBE" | "KBF" | "KBG" | "KCA" | "KCB" | "KCC" | "KCD" | "KCE" | "KCF" | "KCG" | "KDA" | "KDB" | "KDC" | "KDD" | "KDE" | "KEA" | "KEB" | "KEC" | "KED" | "KEE" | "KEF" | "KFA" | "KFB" | "KFC" | "KFD" | "KFE" | "KFF" | "KFG" | "KGA" | "KGB" | "KGC" | "KGD" | "KGE" | "KGF" | "KGG" | "KHA" | "KHB" | "KHC" | "KHD" | "KHE" | "KHF" | "KIA" | "KIB" | "KIC" | "KID" | "KIE" | "KIF" | "KJA" | "KJB" | "KJC" | "KJD" | "KJE" | "KJF" | "KKA" | "KKB" | "KKC" | "KKD" | "KKE" | "KKF" | "KLA" | "KLB" | "KLC" | "KLD" | "KLE" | "KLF" | "KMA" | "KMC" | "KMD" | "KME" | "KMF" | "KNB" | "KNC" | "KND" | "KNE" | "KNF" | "KNG" | "KOB" | "KOC" | "KOD" | "KOE" | "KOF" | "KPB" | "KPC" | "KPD" | "KPE" | "KPF" | "KPG" | "KQB" | "KQC" | "KQD" | "KQE" | "KQF" | "KQG" | "KRB" | "KRC" | "KRD" | "KRE" | "KRF" | "KRG" | "KSB" | "KSC" | "KSD" | "KSE" | "KSF" | "KSG" | "KTB" | "KTC" | "KTD" | "KTE" | "KTF" | "KTG" | "KUB" | "KUC" | "KUD" | "KUE" | "KUF" | "KUG" | "KVB" | "KVC" | "KVD" | "KVE" | "KVF" | "KVG" | "KWB" | "KWC" | "KWD" | "KWE" | "KWF" | "KWG" | "KXB" | "KXC" | "KXD" | "KXE" | "KXF" | "KXG" | "KYB" | "KYC" | "KYD" | "KYE" | "KYF" | "KYG" | "KZB" | "KZC" | "KZD" | "KZE" | "KZF" | "KZG" | "LAA" | "LAB" | "LAC" | "LAD" | "LAE" | "LAF" | "LAG" | "LBA" | "LBB" | "LBC" | "LBD" | "LBE" | "LBF" | "LBG" | "LCA" | "LCB" | "LCC" | "LCD" | "LCE" | "LCF" | "LCG" | "LDA" | "LDB" | "LDC" | "LDD" | "LDE" | "LDF" | "LEA" | "LEB" | "LEC" | "LED" | "LEE" | "LEF" | "LFA" | "LFB" | "LFC" | "LFD" | "LFE" | "LFF" | "LFG" | "LGA" | "LGB" | "LGC" | "LGD" | "LGE" | "LGF" | "LGG" | "LHA" | "LHB" | "LHC" | "LHD" | "LHE" | "LHF" | "LIA" | "LIB" | "LIC" | "LID" | "LIE" | "LIF" | "LJA" | "LJB" | "LJC" | "LJD" | "LJE" | "LJF" | "LKA" | "LKB" | "LKC" | "LKD" | "LKE" | "LKF" | "LLA" | "LLB" | "LLC" | "LLD" | "LLE" | "LLF" | "LMA" | "LMC" | "LMD" | "LME" | "LMF" | "LNB" | "LNC" | "LND" | "LNE" | "LNF" | "LNG" | "LOB" | "LOC" | "LOD" | "LOE" | "LOF" | "LPB" | "LPC" | "LPD" | "LPE" | "LPF" | "LPG" | "LQB" | "LQC" | "LQD" | "LQE" | "LQF" | "LQG" | "LRB" | "LRC" | "LRD" | "LRE" | "LRF" | "LRG" | "LSB" | "LSC" | "LSD" | "LSE" | "LSF" | "LSG" | "LTB" | "LTC" | "LTD" | "LTE" | "LTF" | "LTG" | "LUB" | "LUC" | "LUD" | "LUE" | "LUF" | "LUG" | "LVB" | "LVC" | "LVD" | "LVE" | "LVF" | "LVG" | "LWB" | "LWC" | "LWD" | "LWE" | "LWF" | "LWG" | "LXB" | "LXC" | "LXD" | "LXE" | "LXF" | "LXG" | "LYB" | "LYC" | "LYD" | "LYE" | "LYF" | "LYG" | "LZB" | "LZC" | "LZD" | "LZE" | "LZF" | "LZG" | "MAA" | "MAB" | "MAC" | "MAD" | "MAE" | "MAF" | "MAG" | "MBA" | "MBB" | "MBC" | "MBD" | "MBE" | "MBF" | "MBG" | "MCA" | "MCB" | "MCC" | "MCD" | "MCE" | "MCF" | "MCG" | "MDA" | "MDB" | "MDC" | "MDD" | "MDE" | "MDF" | "MDG" | "MEA" | "MEB" | "MEC" | "MED" | "MEE" | "MEF" | "MEG" | "MFA" | "MFB" | "MFC" | "MFD" | "MFE" | "MFF" | "MFG" | "MGA" | "MGB" | "MGC" | "MGD" | "MGE" | "MGF" | "MGG" | "MHA" | "MHB" | "MHC" | "MHD" | "MHE" | "MHF" | "MIA" | "MIB" | "MIC" | "MID" | "MIE" | "MIF" | "MJA" | "MJB" | "MJC" | "MJD" | "MJE" | "MKA" | "MKB" | "MKC" | "MKD" | "MKE" | "MKF" | "MLA" | "MLB" | "MLC" | "MLD" | "MLE" | "MLF" | "MMA" | "MMC" | "MMD" | "MME" | "MMF" | "MNB" | "MNC" | "MND" | "MNE" | "MNF" | "MNG" | "MOB" | "MOC" | "MOD" | "MOE" | "MOF" | "MPB" | "MPC" | "MPD" | "MPE" | "MPF" | "MPG" | "MQB" | "MQC" | "MQD" | "MQE" | "MQF" | "MQG" | "MRB" | "MRC" | "MRD" | "MRE" | "MRF" | "MRG" | "MSB" | "MSC" | "MSD" | "MSE" | "MSF" | "MSG" | "MTB" | "MTC" | "MTD" | "MTE" | "MTF" | "MTG" | "MUB" | "MUC" | "MUD" | "MUE" | "MUF" | "MUG" | "MVB" | "MVC" | "MVD" | "MVE" | "MVF" | "MVG" | "MWB" | "MWC" | "MWD" | "MWE" | "MWF" | "MWG" | "MXB" | "MXC" | "MXD" | "MXE" | "MXF" | "MXG" | "MYB" | "MYC" | "MYD" | "MYE" | "MYF" | "MYG" | "MZB" | "MZC" | "MZD" | "MZE" | "MZF" | "MZG" | "NAB" | "NAC" | "NAD" | "NAE" | "NAF" | "NAG" | "NBA" | "NBB" | "NBC" | "NBD" | "NBE" | "NBF" | "NBG" | "NCA" | "NCB" | "NCC" | "NCD" | "NCE" | "NCF" | "NCG" | "NDA" | "NDB" | "NDC" | "NDD" | "NDE" | "NDF" | "NDG" | "NEA" | "NEB" | "NEC" | "NED" | "NEE" | "NEF" | "NEG" | "NFA" | "NFB" | "NFC" | "NFD" | "NFE" | "NFF" | "NFG" | "NGA" | "NGB" | "NGC" | "NGD" | "NGE" | "NGF" | "NGG" | "NHA" | "NHB" | "NHC" | "NHD" | "NHE" | "NHF" | "NIA" | "NIB" | "NIC" | "NID" | "NIE" | "NIF" | "NJA" | "NJB" | "NJC" | "NJD" | "NJE" | "NJF" | "NKA" | "NKB" | "NKC" | "NKD" | "NKE" | "NKF" | "NLA" | "NLB" | "NLC" | "NLD" | "NLE" | "NLF" | "NMA" | "NMB" | "NMC" | "NMD" | "NME" | "NMF" | "NNB" | "NND" | "NNE" | "NNF" | "NNG" | "NOB" | "NOC" | "NOD" | "NOE" | "NOF" | "NOG" | "NPB" | "NPC" | "NPD" | "NPE" | "NPF" | "NQB" | "NQC" | "NQD" | "NQE" | "NQF" | "NQG" | "NRB" | "NRC" | "NRD" | "NRE" | "NRF" | "NRG" | "NSB" | "NSC" | "NSD" | "NSE" | "NSF" | "NSG" | "NTB" | "NTC" | "NTD" | "NTE" | "NTF" | "NTG" | "NUB" | "NUC" | "NUD" | "NUE" | "NUF" | "NUG" | "NVB" | "NVC" | "NVD" | "NVE" | "NVF" | "NVG" | "NWB" | "NWC" | "NWD" | "NWE" | "NWF" | "NWG" | "NXB" | "NXC" | "NXD" | "NXE" | "NXF" | "NXG" | "NYB" | "NYC" | "NYD" | "NYE" | "NYF" | "NYG" | "NZB" | "NZC" | "NZD" | "NZE" | "NZF" | "NZG" | "OAB" | "OAC" | "OAD" | "OAE" | "OAF" | "OAG" | "OBA" | "OBB" | "OBC" | "OBD" | "OBE" | "OBF" | "OCA" | "OCB" | "OCC" | "OCD" | "OCE" | "OCF" | "OCG" | "ODA" | "ODB" | "ODC" | "ODD" | "ODE" | "ODF" | "ODG" | "OEA" | "OEB" | "OEC" | "OED" | "OEE" | "OEF" | "OFA" | "OFB" | "OFC" | "OFD" | "OFE" | "OFF" | "OFG" | "OGA" | "OGB" | "OGC" | "OGD" | "OGE" | "OGF" | "OGG" | "OHA" | "OHB" | "OHC" | "OHD" | "OHE" | "OHF" | "OIA" | "OIB" | "OIC" | "OID" | "OIE" | "OIF" | "OJA" | "OJB" | "OJC" | "OJD" | "OJE" | "OJF" | "OKA" | "OKB" | "OKC" | "OKD" | "OKE" | "OKF" | "OLA" | "OLB" | "OLC" | "OLD" | "OLE" | "OLF" | "OMA" | "OMB" | "OMC" | "OMD" | "OME" | "OMF" | "ONB" | "OND" | "ONE" | "ONF" | "ONG" | "OOB" | "OOC" | "OOD" | "OOE" | "OOF" | "OOG" | "OPB" | "OPC" | "OPD" | "OPE" | "OPF" | "OQB" | "OQC" | "OQD" | "OQE" | "OQF" | "OQG" | "ORB" | "ORC" | "ORD" | "ORE" | "ORF" | "ORG" | "OSB" | "OSC" | "OSD" | "OSE" | "OSF" | "OTB" | "OTC" | "OTD" | "OTE" | "OTG" | "OUB" | "OUC" | "OUD" | "OUE" | "OUF" | "OUG" | "OVB" | "OVC" | "OVD" | "OVE" | "OVF" | "OVG" | "OWB" | "OWC" | "OWD" | "OWE" | "OWF" | "OWG" | "OXB" | "OXC" | "OXD" | "OXE" | "OXF" | "OXG" | "OYB" | "OYC" | "OYD" | "OYE" | "OYF" | "OYG" | "OZB" | "OZC" | "OZD" | "OZE" | "OZF" | "OZG" | "PAB" | "PAC" | "PAD" | "PAE" | "PAF" | "PAG" | "PBA" | "PBB" | "PBC" | "PBD" | "PBE" | "PBF" | "PCA" | "PCB" | "PCC" | "PCD" | "PCE" | "PCF" | "PCG" | "PDA" | "PDB" | "PDC" | "PDD" | "PDE" | "PDF" | "PDG" | "PEA" | "PEB" | "PEC" | "PED" | "PEE" | "PEF" | "PFA" | "PFB" | "PFC" | "PFD" | "PFE" | "PFF" | "PFG" | "PGA" | "PGB" | "PGC" | "PGD" | "PGE" | "PGF" | "PGG" | "PHA" | "PHB" | "PHC" | "PHD" | "PHE" | "PHF" | "PIA" | "PIB" | "PIC" | "PID" | "PIE" | "PIF" | "PJA" | "PJB" | "PJC" | "PJD" | "PJE" | "PJF" | "PKA" | "PKB" | "PKC" | "PKD" | "PKE" | "PKF" | "PLA" | "PLB" | "PLC" | "PLD" | "PLE" | "PLF" | "PMA" | "PMB" | "PMC" | "PMD" | "PME" | "PMF" | "PNB" | "PND" | "PNE" | "PNF" | "PNG" | "POB" | "POC" | "POD" | "POE" | "POF" | "POG" | "PPB" | "PPC" | "PPD" | "PPE" | "PPF" | "PQB" | "PQC" | "PQD" | "PQE" | "PQF" | "PQG" | "PRB" | "PRC" | "PRD" | "PRE" | "PRF" | "PRG" | "PSB" | "PSC" | "PSD" | "PSE" | "PSF" | "PTB" | "PTC" | "PTD" | "PTE" | "PTF" | "PTG" | "PUB" | "PUC" | "PUD" | "PUE" | "PUF" | "PUG" | "PVB" | "PVC" | "PVD" | "PVE" | "PVF" | "PVG" | "PWB" | "PWC" | "PWD" | "PWE" | "PWF" | "PWG" | "PXB" | "PXC" | "PXD" | "PXE" | "PXF" | "PXG" | "PYB" | "PYC" | "PYD" | "PYE" | "PYF" | "PYG" | "PZB" | "PZC" | "PZD" | "PZE" | "PZF" | "PZG" | "QAB" | "QAC" | "QAD" | "QAE" | "QAF" | "QAG" | "QBA" | "QBB" | "QBC" | "QBD" | "QBE" | "QBF" | "QCA" | "QCB" | "QCC" | "QCD" | "QCE" | "QCF" | "QCG" | "QDA" | "QDB" | "QDC" | "QDD" | "QDE" | "QDG" | "QEA" | "QEB" | "QEC" | "QED" | "QEE" | "QEF" | "QFA" | "QFB" | "QFC" | "QFD" | "QFE" | "QFF" | "QFG" | "QGA" | "QGB" | "QGC" | "QGD" | "QGE" | "QGF" | "QGG" | "QHA" | "QHB" | "QHC" | "QHD" | "QHE" | "QHF" | "QIA" | "QIB" | "QIC" | "QID" | "QIE" | "QIF" | "QJA" | "QJB" | "QJC" | "QJD" | "QJE" | "QJF" | "QKA" | "QKB" | "QKC" | "QKD" | "QKE" | "QKF" | "QLA" | "QLB" | "QLC" | "QLD" | "QLE" | "QLF" | "QMA" | "QMB" | "QMC" | "QMD" | "QME" | "QMF" | "QNB" | "QND" | "QNE" | "QNF" | "QNG" | "QOB" | "QOC" | "QOD" | "QOE" | "QOF" | "QOG" | "QPB" | "QPC" | "QPD" | "QPE" | "QPF" | "QQB" | "QQC" | "QQD" | "QQE" | "QQF" | "QQG" | "QRB" | "QRC" | "QRD" | "QRE" | "QRF" | "QRG" | "QSB" | "QSC" | "QSD" | "QSE" | "QSF" | "QSG" | "QTB" | "QTC" | "QTD" | "QTE" | "QTF" | "QTG" | "QUB" | "QUC" | "QUD" | "QUE" | "QUF" | "QUG" | "QVB" | "QVC" | "QVD" | "QVE" | "QVF" | "QWB" | "QWC" | "QWD" | "QWE" | "QWF" | "QWG" | "QXB" | "QXC" | "QXD" | "QXE" | "QXF" | "QXG" | "QYB" | "QYC" | "QYD" | "QYE" | "QYF" | "QYG" | "QZB" | "QZC" | "QZD" | "QZE" | "QZF" | "QZG" | "RAB" | "RAC" | "RAD" | "RAE" | "RAF" | "RAG" | "RBA" | "RBB" | "RBC" | "RBD" | "RBE" | "RBF" | "RCA" | "RCB" | "RCC" | "RCD" | "RCE" | "RCF" | "RCG" | "RDA" | "RDB" | "RDC" | "RDD" | "RDE" | "RDF" | "RDG" | "REA" | "REB" | "REC" | "RED" | "REE" | "REF" | "RFA" | "RFB" | "RFC" | "RFD" | "RFE" | "RFF" | "RFG" | "RGA" | "RGB" | "RGC" | "RGD" | "RGE" | "RGF" | "RGG" | "RHA" | "RHB" | "RHC" | "RHD" | "RHE" | "RHF" | "RIA" | "RIB" | "RIC" | "RID" | "RIE" | "RIF" | "RJA" | "RJB" | "RJC" | "RJD" | "RJE" | "RJF" | "RKA" | "RKB" | "RKC" | "RKD" | "RKE" | "RKF" | "RLA" | "RLB" | "RLC" | "RLD" | "RLE" | "RLF" | "RMA" | "RMB" | "RMC" | "RMD" | "RME" | "RMF" | "RNB" | "RND" | "RNE" | "RNF" | "RNG" | "ROB" | "ROC" | "ROD" | "ROE" | "ROF" | "ROG" | "RPB" | "RPC" | "RPD" | "RPE" | "RPF" | "RQB" | "RQC" | "RQD" | "RQE" | "RQF" | "RQG" | "RRC" | "RRD" | "RRE" | "RRF" | "RRG" | "RSB" | "RSC" | "RSD" | "RSE" | "RSF" | "RTB" | "RTC" | "RTD" | "RTE" | "RTF" | "RTG" | "RUB" | "RUC" | "RUD" | "RUE" | "RUF" | "RUG" | "RVB" | "RVC" | "RVD" | "RVE" | "RVF" | "RVG" | "RWB" | "RWC" | "RWD" | "RWE" | "RWF" | "RWG" | "RXB" | "RXC" | "RXD" | "RXE" | "RXF" | "RXG" | "RYB" | "RYC" | "RYD" | "RYE" | "RYF" | "RYG" | "RZB" | "RZC" | "RZD" | "RZE" | "RZF" | "RZG" | "SAB" | "SAC" | "SAD" | "SAE" | "SAF" | "SAG" | "SBA" | "SBB" | "SBC" | "SBD" | "SBE" | "SBF" | "SCA" | "SCB" | "SCC" | "SCD" | "SCE" | "SCF" | "SCG" | "SDA" | "SDB" | "SDC" | "SDD" | "SDE" | "SDF" | "SDG" | "SEA" | "SEB" | "SEC" | "SED" | "SEE" | "SEF" | "SFA" | "SFB" | "SFC" | "SFD" | "SFE" | "SFF" | "SFG" | "SGA" | "SGB" | "SGC" | "SGD" | "SGE" | "SGF" | "SGG" | "SHA" | "SHB" | "SHC" | "SHD" | "SHE" | "SHF" | "SIA" | "SIB" | "SIC" | "SID" | "SIE" | "SIF" | "SJA" | "SJB" | "SJC" | "SJD" | "SJE" | "SJF" | "SKA" | "SKB" | "SKC" | "SKD" | "SKE" | "SKF" | "SLA" | "SLB" | "SLC" | "SLD" | "SLE" | "SLF" | "SMA" | "SMB" | "SMC" | "SMD" | "SME" | "SMF" | "SNB" | "SND" | "SNE" | "SNF" | "SNG" | "SOB" | "SOC" | "SOD" | "SOE" | "SOF" | "SOG" | "SPB" | "SPC" | "SPD" | "SPE" | "SPF" | "SPG" | "SQB" | "SQC" | "SQD" | "SQE" | "SQF" | "SQG" | "SRB" | "SRC" | "SRD" | "SRE" | "SRF" | "SRG" | "SSB" | "SSC" | "SSD" | "SSE" | "SSF" | "SSG" | "STB" | "STC" | "STD" | "STE" | "STF" | "STG" | "SUB" | "SUC" | "SUD" | "SUE" | "SUF" | "SUG" | "SVB" | "SVC" | "SVD" | "SVE" | "SVF" | "SVG" | "SWB" | "SWC" | "SWD" | "SWE" | "SWF" | "SWG" | "SXB" | "SXC" | "SXD" | "SXE" | "SXF" | "SXG" | "SYB" | "SYC" | "SYD" | "SYE" | "SYF" | "SYG" | "SZB" | "SZC" | "SZD" | "SZE" | "SZF" | "SZG" | "TAB" | "TAC" | "TAD" | "TAE" | "TAF" | "TAG" | "TBA" | "TBB" | "TBC" | "TBD" | "TBE" | "TBF" | "TCA" | "TCB" | "TCC" | "TCD" | "TCE" | "TCF" | "TCG" | "TDA" | "TDB" | "TDC" | "TDD" | "TDE" | "TDF" | "TDG" | "TEA" | "TEB" | "TEC" | "TED" | "TEE" | "TEF" | "TFA" | "TFB" | "TFC" | "TFD" | "TFE" | "TFF" | "TFG" | "TGA" | "TGB" | "TGC" | "TGD" | "TGE" | "TGF" | "TGG" | "THA" | "THB" | "THC" | "THD" | "THE" | "THF" | "TIA" | "TIB" | "TIC" | "TID" | "TIE" | "TIF" | "TJA" | "TJB" | "TJC" | "TJD" | "TJE" | "TJF" | "TKA" | "TKB" | "TKC" | "TKD" | "TKE" | "TKF" | "TLA" | "TLB" | "TLC" | "TLD" | "TLE" | "TLF" | "TMA" | "TMB" | "TMC" | "TMD" | "TME" | "TMF" | "TNB" | "TNC" | "TND" | "TNE" | "TNF" | "TNG" | "TOB" | "TOC" | "TOD" | "TOE" | "TOF" | "TOG" | "TPB" | "TPC" | "TPD" | "TPE" | "TPF" | "TPG" | "TQB" | "TQC" | "TQD" | "TQE" | "TQF" | "TQG" | "TRB" | "TRC" | "TRD" | "TRE" | "TRF" | "TRG" | "TSB" | "TSC" | "TSD" | "TSE" | "TSF" | "TSG" | "TTB" | "TTC" | "TTD" | "TTE" | "TTF" | "TTG" | "TUB" | "TUD" | "TUE" | "TUF" | "TUG" | "TVB" | "TVC" | "TVD" | "TVE" | "TVF" | "TVG" | "TWB" | "TWC" | "TWD" | "TWE" | "TWF" | "TWG" | "TXB" | "TXC" | "TXD" | "TXE" | "TXF" | "TXG" | "TYB" | "TYC" | "TYD" | "TYE" | "TYF" | "TYG" | "TZB" | "TZC" | "TZD" | "TZE" | "TZF" | "TZG" | "UAB" | "UAC" | "UAD" | "UAE" | "UAF" | "UAG" | "UBA" | "UBB" | "UBC" | "UBD" | "UBE" | "UBF" | "UCA" | "UCB" | "UCC" | "UCD" | "UCE" | "UCF" | "UCG" | "UDA" | "UDB" | "UDC" | "UDD" | "UDE" | "UDF" | "UDG" | "UEA" | "UEB" | "UEC" | "UED" | "UEE" | "UEF" | "UFA" | "UFB" | "UFC" | "UFD" | "UFF" | "UFG" | "UGA" | "UGB" | "UGC" | "UGD" | "UGE" | "UGF" | "UGG" | "UHA" | "UHB" | "UHC" | "UHD" | "UHE" | "UHF" | "UIA" | "UIB" | "UIC" | "UID" | "UIE" | "UIF" | "UJA" | "UJB" | "UJC" | "UJD" | "UJE" | "UJF" | "UKA" | "UKB" | "UKC" | "UKD" | "UKE" | "UKF" | "ULA" | "ULB" | "ULC" | "ULD" | "ULE" | "ULF" | "UMA" | "UMB" | "UMC" | "UMD" | "UME" | "UMF" | "UNB" | "UNC" | "UND" | "UNE" | "UNF" | "UNG" | "UOB" | "UOC" | "UOD" | "UOE" | "UOF" | "UOG" | "UPB" | "UPC" | "UPD" | "UPE" | "UPF" | "UPG" | "UQB" | "UQC" | "UQD" | "UQE" | "UQF" | "UQG" | "URB" | "URC" | "URD" | "URE" | "URF" | "URG" | "USB" | "USC" | "USD" | "USE" | "USF" | "USG" | "UTB" | "UTC" | "UTD" | "UTE" | "UTF" | "UTG" | "UUB" | "UUC" | "UUD" | "UUE" | "UUF" | "UUG" | "UVB" | "UVC" | "UVD" | "UVE" | "UVF" | "UVG" | "UWB" | "UWC" | "UWD" | "UWE" | "UWF" | "UWG" | "UXB" | "UXC" | "UXD" | "UXE" | "UXF" | "UXG" | "UYB" | "UYC" | "UYD" | "UYE" | "UYF" | "UYG" | "UZB" | "UZC" | "UZD" | "UZE" | "UZF" | "UZG" | "VAB" | "VAC" | "VAD" | "VAE" | "VAF" | "VAG" | "VBA" | "VBB" | "VBC" | "VBD" | "VBE" | "VBF" | "VBG" | "VCA" | "VCB" | "VCC" | "VCD" | "VCE" | "VCF" | "VCG" | "VDA" | "VDB" | "VDC" | "VDD" | "VDE" | "VDF" | "VDG" | "VEA" | "VEB" | "VEC" | "VED" | "VEE" | "VEF" | "VFA" | "VFB" | "VFC" | "VFD" | "VFE" | "VFF" | "VFG" | "VGA" | "VGB" | "VGC" | "VGD" | "VGE" | "VGF" | "VGG" | "VHA" | "VHB" | "VHC" | "VHD" | "VHE" | "VHF" | "VIA" | "VIB" | "VIC" | "VID" | "VIE" | "VIF" | "VJA" | "VJB" | "VJC" | "VJD" | "VJE" | "VKA" | "VKB" | "VKC" | "VKD" | "VKE" | "VKF" | "VLA" | "VLB" | "VLC" | "VLD" | "VLE" | "VLF" | "VMA" | "VMB" | "VMC" | "VMD" | "VME" | "VMF" | "VNB" | "VNC" | "VND" | "VNE" | "VNF" | "VNG" | "VOB" | "VOC" | "VOD" | "VOE" | "VOF" | "VOG" | "VPB" | "VPC" | "VPD" | "VPE" | "VPF" | "VPG" | "VQB" | "VQC" | "VQD" | "VQE" | "VQF" | "VQG" | "VRB" | "VRC" | "VRD" | "VRE" | "VRF" | "VRG" | "VSB" | "VSC" | "VSD" | "VSE" | "VSF" | "VSG" | "VTB" | "VTC" | "VTD" | "VTE" | "VTF" | "VTG" | "VUB" | "VUC" | "VUD" | "VUE" | "VUF" | "VUG" | "VVB" | "VVC" | "VVD" | "VVE" | "VVF" | "VVG" | "VWB" | "VWC" | "VWD" | "VWE" | "VWF" | "VWG" | "VXC" | "VXD" | "VXE" | "VXF" | "VXG" | "VYB" | "VYC" | "VYD" | "VYE" | "VYF" | "VYG" | "VZB" | "VZC" | "VZD" | "VZE" | "VZF" | "VZG" | "WAB" | "WAC" | "WAD" | "WAE" | "WAF" | "WAG" | "WBA" | "WBB" | "WBC" | "WBD" | "WBE" | "WBF" | "WBG" | "WCA" | "WCB" | "WCC" | "WCD" | "WCE" | "WCF" | "WCG" | "WDA" | "WDC" | "WDD" | "WDE" | "WDF" | "WDG" | "WEA" | "WEB" | "WEC" | "WED" | "WEE" | "WEF" | "WFA" | "WFB" | "WFC" | "WFD" | "WFE" | "WFF" | "WFG" | "WGA" | "WGB" | "WGC" | "WGD" | "WGE" | "WGF" | "WGG" | "WHA" | "WHB" | "WHC" | "WHD" | "WHE" | "WHF" | "WIA" | "WIB" | "WIC" | "WID" | "WIE" | "WIF" | "WJA" | "WJB" | "WJC" | "WJD" | "WJE" | "WJF" | "WKA" | "WKB" | "WKC" | "WKD" | "WKE" | "WKF" | "WLA" | "WLB" | "WLC" | "WLD" | "WLE" | "WLF" | "WMA" | "WMB" | "WMC" | "WMD" | "WME" | "WMF" | "WNB" | "WNC" | "WND" | "WNE" | "WNF" | "WNG" | "WOB" | "WOC" | "WOD" | "WOE" | "WOF" | "WOG" | "WPB" | "WPC" | "WPD" | "WPE" | "WPF" | "WPG" | "WQB" | "WQC" | "WQD" | "WQE" | "WQF" | "WQG" | "WRB" | "WRC" | "WRD" | "WRE" | "WRF" | "WRG" | "WSB" | "WSC" | "WSD" | "WSE" | "WSF" | "WSG" | "WTB" | "WTC" | "WTD" | "WTE" | "WTF" | "WTG" | "WUB" | "WUC" | "WUD" | "WUE" | "WUF" | "WUG" | "WVB" | "WVC" | "WVD" | "WVE" | "WVF" | "WVG" | "WWB" | "WWC" | "WWD" | "WWE" | "WWF" | "WWG" | "WXB" | "WXC" | "WXD" | "WXE" | "WXF" | "WXG" | "WYB" | "WYC" | "WYD" | "WYE" | "WYF" | "WYG" | "WZB" | "WZC" | "WZD" | "WZE" | "WZF" | "WZG" | "XAC" | "XAD" | "XAE" | "XAF" | "XBA" | "XBB" | "XBC" | "XBD" | "XBE" | "XBF" | "XBG" | "XCA" | "XCB" | "XCC" | "XCD" | "XCE" | "XCF" | "XCG" | "XDA" | "XDB" | "XDC" | "XDD" | "XDE" | "XDF" | "XDG" | "XEA" | "XEB" | "XEC" | "XED" | "XEE" | "XEF" | "XFA" | "XFB" | "XFC" | "XFD" | "XFE" | "XFF" | "XFG" | "XGA" | "XGB" | "XGC" | "XGD" | "XGE" | "XGF" | "XGG" | "XHA" | "XHB" | "XHC" | "XHD" | "XHE" | "XHF" | "XIA" | "XIB" | "XIC" | "XID" | "XIE" | "XIF" | "XJA" | "XJB" | "XJC" | "XJD" | "XJE" | "XJF" | "XKA" | "XKB" | "XKC" | "XKD" | "XKE" | "XKF" | "XLA" | "XLB" | "XLC" | "XLD" | "XLE" | "XLF" | "XMA" | "XMB" | "XMC" | "XMD" | "XME" | "XMF" | "XNB" | "XNC" | "XND" | "XNE" | "XNF" | "XNG" | "XOB" | "XOC" | "XOD" | "XOE" | "XOF" | "XOG" | "XPB" | "XPC" | "XPD" | "XPE" | "XPF" | "XPG" | "XQB" | "XQC" | "XQD" | "XQF" | "XQG" | "XRB" | "XRC" | "XRD" | "XRE" | "XRF" | "XRG" | "XSB" | "XSC" | "XSD" | "XSE" | "XSF" | "XSG" | "XTB" | "XTC" | "XTD" | "XTE" | "XTF" | "XTG" | "XUB" | "XUC" | "XUD" | "XUE" | "XUF" | "XUG" | "XVB" | "XVC" | "XVD" | "XVE" | "XVF" | "XVG" | "XWB" | "XWC" | "XWD" | "XWE" | "XWF" | "XWG" | "XXB" | "XXC" | "XXD" | "XXE" | "XXF" | "XXG" | "XYB" | "XYC" | "XYD" | "XYE" | "XYF" | "XYG" | "XZB" | "XZC" | "XZD" | "XZE" | "XZF" | "XZG" | "YAB" | "YAC" | "YAD" | "YAE" | "YAF" | "YAG" | "YBA" | "YBB" | "YBC" | "YBD" | "YBE" | "YBF" | "YCA" | "YCB" | "YCD" | "YCE" | "YCF" | "YCG" | "YDA" | "YDB" | "YDC" | "YDD" | "YDE" | "YDF" | "YDG" | "YEA" | "YEB" | "YEC" | "YED" | "YEE" | "YEF" | "YFA" | "YFB" | "YFC" | "YFD" | "YFE" | "YFG" | "YGA" | "YGB" | "YGC" | "YGD" | "YGE" | "YGF" | "YGG" | "YHA" | "YHB" | "YHC" | "YHD" | "YHE" | "YHF" | "YIA" | "YIB" | "YIC" | "YID" | "YIE" | "YIF" | "YJA" | "YJB" | "YJC" | "YJD" | "YJE" | "YJF" | "YKA" | "YKB" | "YKC" | "YKD" | "YKE" | "YKF" | "YLA" | "YLB" | "YLC" | "YLD" | "YLE" | "YLF" | "YMA" | "YMB" | "YMC" | "YMD" | "YME" | "YMF" | "YNB" | "YNC" | "YND" | "YNE" | "YNF" | "YNG" | "YOB" | "YOC" | "YOD" | "YOE" | "YOF" | "YOG" | "YPB" | "YPC" | "YPD" | "YPE" | "YPF" | "YPG" | "YQB" | "YQC" | "YQD" | "YQF" | "YQG" | "YRB" | "YRC" | "YRD" | "YRE" | "YRF" | "YRG" | "YSB" | "YSC" | "YSD" | "YSE" | "YSF" | "YSG" | "YTB" | "YTC" | "YTD" | "YTE" | "YTF" | "YTG" | "YUB" | "YUC" | "YUD" | "YUE" | "YUF" | "YUG" | "YVB" | "YVC" | "YVD" | "YVE" | "YVF" | "YVG" | "YWB" | "YWC" | "YWD" | "YWE" | "YWF" | "YWG" | "YXB" | "YXC" | "YXD" | "YXE" | "YXF" | "YXG" | "YYB" | "YYC" | "YYD" | "YYE" | "YYF" | "YYG" | "YZB" | "YZC" | "YZD" | "YZE" | "YZF" | "YZG" | "ZAB" | "ZAD" | "ZAE" | "ZAF" | "ZAG" | "ZBA" | "ZBB" | "ZBC" | "ZBD" | "ZBE" | "ZBF" | "ZCA" | "ZCB" | "ZCC" | "ZCD" | "ZCE" | "ZCF" | "ZCG" | "ZDA" | "ZDB" | "ZDC" | "ZDD" | "ZDE" | "ZDF" | "ZDG" | "ZEA" | "ZEB" | "ZEC" | "ZED" | "ZEE" | "ZEF" | "ZFA" | "ZFB" | "ZFC" | "ZFD" | "ZFE" | "ZFF" | "ZFG" | "ZGA" | "ZGB" | "ZGC" | "ZGD" | "ZGE" | "ZGF" | "ZGG" | "ZHA" | "ZHB" | "ZHC" | "ZHD" | "ZHE" | "ZHF" | "ZIA" | "ZIB" | "ZIC" | "ZID" | "ZIE" | "ZIF" | "ZJA" | "ZJB" | "ZJC" | "ZJD" | "ZJE" | "ZJF" | "ZKA" | "ZKB" | "ZKC" | "ZKD" | "ZKE" | "ZKF" | "ZLA" | "ZLB" | "ZLC" | "ZLD" | "ZLE" | "ZLF" | "ZMA" | "ZMB" | "ZMC" | "ZMD" | "ZME" | "ZMF" | "ZNB" | "ZNC" | "ZND" | "ZNE" | "ZNF" | "ZNG" | "ZOB" | "ZOC" | "ZOD" | "ZOE" | "ZOF" | "ZPB" | "ZPC" | "ZPD" | "ZPE" | "ZPF" | "ZPG" | "ZQB" | "ZQC" | "ZQD" | "ZQF" | "ZQG" | "ZRB" | "ZRC" | "ZRD" | "ZRE" | "ZRF" | "ZRG" | "ZSB" | "ZSC" | "ZSD" | "ZSE" | "ZSF" | "ZSG" | "ZTB" | "ZTC" | "ZTD" | "ZTE" | "ZTF" | "ZTG" | "ZUB" | "ZUC" | "ZUD" | "ZUE" | "ZUF" | "ZUG" | "ZVB" | "ZVC" | "ZVD" | "ZVE" | "ZVF" | "ZVG" | "ZWB" | "ZWC" | "ZWD" | "ZWE" | "ZWF" | "ZWG" | "ZXB" | "ZXC" | "ZXD" | "ZXE" | "ZXF" | "ZXG" | "ZYB" | "ZYC" | "ZYD" | "ZYE" | "ZYF" | "ZYG" | "ZZB" | "ZZC" | "ZZD" | "ZZE" | "ZZF" | "ZZG" | (string & {});
export type FactionTerritoryOwnership = {
    "id": string;
    "irradiated": boolean;
    "owned_by": (FactionId) | (null);
    "acquired_at": (Integer) | (null);
};
export type FactionTerritoryWar = {
    "war_id": Integer;
    "territory": string;
    "start": Integer;
    "end": (Integer) | (null); /** The score target of the war. */
    "target": Integer;
    "winner"?: (FactionId) | (null) | null; /** The factions involved in the territory war. */
    "factions": Array<FactionTerritoryWarParticipant>;
};
/** The fields 'chain' and 'players_on_wall' exist only for wars with the result 'in_progress'. */
export type FactionTerritoryWarFaction = {
    "id": FactionId;
    "name": string;
    "score": Integer;
    "chain"?: Integer | null;
    "players_on_wall"?: Array<FactionTerritoryWarFactionWallPlayers> | null;
};
export type FactionTerritoryWarFactionWallPlayers = {
    "id": UserId;
    "name": string;
};
export type FactionTerritoryWarfare = {
    "id": TerritoryWarId;
    "territory": FactionTerritoryEnum;
    "start": Integer;
    "end": Integer;
    "target": Integer;
    "aggressor": FactionTerritoryWarFaction;
    "defender": FactionTerritoryWarFaction;
    "result": string;
};
export type FactionTerritoryWarFinished = {
    "id": TerritoryWarId;
    "territory": FactionTerritoryEnum;
    "start": Integer;
    "end": Integer;
    "target": Integer;
    "result": FactionTerritoryWarResultEnum;
    "factions": Array<FactionTerritoryWarFinishedFaction>;
};
export type FactionTerritoryWarFinishedFaction = {
    "id": FactionId;
    "name": string;
    "score": Integer;
    "is_aggressor": boolean;
};
export type FactionTerritoryWarOngoing = {
    "id": TerritoryWarId;
    "territory": FactionTerritoryEnum;
    "start": Integer;
    "end": Integer;
    "target": Integer;
    "factions": Array<FactionTerritoryWarOngoingFaction>;
};
export type FactionTerritoryWarOngoingFaction = {
    "id": FactionId;
    "name": string;
    "score": Integer;
    "is_aggressor": boolean;
    "chain": Integer;
    "playerIds": Array<UserId>;
};
export type FactionTerritoryWarParticipant = {
    "id": FactionId;
    "name": string;
    "score": Integer; /** Faction's current chain. */
    "chain": Integer;
    "is_aggressor": boolean;
    "playerIds": Array<UserId>;
};
export type FactionTerritoryWarReport = {
    "id": TerritoryWarId;
    "territory": FactionTerritoryEnum;
    "started_at": Integer;
    "ended_at": Integer; /** Winning faction id. */
    "winner": FactionId;
    "result": string;
    "factions": Array<FactionTerritoryWarReportFaction>;
};
export type FactionTerritoryWarReportFaction = {
    "id": FactionId;
    "name": string;
    "score": Integer;
    "joins": Integer;
    "clears": Integer;
    "is_aggressor": boolean;
    "members": Array<FactionTerritoryWarReportMembers>;
};
export type FactionTerritoryWarReportMembers = {
    "id": UserId;
    "username": string;
    "level": Integer;
    "score": Integer;
    "joins": Integer;
    "clears": Integer;
};
export type FactionTerritoryWarReportResponse = {
    "territorywarreport": FactionTerritoryWarReport;
};
export type FactionTerritoryWarResultEnum = "success_assault" | "fail_assault" | "end_with_nap" | "end_with_destroy_attack" | "end_with_destroy_defense" | "end_with_peace_treaty" | "end_with_dirty_bomb" | (string & {});
export type FactionTerritoryWarsCategoryEnum = "finished" | "ongoing" | (string & {});
export type FactionTerritoryWarsHistoryResponse = {
    "territorywars": Array<FactionTerritoryWarFinished>;
};
export type FactionUpgradeDetails = {
    "id": FactionBranchId;
    "name": string;
    "ability": string;
    "level": Integer;
    "cost": Integer;
    "unlocked_at": Integer;
};
export type FactionUpgrades = {
    "core": {
        "upgrades"?: Array<FactionUpgradeDetails> | null;
    };
    "peace": Array<FactionBranchDetails>;
    "war": Array<FactionBranchDetails>;
};
export type FactionUpgradesResponse = {
    "upgrades": FactionUpgrades;
    "state": FactionBranchStateEnum;
};
export type FactionWarfareChainsResponse = {
    "warfarechains": Array<FactionChainWarfare>;
    "_metadata": RequestMetadataWithLinks;
};
export type FactionWarfareDirtyBomb = {
    "id": DirtyBombId;
    "planted_at": Integer;
    "detonated_at": Integer;
    "faction": FactionWarfareDirtyBombTargetFaction;
    "user": (FactionWarfareDirtyBombPlanter) | (null);
};
export type FactionWarfareDirtyBombPlanter = {
    "id": UserId;
    "name": string;
};
export type FactionWarfareDirtyBombsResponse = {
    "dirtybombs": Array<FactionWarfareDirtyBomb>;
};
export type FactionWarfareDirtyBombTargetFaction = {
    "id": FactionId;
    "name": string;
    "respect_lost": Integer;
};
export type FactionWarfareRaidsResponse = {
    "warfareraids": Array<FactionRaidWarfare>;
    "_metadata": RequestMetadataWithLinks;
};
export type FactionWarfareRankedResponse = {
    "warfareranked": Array<FactionRankedWarDetails>;
    "_metadata": RequestMetadataWithLinks;
};
export type FactionWarfareResponse = {
    "warfare": (Array<FactionRankedWarDetails>) | (Array<FactionTerritoryWarfare>) | (Array<FactionChainWarfare>) | (Array<FactionRaidWarfare>) | (Array<FactionWarfareDirtyBomb>);
    "_metadata": RequestMetadataWithLinks;
};
export type FactionWarfareTerritoryWarsResponse = {
    "warfareterritory": Array<FactionTerritoryWarfare>;
    "_metadata": RequestMetadataWithLinks;
};
export type FactionWarfareTypeEnum = "ranked" | "territory" | "raid" | "chain" | "chainOngoing" | "db" | (string & {});
export type FactionWars = {
    "ranked": (FactionRankedWar) | (null);
    "raids": Array<FactionRaidWar>;
    "territory": Array<FactionTerritoryWar>;
};
export type FactionWarsResponse = {
    "pacts": Array<FactionPact>;
    "wars": FactionWars;
};
export type ForumCategoriesResponse = {
    "categories": Array<{
        "id": ForumId;
        "title": string;
        "acronym": string;
        "threads": Integer;
    }>;
};
export type ForumFeed = {
    "thread_id": ForumThreadId;
    "post_id": ForumPostId;
    "user": ForumThreadAuthor;
    "title": string;
    "text": string;
    "timestamp": Integer;
    "is_seen": boolean;
    "type": ForumFeedTypeEnum;
};
/** This represents the type of the activity. Values range from 1 to 8 where: * 1 = 'X posted on a thread', * 2 = 'X created a thread', * 3 = 'X liked your thread', * 4 = 'X disliked your thread', * 5 = 'X liked your post', * 6 = 'X disliked your post', * 7 = 'X quoted your post'. */
export type ForumFeedTypeEnum = 1 | 2 | 3 | 4 | 5 | 6 | 7 | (number & {});
export type ForumId = Integer;
export type ForumLookupResponse = {
    "selections": Array<ForumSelectionName>;
};
export type ForumPoll = {
    "question": string;
    "answers_count": Integer;
    "answers": Array<ForumPollVote>;
};
export type ForumPollVote = {
    "answer": string;
    "votes": Integer;
};
export type ForumPost = {
    "id": ForumPostId;
    "thread_id": ForumThreadId;
    "author": ForumThreadAuthor; /** Indicates whether post was made using the old formatting engine which doesn't use HTML. */
    "is_legacy": boolean;
    "is_topic": boolean;
    "is_edited": boolean;
    "is_pinned": boolean;
    "created_time": Integer; /** 'edited_by' is null when 'is_edited' is false. */
    "edited_by": (UserId) | (null);
    "has_quote": boolean; /** 'quoted_post_id' is null when 'has_quote' is false. */
    "quoted_post_id": (Integer) | (null); /** depending on the input 'cat' parameter, this will either return raw value (with HTML) or plain text. Legacy posts are returned as is, they can't be stripped of tags. */
    "content": string;
    "likes": Integer;
    "dislikes": Integer;
};
export type ForumPostId = Integer;
export type ForumPostsResponse = {
    "posts": Array<ForumPost>;
    "_metadata": RequestMetadataWithLinks;
};
export type ForumSearchPost = (ForumPost) & ({
    "thread_title": string;
    "forum_id": ForumId;
});
export type ForumSearchResponse = {
    "search": Array<ForumSearchPost>;
    "_metadata": RequestMetadataWithLinksAndTotal;
};
export type ForumSelectionName = ("categories" | "posts" | "search" | "thread" | "threads" | "lookup" | "timestamp" | (string & {})) | (string);
export type ForumSubscribedThread = {
    "id": ForumThreadId;
    "forum_id": ForumId;
    "author": ForumThreadAuthor;
    "title": string;
    "posts": ForumSubscribedThreadPostsCount;
};
export type ForumSubscribedThreadPostsCount = {
    "new": Integer;
    "total": Integer;
};
export type ForumThreadAuthor = {
    "id": UserId;
    "username": string;
    "karma": Integer;
};
export type ForumThreadBase = {
    "id": ForumThreadId;
    "title": string;
    "forum_id": ForumId;
    "posts": Integer;
    "rating": Integer; /** Total number of times players have opened this thread. */
    "views": Integer;
    "author": ForumThreadAuthor;
    "last_poster": (ForumThreadAuthor) | (null);
    "first_post_time": Integer;
    "last_post_time": (Integer) | (null);
    "has_poll": boolean;
    "is_locked": boolean;
    "is_sticky": boolean;
};
export type ForumThreadExtended = (ForumThreadBase) & ({
    "content": string;
    "content_raw": string; /** 'poll' is null when 'has_poll' is false. */
    "poll": (ForumPoll) | (null);
});
export type ForumThreadId = Integer;
export type ForumThreadResponse = {
    "thread": ForumThreadExtended;
};
export type ForumThreadsResponse = {
    "threads": Array<ForumThreadBase>;
    "_metadata": RequestMetadataWithLinks;
};
export type ForumThreadUserExtended = (ForumThreadBase) & ({
    "new_posts": (Integer) | (null);
});
export type GymClassEnum = "Basic" | "Lightweight" | "Middleweight" | "Heavyweight" | "Specialist" | (string & {});
export type GymId = Integer;
export type HalloweenBasketUpgradeId = Integer;
export type HofValue = {
    "value": Integer;
    "rank": Integer;
};
export type HofValueFloat = {
    "value": number;
    "rank": Integer;
};
export type HofValueString = {
    "value": string;
    "rank": (Integer) | (null);
};
export type HonorId = Integer;
export type HonorRarityEnum = "Extremely Rare" | "Very Rare" | "Rare" | "Limited" | "Uncommon" | "Common" | "Very Common" | "Unknown" | "Unknown Rarity" | (string & {});
export type HonorTypeEnum = "attacking" | "camo" | "weapons" | "education" | "crimes" | "drugs" | "jail" | "hospital" | "travel" | "gym" | "level" | "competitions" | "money" | "items" | "commitment" | "casino" | "missions" | "misc" | "default" | (string & {});
export type ItemBonusId = Integer;
export type ItemId = Integer;
export type ItemMarket = {
    "item": ItemMarketItem;
    "listings": Array<(ItemMarketListingNonstackable) | (ItemMarketListingStackable)>; /** Timestamp when the data was globally cached at. */
    "cache_timestamp": Integer; /** The minimum amount of time needed before the cache timestamp can change. */
    "cache_delay"?: Integer | null;
};
export type ItemMarketItem = {
    "id": ItemId;
    "name": string;
    "type": string;
    "average_price": Integer;
};
export type ItemMarketListingItemBonus = {
    "id": Integer;
    "title": string;
    "description": string;
    "value": Integer;
};
export type ItemMarketListingItemDetails = {
    "uid": ItemUid;
    "stats": (ItemMarketListingItemStats) | (null);
    "bonuses": Array<ItemMarketListingItemBonus>;
    "rarity": ("yellow" | "orange" | "red" | (string & {})) | (null);
};
export type ItemMarketListingItemStats = {
    "damage": (number) | (null);
    "accuracy": (number) | (null);
    "armor": (number) | (null);
    "quality": number;
};
export type ItemMarketListingNonstackable = {
    "price": Integer;
    "amount": Integer;
    "item_details": ItemMarketListingItemDetails;
};
export type ItemMarketListingStackable = {
    "price": Integer;
    "amount": Integer;
};
export type ItemModId = Integer;
export type ItemStatId = Integer;
export type ItemUid = Integer;
export type JobPositionArmyEnum = "Private" | "Corporal" | "Sergeant" | "Master Sergeant" | "Warrant Officer" | "Lieutenant" | "Major" | "Colonel" | "Brigadier" | "General" | (string & {});
export type JobPositionCasinoEnum = "Gaming Consultant" | "Marketing Manager" | "Revenue Manager" | "Casino Manager" | "Casino President" | "Dealer" | (string & {});
export type JobPositionEducationEnum = "Recess Supervisor" | "Substitute Teacher" | "Elementary Teacher" | "Secondary Teacher" | "Professor" | "Vice-Principal" | "Principal" | (string & {});
export type JobPositionGrocerEnum = "Bagboy" | "Price Labeler" | "Cashier" | "Food Delivery" | "Manager" | (string & {});
export type JobPositionLawEnum = "Law Student" | "Paralegal" | "Probate Lawyer" | "Trial Lawyer" | "Circuit Court Judge" | "Federal Judge" | (string & {});
export type JobPositionMedicalEnum = "Medical Student" | "Houseman" | "Senior Houseman" | "GP" | "Consultant" | "Surgeon" | "Brain Surgeon" | (string & {});
export type JobTypeEnum = "Army" | "Casino" | "Education" | "Grocer" | "Law" | "Medical" | (string & {});
export type KeyInfoAvailableLog = {
    "category_id": LogCategoryId;
    "log_ids": Array<LogId>;
};
export type KeyInfoResponse = {
    "info": {
        "selections": {
            "company": Array<string>;
            "faction": Array<FactionSelectionName>;
            "market": Array<MarketSelectionName>;
            "property": Array<string>;
            "torn": Array<TornSelectionName>;
            "user": Array<UserSelectionName>;
            "racing": Array<RacingSelectionName>;
            "forum": Array<ForumSelectionName>;
            "key": Array<KeySelectionName>;
        };
        "user": {
            "faction_id": (FactionId) | (null); /** Null only if the user is not in a company. */
            "company_id": (CompanyId) | (null);
            "id": UserId;
        };
        "access": {
            "level": Integer;
            "type": ApiKeyAccessTypeEnum;
            "sensitive_data": boolean;
            "legacy_permissions": boolean;
            "faction": boolean;
            "company": boolean;
            "log": {
                "custom_permissions": boolean;
                "available": Array<KeyInfoAvailableLog>;
            };
        };
    };
};
export type KeyLogParameterNameEnum = "bonus" | "cache" | "cat" | "cursor" | "filters" | "from" | "id" | "ids" | "legacy" | "limit" | "log" | "name" | "nanostamp" | "offset" | "report" | "sort" | "sortby" | "stat" | "striptags" | "stripTags" | "target" | "test" | "timestamp" | "to" | "type" | (string & {});
export type KeyLogResponse = {
    "log": Array<{
        "timestamp": Integer;
        "type": string;
        "selections": string;
        "id": (Integer) | (string) | (null);
        "comment"?: (string) | (null) | null;
        "ip": string;
        "parameters"?: Array<{
            "name": KeyLogParameterNameEnum;
            "value": (string) | (Integer);
        }> | null;
        "is_cached"?: boolean | null;
    }>;
};
export type KeySelectionName = ("info" | "log" | (string & {})) | (string);
export type LogCategoryId = Integer;
export type LogId = Integer;
export type MarketAuctionHouseCategory = "complete" | "ongoing" | (string & {});
export type MarketHistoryEntry = {
    "timestamp": Integer; /** 'price' is null when there were no sales that day. */
    "price": (Integer) | (null); /** 'circulation' is null when it was not recorded that day. */
    "circulation": (Integer) | (null);
};
export type MarketItemHistoryResponse = {
    "itemhistory": Array<MarketHistoryEntry>;
    "_metadata": RequestMetadataWithLinks;
};
export type MarketItemMarketResponse = {
    "itemmarket": ItemMarket;
    "_metadata": RequestMetadataWithLinksAndTotal;
};
export type MarketLookupResponse = {
    "selections": Array<MarketSelectionName>;
};
export type MarketPointsHistoryResponse = {
    "pointshistory": Array<MarketHistoryEntry>;
    "_metadata": RequestMetadataWithLinks;
};
export type MarketPropertiesResponse = {
    "properties": MarketPropertyDetails;
    "properties_timestamp": Integer; /** The minimum amount of time needed before the cache timestamp can change. */
    "properties_delay"?: Integer | null;
    "_metadata": RequestMetadataWithLinksAndTotal;
};
export type MarketPropertyDetails = {
    "listings": Array<{
        "happy": Integer;
        "cost": Integer;
        "market_price": Integer;
        "upkeep": Integer;
        "modifications": Array<PropertyModificationEnum>;
    }>;
    "property": BasicProperty;
};
export type MarketRentalDetails = {
    "listings": Array<{
        "happy": Integer;
        "cost": Integer;
        "cost_per_day": Integer;
        "rental_period": Integer;
        "market_price": Integer;
        "upkeep": Integer;
        "modifications": Array<PropertyModificationEnum>;
    }>;
    "property": BasicProperty;
};
export type MarketRentalsResponse = {
    "rentals": MarketRentalDetails;
    "rentals_timestamp": Integer; /** The minimum amount of time needed before the cache timestamp can change. */
    "rentals_delay"?: Integer | null;
    "_metadata": RequestMetadataWithLinksAndTotal;
};
export type MarketSelectionName = ("auctionhouse" | "auctionhouselisting" | "bazaar" | "itemhistory" | "itemmarket" | "pointshistory" | "pointsmarket" | "properties" | "rentals" | "lookup" | "timestamp" | (string & {})) | (string);
export type MarketSpecializedBazaarCategoryEnum = "Alcohol" | "Artifact" | "Booster" | "Candy" | "Car" | "Clothing" | "Collectible" | "Defensive" | "Drug" | "Energy Drink" | "Enhancer" | "Flower" | "Jewelry" | "Material" | "Medical" | "Melee" | "Other" | "Plushie" | "Primary" | "Secondary" | "Special" | "Supply Pack" | "Temporary" | "Tool" | (string & {});
export type MedalId = Integer;
export type MedalTypeEnum = "combat" | "commitment" | "crime" | "level" | "miscellaneous" | "networth" | "rank" | (string & {});
export type MeritId = Integer;
export type MissionDifficultyEnum = "Very easy" | "Easy" | "Medium" | "Hard" | "Very hard" | "Expert" | (string & {});
export type MissionRewardDetailsAmmo = {
    "id": AmmoId;
    "name": string;
    "type": TornItemAmmoTypeEnum;
};
export type MissionRewardDetailsItem = {
    "id": ItemId;
    "name": string;
    "type": TornItemTypeEnum;
    "sub_type": (TornItemWeaponTypeEnum) | (null);
};
export type MissionRewardDetailsUpgrade = {
    "id": ItemModId;
    "name": string;
};
export type MissionRewardUpgrade = "Item" | "Ammo" | "Upgrade" | (string & {});
export type MissionStatusEnum = "Accepted" | "Available" | "Failed" | "Completed" | (string & {});
export type News = {
    "id": string;
    "text": string;
    "timestamp": Integer;
};
export type NewsResponse = {
    "news": Array<News>;
    "_metadata": RequestMetadataWithLinks;
};
export type OrganizedCrimeName = string;
export type PersonalStatsAttackingExtended = {
    "attacking": {
        "attacks": {
            "won": Integer;
            "lost": Integer;
            "stalemate": Integer;
            "assist": Integer;
            "stealth": Integer;
        };
        "defends": {
            "won": Integer;
            "lost": Integer;
            "stalemate": Integer;
            "total": Integer;
        };
        "elo": Integer;
        "unarmored_wins": Integer;
        "highest_level_beaten": Integer;
        "escapes": {
            "player": Integer;
            "foes": Integer;
        };
        "killstreak": {
            "best": Integer;
            "current": Integer;
        };
        "hits": {
            "success": Integer;
            "miss": Integer;
            "critical": Integer;
            "one_hit_kills": Integer;
        };
        "damage": {
            "total": Integer;
            "best": Integer;
        };
        "networth": {
            "money_mugged": Integer;
            "largest_mug": Integer;
            "items_looted": Integer;
        };
        "ammunition": {
            "total": Integer;
            "special": Integer;
            "hollow_point": Integer;
            "tracer": Integer;
            "piercing": Integer;
            "incendiary": Integer;
        };
        "faction": {
            "respect": Integer;
            "retaliations": Integer;
            "ranked_war_hits": Integer;
            "raid_hits": Integer;
            "territory": {
                "wall_joins": Integer;
                "wall_clears": Integer;
                "wall_time": Integer;
            };
        };
    };
};
export type PersonalStatsAttackingPopular = {
    "attacking": {
        "attacks": {
            "won": Integer;
            "lost": Integer;
            "stalemate": Integer;
            "assist": Integer;
        };
        "defends": {
            "won": Integer;
            "lost": Integer;
            "stalemate": Integer;
        };
        "elo": Integer;
        "escapes": {
            "player": Integer;
            "foes": Integer;
        };
        "killstreak": {
            "best": Integer;
        };
        "hits": {
            "success": Integer;
            "miss": Integer;
            "critical": Integer;
            "one_hit_kills": Integer;
        };
        "damage": {
            "total": Integer;
            "best": Integer;
        };
        "networth": {
            "money_mugged": Integer;
            "largest_mug": Integer;
            "items_looted": Integer;
        };
        "ammunition": {
            "total": Integer;
            "special": Integer;
            "hollow_point": Integer;
            "tracer": Integer;
            "piercing": Integer;
            "incendiary": Integer;
        };
        "faction": {
            "respect": Integer;
            "ranked_war_hits": Integer;
        };
    };
};
export type PersonalStatsAttackingPublic = {
    "attacking": {
        "attacks": {
            "won": Integer;
            "lost": Integer;
            "stalemate": Integer;
            "assist": Integer;
            "stealth": Integer;
        };
        "defends": {
            "won": Integer;
            "lost": Integer;
            "stalemate": Integer;
            "total": Integer;
        };
        "elo": Integer;
        "unarmored_wins": Integer;
        "highest_level_beaten": Integer;
        "escapes": {
            "player": Integer;
            "foes": Integer;
        };
        "killstreak": {
            "best": Integer;
        };
        "hits": {
            "success": Integer;
            "miss": Integer;
            "critical": Integer;
            "one_hit_kills": Integer;
        };
        "damage": {
            "total": Integer;
            "best": Integer;
        };
        "networth": {
            "money_mugged": Integer;
            "largest_mug": Integer;
            "items_looted": Integer;
        };
        "ammunition": {
            "total": Integer;
            "special": Integer;
            "hollow_point": Integer;
            "tracer": Integer;
            "piercing": Integer;
            "incendiary": Integer;
        };
        "faction": {
            "respect": Integer;
            "retaliations": Integer;
            "ranked_war_hits": Integer;
            "raid_hits": Integer;
            "territory": {
                "wall_joins": Integer;
                "wall_clears": Integer;
                "wall_time": Integer;
            };
        };
    };
};
export type PersonalStatsBattleStats = {
    "battle_stats": {
        "strength": Integer;
        "defense": Integer;
        "speed": Integer;
        "dexterity": Integer;
        "total": Integer;
    };
};
export type PersonalStatsBounties = {
    "bounties": {
        "placed": {
            "amount": Integer;
            "value": Integer;
        };
        "collected": {
            "amount": Integer;
            "value": Integer;
        };
        "received": {
            "amount": Integer;
            "value": Integer;
        };
    };
};
export type PersonalStatsCategoryEnum = "all" | "popular" | "attacking" | "battle_stats" | "jobs" | "trading" | "jail" | "hospital" | "finishing_hits" | "communication" | "crimes" | "bounties" | "investments" | "items" | "travel" | "drugs" | "missions" | "racing" | "networth" | "other" | "itemmarketcustomers" | "itemmarketsales" | "itemmarketrevenue" | "itemmarketfees" | (string & {});
export type PersonalStatsCommunication = {
    "communication": {
        "mails_sent": {
            "total": Integer;
            "friends": Integer;
            "faction": Integer;
            "colleagues": Integer;
            "spouse": Integer;
        };
        "classified_ads": Integer;
        "personals": Integer;
    };
};
/** Response for PersonalStatsCrimes depends on which crime version user is currently. */
export type PersonalStatsCrimes = {
    "crimes": (PersonalStatsCrimesV1) | (PersonalStatsCrimesV2);
};
export type PersonalStatsCrimesPopular = {
    "crimes": {
        "total": Integer;
        "version": string;
    };
};
export type PersonalStatsCrimesV1 = {
    "total": Integer;
    "sell_illegal_goods": Integer;
    "theft": Integer;
    "auto_theft": Integer;
    "drug_deals": Integer;
    "computer": Integer;
    "fraud": Integer;
    "murder": Integer;
    "other": Integer;
    "organized_crimes": Integer;
    "version": string;
};
export type PersonalStatsCrimesV2 = {
    "offenses": {
        "vandalism": Integer;
        "fraud": Integer;
        "theft": Integer;
        "counterfeiting": Integer;
        "illicit_services": Integer;
        "cybercrime": Integer;
        "extortion": Integer;
        "illegal_production": Integer;
        "organized_crimes": Integer;
        "total": Integer;
    };
    "skills": {
        "search_for_cash": Integer;
        "bootlegging": Integer;
        "graffiti": Integer;
        "shoplifting": Integer;
        "pickpocketing": Integer;
        "card_skimming": Integer;
        "burglary": Integer;
        "hustling": Integer;
        "disposal": Integer;
        "cracking": Integer;
        "forgery": Integer;
        "scamming": Integer;
        "arson": Integer;
    };
    "version": string;
};
export type PersonalStatsDrugs = {
    "drugs": {
        "cannabis": Integer;
        "ecstasy": Integer;
        "ketamine": Integer;
        "lsd": Integer;
        "opium": Integer;
        "pcp": Integer;
        "shrooms": Integer;
        "speed": Integer;
        "vicodin": Integer;
        "xanax": Integer;
        "total": Integer;
        "overdoses": Integer;
        "rehabilitations": {
            "amount": Integer;
            "fees": Integer;
        };
    };
};
export type PersonalStatsFinishingHits = {
    "finishing_hits": {
        "heavy_artillery": Integer;
        "machine_guns": Integer;
        "rifles": Integer;
        "sub_machine_guns": Integer;
        "shotguns": Integer;
        "pistols": Integer;
        "temporary": Integer;
        "piercing": Integer;
        "slashing": Integer;
        "clubbing": Integer;
        "mechanical": Integer;
        "hand_to_hand": Integer;
    };
};
export type PersonalStatsHistoricStat = {
    "name": string;
    "value": Integer; /** Timestamp when the stat was last updated */
    "timestamp": Integer;
};
export type PersonalStatsHospital = {
    "hospital": {
        "times_hospitalized": Integer;
        "medical_items_used": Integer;
        "blood_withdrawn": Integer;
        "reviving": {
            "skill": Integer;
            "revives": Integer;
            "revives_received": Integer;
        };
    };
};
export type PersonalStatsHospitalPopular = {
    "hospital": {
        "medical_items_used": Integer;
        "reviving": {
            "skill": Integer;
            "revives": Integer;
        };
    };
};
export type PersonalStatsInvestments = {
    "investments": {
        "bank": {
            "total": Integer;
            "profit": Integer;
            "current": Integer;
            "time_remaining": Integer;
        };
        "stocks": {
            "profits": Integer;
            "losses": Integer;
            "fees": Integer;
            "net_profits": Integer;
            "payouts": Integer;
        };
    };
};
export type PersonalStatsItems = {
    "items": {
        "found": {
            "city": Integer;
            "dump": Integer;
            "easter_eggs": Integer;
        };
        "trashed": Integer;
        "used": {
            "books": Integer;
            "boosters": Integer;
            "consumables": Integer;
            "candy": Integer;
            "alcohol": Integer;
            "energy_drinks": Integer;
            "stat_enhancers": Integer;
            "easter_eggs": Integer;
        };
        "viruses_coded": Integer;
    };
};
export type PersonalStatsItemsPopular = {
    "items": {
        "found": {
            "dump": Integer;
        };
        "used": {
            "books": Integer;
            "boosters": Integer;
            "consumables": Integer;
            "candy": Integer;
            "alcohol": Integer;
            "energy_drinks": Integer;
            "stat_enhancers": Integer;
            "easter_eggs": Integer;
        };
    };
};
export type PersonalStatsJail = {
    "jail": {
        "times_jailed": Integer;
        "busts": {
            "success": Integer;
            "fails": Integer;
        };
        "bails": {
            "amount": Integer;
            "fees": Integer;
        };
    };
};
export type PersonalStatsJobsExtended = {
    "jobs": {
        "job_points_used": Integer;
        "trains_received": Integer;
        "stats": {
            "manual": Integer;
            "intelligence": Integer;
            "endurance": Integer;
            "total": Integer;
        };
    };
};
export type PersonalStatsJobsPublic = {
    "jobs": {
        "job_points_used": Integer;
        "trains_received": Integer;
    };
};
export type PersonalStatsMissions = {
    "missions": {
        "missions": Integer;
        "contracts": {
            "total": Integer;
            "duke": Integer;
        };
        "credits": Integer;
    };
};
export type PersonalStatsNetworthExtended = {
    "networth": {
        "total": Integer;
        "wallet": Integer;
        "vaults": Integer;
        "bank": Integer;
        "overseas_bank": Integer;
        "points": Integer;
        "inventory": Integer;
        "display_case": Integer;
        "bazaar": Integer;
        "item_market": Integer;
        "property": Integer;
        "stock_market": Integer;
        "auction_house": Integer;
        "bookie": Integer;
        "company": Integer;
        "enlisted_cars": Integer;
        "piggy_bank": Integer;
        "pending": Integer;
        "loans": Integer;
        "unpaid_fees": Integer;
    };
};
export type PersonalStatsNetworthPublic = {
    "networth": {
        "total": Integer;
    };
};
export type PersonalStatsOther = {
    "other": {
        "activity": {
            "time": Integer;
            "streak": {
                "best": Integer;
                "current": Integer;
            };
        };
        "awards": Integer;
        "merits_bought": Integer;
        "refills": {
            "energy": Integer;
            "nerve": Integer;
            "token": Integer;
        };
        "donator_days": Integer;
        "ranked_war_wins": Integer;
    };
};
export type PersonalStatsOtherPopular = {
    "other": {
        "activity": {
            "time": Integer;
            "streak": {
                "best": Integer;
                "current": Integer;
            };
        };
        "awards": Integer;
        "merits_bought": Integer;
        "refills": {
            "energy": Integer;
            "nerve": Integer;
        };
        "donator_days": Integer;
        "ranked_war_wins": Integer;
    };
};
export type PersonalStatsRacing = {
    "racing": {
        "skill": Integer;
        "points": Integer;
        "races": {
            "entered": Integer;
            "won": Integer;
        };
    };
};
export type PersonalStatsStatName = "attackswon" | "attackslost" | "attacksdraw" | "attacksassisted" | "defendswon" | "defendslost" | "defendsstalemated" | "elo" | "yourunaway" | "theyrunaway" | "unarmoredwon" | "bestkillstreak" | "attackhits" | "attackmisses" | "attackdamage" | "bestdamage" | "onehitkills" | "attackcriticalhits" | "roundsfired" | "specialammoused" | "hollowammoused" | "tracerammoused" | "piercingammoused" | "incendiaryammoused" | "attacksstealthed" | "retals" | "moneymugged" | "largestmug" | "itemslooted" | "highestbeaten" | "respectforfaction" | "rankedwarhits" | "raidhits" | "territoryjoins" | "territoryclears" | "territorytime" | "jobpointsused" | "trainsreceived" | "marketitemsbought" | "auctionswon" | "auctionsells" | "itemssent" | "trades" | "cityitemsbought" | "pointsbought" | "pointssold" | "bazaarcustomers" | "bazaarsales" | "bazaarprofit" | "jailed" | "peoplebusted" | "failedbusts" | "peoplebought" | "peopleboughtspent" | "hospital" | "medicalitemsused" | "bloodwithdrawn" | "reviveskill" | "revives" | "revivesreceived" | "heavyhits" | "machinehits" | "riflehits" | "smghits" | "shotgunhits" | "pistolhits" | "temphits" | "piercinghits" | "slashinghits" | "clubbinghits" | "mechanicalhits" | "h2hhits" | "mailssent" | "friendmailssent" | "factionmailssent" | "companymailssent" | "spousemailssent" | "classifiedadsplaced" | "personalsplaced" | "criminaloffensesold" | "sellillegalgoods" | "theftold" | "autotheftcrime" | "drugdealscrime" | "computercrime" | "fraudold" | "murdercrime" | "othercrime" | "organizedcrimes" | "bountiesplaced" | "totalbountyspent" | "bountiescollected" | "totalbountyreward" | "bountiesreceived" | "receivedbountyvalue" | "cityfinds" | "dumpfinds" | "itemsdumped" | "booksread" | "boostersused" | "consumablesused" | "candyused" | "alcoholused" | "energydrinkused" | "statenhancersused" | "eastereggsfound" | "eastereggsused" | "virusescoded" | "traveltimes" | "timespenttraveling" | "itemsboughtabroad" | "attackswonabroad" | "defendslostabroad" | "argtravel" | "mextravel" | "uaetravel" | "hawtravel" | "japtravel" | "uktravel" | "satravel" | "switravel" | "chitravel" | "cantravel" | "caytravel" | "drugsused" | "overdosed" | "rehabs" | "rehabcost" | "cantaken" | "exttaken" | "kettaken" | "lsdtaken" | "opitaken" | "pcptaken" | "shrtaken" | "spetaken" | "victaken" | "xantaken" | "missionscompleted" | "contractscompleted" | "dukecontractscompleted" | "missioncreditsearned" | "racingskill" | "racingpointsearned" | "racesentered" | "raceswon" | "networth" | "timeplayed" | "activestreak" | "bestactivestreak" | "awards" | "refills" | "nerverefills" | "tokenrefills" | "meritsbought" | "daysbeendonator" | "criminaloffenses" | "vandalism" | "theft" | "counterfeiting" | "fraud" | "illicitservices" | "cybercrime" | "extortion" | "illegalproduction" | "currentkillstreak" | "strength" | "defense" | "speed" | "dexterity" | "totalstats" | "manuallabor" | "intelligence" | "endurance" | "totalworkingstats" | "moneyinvested" | "investedprofit" | "investamount" | "banktimeleft" | "stockprofits" | "stocklosses" | "stockfees" | "stocknetprofits" | "stockpayouts" | "networthwallet" | "networthvault" | "networthbank" | "networthcayman" | "networthpoints" | "networthitems" | "networthdisplaycase" | "networthbazaar" | "networthitemmarket" | "networthproperties" | "networthstockmarket" | "networthauctionhouse" | "networthbookie" | "networthcompany" | "networthenlistedcars" | "networthpiggybank" | "networthpending" | "networthloan" | "networthunpaidfees" | "huntingskill" | "searchforcashskill" | "bootleggingskill" | "graffitiskill" | "shopliftingskill" | "pickpocketingskill" | "cardskimmingskill" | "burglaryskill" | "hustlingskill" | "disposalskill" | "crackingskill" | "forgeryskill" | "scammingskill" | "arsonskill" | (string & {});
export type PersonalStatsTrading = {
    "trading": {
        "items": {
            "bought": {
                "market": Integer;
                "shops": Integer;
            };
            "auctions": {
                "won": Integer;
                "sold": Integer;
            };
            "sent": Integer;
        };
        "trades": Integer;
        "points": {
            "bought": Integer;
            "sold": Integer;
        };
        "bazaar": {
            "customers": Integer;
            "sales": Integer;
            "profit": Integer;
        };
        "item_market"?: {
            "customers": Integer;
            "sales": Integer;
            "revenue": Integer;
            "fees": Integer;
        } | null;
    };
};
export type PersonalStatsTravel = {
    "travel": {
        "total": Integer;
        "time_spent": Integer;
        "items_bought": Integer;
        "hunting": {
            "skill": Integer;
        };
        "attacks_won": Integer;
        "defends_lost": Integer;
        "argentina": Integer;
        "canada": Integer;
        "cayman_islands": Integer;
        "china": Integer;
        "hawaii": Integer;
        "japan": Integer;
        "mexico": Integer;
        "united_arab_emirates": Integer;
        "united_kingdom": Integer;
        "south_africa": Integer;
        "switzerland": Integer;
    };
};
export type PersonalStatsTravelPopular = {
    "travel": {
        "total": Integer;
        "time_spent": Integer;
    };
};
export type PointsMarketResponse = {
    "pointsmarket": Array<{
        "id": Integer;
        "quantity": Integer;
        "cost": Integer;
        "total_cost": Integer;
    }>;
};
export type PokerTableId = Integer;
/** The property 'days_married' is not present if the status is 'Engaged' */
export type ProfileSpouse = {
    "id": UserId;
    "name": string;
    "status": UserMaritalStatusEnum;
    "days_married"?: Integer | null;
};
export type PropertyId = Integer;
export type PropertyLookupResponse = {
    "selections": Array<PropertySelectionName>;
};
export type PropertyModificationEnum = "Hot Tub" | "Sauna" | "Open Bar" | "Small Pool" | "Medium Pool" | "Large Pool" | "Small Vault" | "Medium Vault" | "Large Vault" | "Extra Large Vault" | "Medical Facility" | "Advanced Shooting Range" | "Airstrip" | "Private Yacht" | "Sufficient Interior Modification" | "Superior Interior Modification" | (string & {});
export type PropertyPropertyResponse = {
    "property": UserPropertyDetailsExtendedWithRent;
};
export type PropertySelectionName = ("property" | "lookup" | "timestamp" | (string & {})) | (string);
export type PropertyStaffEnum = "Maid" | "Guard" | "Doctor" | "Pilot" | "Butler" | (string & {});
export type PropertyTypeId = Integer;
export type Race = {
    "id": RaceId;
    "title": string;
    "track_id": RaceTrackId;
    "creator_id": UserId;
    "status": RaceStatusEnum;
    "laps": Integer;
    "participants": {
        "minimum": Integer;
        "maximum": Integer;
        "current": Integer;
    };
    "schedule": {
        "join_from": Integer;
        "join_until": Integer;
        "start": Integer;
        "end": (Integer) | (null);
    };
    "requirements": {
        "car_class": (RaceClassEnum) | (null);
        "driver_class": (RaceClassEnum) | (null);
        "car_item_id": (ItemId) | (null);
        "requires_stock_car": boolean;
        "requires_password": boolean;
        "join_fee": Integer;
    };
    "is_official": boolean;
};
export type RaceCar = {
    "car_item_id": ItemId;
    "car_item_name": string;
    "top_speed": Integer;
    "acceleration": Integer;
    "braking": Integer;
    "dirt": Integer;
    "handling": Integer;
    "safety": Integer;
    "tarmac": Integer;
    "class": RaceClassEnum;
};
export type RaceCarId = Integer;
export type RaceCarUpgrade = {
    "id": RaceCarUpgradeId;
    "class_required": RaceClassEnum;
    "name": string;
    "description": string;
    "category": RaceCarUpgradeCategory;
    "subcategory": RaceCarUpgradeSubCategory;
    "effects": {
        "top_speed": Integer;
        "acceleration": Integer;
        "braking": Integer;
        "handling": Integer;
        "safety": Integer;
        "dirt": Integer;
        "tarmac": Integer;
    };
    "cost": {
        "points": Integer;
        "cash": Integer;
    };
};
export type RaceCarUpgradeCategory = "Aerodynamics" | "Brakes" | "Engine" | "Exhaust and Induction" | "Fuel" | "Safety" | "Suspension" | "Transmission" | "Weight Reduction" | "Wheels and Tyres" | (string & {});
export type RaceCarUpgradeId = Integer;
export type RaceCarUpgradeSubCategory = "Engine Cooling" | "Front Diffuser" | "Rear Diffuser" | "Spoiler" | "Brake Accessory" | "Brake Control" | "Callipers" | "Discs" | "Brake Cooling" | "Fluid" | "Rear Control Arms" | "Springs" | "Upper Front Brace" | "Clutch" | "Differential" | "Flywheel" | "Gearbox" | "Shifting" | "Boot" | "Hood" | "Interior" | "Roof" | "Steering wheel" | "Strip out" | "Windows" | "Tyres" | "Wheels" | "Rear Bushes" | "Rear Brace" | "Lower Front Brace" | "Front Tie Rods" | "Front Bushes" | "Seat" | "Safety Accessory" | "Roll cage" | "Overalls" | "Helmet" | "Fire Extinguisher" | "Cut-off" | "Fuel" | "Manifold" | "Exhaust" | "Air Filter" | "Turbo" | "Pistons" | "Intercooler" | "Gasket" | "Fuel Pump" | "Engine Porting" | "Engine Cleaning" | "Computer" | "Camshaft" | "Pads" | (string & {});
export type RaceClassEnum = "A" | "B" | "C" | "D" | "E" | (string & {});
export type RaceId = Integer;
export type RacerDetails = {
    "driver_id": UserId;
    "position": (Integer) | (null);
    "car_id": RaceCarId;
    "car_item_id": ItemId;
    "car_item_name": string;
    "car_class": RaceClassEnum;
    "has_crashed": (boolean) | (null);
    "best_lap_time": (number) | (null);
    "race_time": (number) | (null);
    "time_ended": (Integer) | (null);
};
export type RaceRecord = {
    "driver_id": UserId;
    "driver_name": string;
    "car_item_id": ItemId;
    "lap_time": number;
    "car_item_name": string;
};
export type RaceStatusEnum = "open" | "in_progress" | "finished" | (string & {});
export type RaceTrack = {
    "id": RaceTrackId;
    "title": string;
    "description": string;
};
export type RaceTrackId = Integer;
export type RacingCarsResponse = {
    "cars": Array<RaceCar>;
};
export type RacingCarUpgradesResponse = {
    "carupgrades": Array<RaceCarUpgrade>;
};
export type RacingLookupResponse = {
    "selections": Array<RacingSelectionName>;
};
export type RacingRaceDetails = (Race) & ({
    "results": Array<RacerDetails>;
    "is_official": boolean;
});
export type RacingRaceDetailsResponse = {
    "race": RacingRaceDetails;
};
export type RacingRacesCategoryEnum = "official" | "custom" | "available" | (string & {});
export type RacingRacesResponse = {
    "races": Array<Race>;
    "_metadata": RequestMetadataWithLinks;
};
export type RacingRaceTypeEnum = "official" | "custom" | (string & {});
export type RacingSelectionName = ("cars" | "carupgrades" | "race" | "races" | "records" | "tracks" | "lookup" | "timestamp" | (string & {})) | (string);
export type RacingTrackRecordsResponse = {
    "records": Array<RaceRecord>;
};
export type RacingTracksResponse = {
    "tracks": Array<RaceTrack>;
};
export type RaidWarId = Integer;
export type RankedWarId = Integer;
export type Report = (ReportBase) & (ReportReport);
export type ReportAnonymousBounties = {
    "bounties": Array<{
        "text": string;
        "bounty": Integer;
        "user": ({
            "id": UserId;
            "name": string;
        }) | (null);
    }>;
};
export type ReportBase = {
    "type": ReportTypeEnum; /** The target ID if applicable. */
    "target_id": (UserId) | (null);
    "reporter_id": UserId; /** Reporter's faction ID if applicable. */
    "faction_id": (FactionId) | (null);
    "timestamp": Integer;
};
export type ReportCompanyFinancials = {
    "balance": Integer;
    "employees": Integer;
    "wages": {
        "highest": Integer;
        "lowest": Integer;
        "average": Integer;
    };
};
export type ReportFriendOrFoe = {
    "friends": Array<ReportFriendOrFoeUser>;
    "enemies": Array<ReportFriendOrFoeUser>;
};
export type ReportFriendOrFoeUser = {
    "id": UserId;
    "name": string;
};
export type ReportHistory = {
    "factions": Array<ReportHistoryFaction>;
    "companies": Array<ReportHistoryCompany>;
};
export type ReportHistoryCompany = {
    "id": CompanyId;
    "name": string;
    "joined": string;
    "left": (string) | (null);
};
export type ReportHistoryFaction = {
    "id": FactionId;
    "name": string;
    "joined": string;
    "left": (string) | (null);
};
export type ReportInvestment = {
    "amount": Integer;
    "until": Integer;
};
export type ReportMoney = {
    "money": Integer;
};
export type ReportMostWanted = {
    "top": Array<ReportWarrantDetails>;
    "notable": Array<ReportWarrantDetails>;
};
export type ReportReport = {
    "report": (ReportMoney) | (ReportStats) | (ReportMostWanted) | (ReportHistory) | (ReportFriendOrFoe) | (ReportCompanyFinancials) | (ReportTrueLevel) | (ReportStockAnalysis) | (ReportAnonymousBounties) | (ReportInvestment);
};
export type ReportsResponse = {
    "reports": Array<Report>;
    "_metadata": RequestMetadataWithLinks;
};
export type ReportStats = {
    "strength": (Integer) | (null);
    "speed": (Integer) | (null);
    "dexterity": (Integer) | (null);
    "defense": (Integer) | (null);
    "total": (Integer) | (null);
};
export type ReportStockAnalysis = {
    "items": Array<{
        "country": CountryEnum;
        "item": {
            "id": ItemId;
            "name": string;
            "stock": Integer;
            "price": Integer;
            "value": Integer;
            "due": (Integer) | (null);
        };
        "trip_duration": Integer;
        "hourly_profit": Integer;
        "restock_timestamp": (Integer) | (null);
    }>;
};
export type ReportTrueLevel = {
    "level": Integer;
};
export type ReportTypeEnum = "mostwanted" | "money" | "stats" | "references" | "friendorfoe" | "companyfinancials" | "truelevel" | "stockanalysis" | "anonymousbounties" | "investment" | (string & {});
export type ReportWarrantDetails = {
    "id": UserId;
    "name": string;
    "warrant": Integer;
};
export type RequestLinks = {
    "next": (string) | (null); /** Auto-generated link to get the prev set of records. */
    "prev": (string) | (null);
};
export type RequestMetadata = {
    "links": RequestLinks;
};
export type RequestMetadataWithLinks = {
    "links": RequestLinks;
};
export type RequestMetadataWithLinksAndNanostamp = {
    "links": RequestLinks; /** Nanosecond paging cursor. Send it back (without `to`) as the next request's `nanostamp` to continue from the exact position; also bypasses the limitation when 100 or more entries share the same second. */
    "nanostamp"?: string | null;
};
export type RequestMetadataWithLinksAndTotal = {
    "links": RequestLinks;
    "total"?: Integer | null;
};
export type Revive = {
    "id": ReviveId;
    "reviver": {
        "id": UserId;
        "name": string;
        "faction": ({
            "id": FactionId;
            "name": string;
        }) | (null); /** Entries before 16/06/2025 will have this field set as null. */
        "skill": (number) | (null);
    };
    "target": {
        "id": UserId;
        "name": string;
        "faction": ({
            "id": FactionId;
            "name": string;
        }) | (null);
        "hospital_reason": string;
        "early_discharge": boolean;
        "last_action": Integer;
        "online_status": string;
    };
    "success_chance": number;
    "result": string;
    "timestamp": Integer;
};
export type ReviveId = Integer;
export type ReviveSetting = "Everyone" | "Friends & faction" | "No one" | "Unknown" | (string & {});
export type RevivesFullResponse = {
    "revives": Array<ReviveSimplified>;
    "_metadata": RequestMetadataWithLinks;
};
export type ReviveSimplified = {
    "id": ReviveId;
    "reviver": {
        "id": UserId;
        "faction_id": (FactionId) | (null);
    };
    "target": {
        "id": UserId;
        "faction_id": (FactionId) | (null);
        "hospital_reason": string;
        "early_discharge": boolean;
        "last_action": Integer;
        "online_status": string;
    };
    "success_chance": number;
    "result": string;
    "timestamp": Integer;
};
export type RevivesResponse = {
    "revives": Array<Revive>;
    "_metadata": RequestMetadataWithLinks;
};
export type SelectionCategoryEnum = (ReportTypeEnum) | (UserListEnum) | (UserPlayerListsCategoryEnum) | (PersonalStatsCategoryEnum) | (RacingRaceTypeEnum);
export type ShopNameEnum = "Arms Dealer" | "General Store" | "Black Market" | "Big Al's Gun Shop" | "Sally's Sweet Shop" | "TC Clothing" | "Bits 'n' Bobs" | "Jewelry Store" | "Super Store" | "Docks" | "Post Office" | "Pharmacy" | "Nikeh Sports" | "Print Shop" | "Recycling Center" | "Cyber Force" | "Pawn Shop" | (string & {});
export type StockId = Integer;
export type TerritoryWarId = Integer;
export type TimestampResponse = {
    "timestamp": Integer;
};
export type TornBank = {
    "days": Integer;
    "rate": number;
};
export type TornBankResponse = {
    "bank": Array<TornBank>;
};
export type TornBountiesResponse = {
    "bounties": Array<Bounty>;
    "bounties_timestamp": Integer; /** The minimum amount of time needed before the cache timestamp can change. */
    "bounties_delay": Integer;
    "_metadata": RequestMetadataWithLinksAndTotal;
};
export type TornCalendarActivity = {
    "title": string;
    "description": string;
    "start": Integer;
    "end": Integer;
    "earliest_start": Integer;
    "latest_end": Integer; /** This value is false if the event uses personal calendar time. */
    "fixed_start_time": boolean;
};
export type TornCalendarResponse = {
    "calendar": {
        "competitions": Array<TornCalendarActivity>;
        "events": Array<TornCalendarActivity>;
    };
};
export type TornCard = {
    "name": string;
    "short_name": string;
    "class": string;
};
export type TornCardsResponse = {
    "cards": Array<TornCard>;
};
export type TornCityShop = {
    "id": CityShopId;
    "name": string;
    "items": Array<TornCityShopItem>;
};
export type TornCityShopItem = {
    "id": ItemId;
    "name": string;
    "price": Integer;
    "stock": {
        "current": Integer;
        "default": Integer;
    };
};
export type TornCityShopsResponse = {
    "cityshops": Array<TornCityShop>;
};
export type TornCityStatsResponse = {
    "stats": {
        "users": {
            "total": Integer;
            "male": Integer;
            "female": Integer;
            "enby": Integer;
            "married": Integer;
        };
        "items": {
            "found_in_city": Integer;
            "found_in_dump": Integer;
            "trashed": Integer;
            "total": Integer;
        };
        "trading": {
            "sold_on_market": Integer;
            "sold_in_bazaar": Integer;
            "sold_points": Integer;
            "bazaar_profit": Integer;
            "auctions": Integer;
            "trades": Integer;
            "items_sent": Integer;
        };
        "currency": {
            "money_on_hand": Integer;
            "money_on_hand_average": Integer;
            "money_in_bank": Integer;
            "points_total": Integer;
            "points_players": Integer;
            "points_factions": Integer;
            "points_market": Integer;
            "points_used": Integer;
            "points_bought": Integer;
            "points_average_cost": Integer;
        };
        "attacking": {
            "attacks_won": Integer;
            "attacks_lost": Integer;
            "attacks_stalemated": Integer;
            "attacks_stealthed": Integer;
            "escapes": Integer;
            "hits": Integer;
            "misses": Integer;
            "critical_hits": Integer;
            "rounds_fired": Integer;
            "money_mugged": Integer;
            "respect_gained": Integer;
            "wars_ranked": Integer;
            "wars_territory": Integer;
            "wars_raid": Integer;
        };
        "jobs": {
            "army": Integer;
            "grocer": Integer;
            "casino": Integer;
            "education": Integer;
            "medical": Integer;
            "law": Integer;
            "company": Integer;
            "unemployed": Integer;
        };
        "jail": {
            "jailings": Integer;
            "busts": Integer;
            "busts_failed": Integer;
            "bails": Integer;
            "bails_spent": Integer;
        };
        "hospital": {
            "trips": Integer;
            "medical_items_used": Integer;
            "revives": Integer;
        };
        "drugs": {
            "total_used": Integer;
            "overdoses": Integer;
            "cannabis": Integer;
            "ecstasy": Integer;
            "ketamine": Integer;
            "lsd": Integer;
            "opium": Integer;
            "shrooms": Integer;
            "speed": Integer;
            "pcp": Integer;
            "xanax": Integer;
            "vicodin": Integer;
        };
        "traveling": {
            "items_bought_abroad": Integer;
            "total_trips": Integer;
            "argentina": Integer;
            "mexico": Integer;
            "united_arab_emirates": Integer;
            "hawaii": Integer;
            "japan": Integer;
            "united_kingdom": Integer;
            "south_africa": Integer;
            "switzerland": Integer;
            "china": Integer;
            "cayman_islands": Integer;
            "canada": Integer;
        };
        "bounties": {
            "placed": Integer;
            "money_spent": Integer;
        };
        "crimes": {
            "total": Integer;
            "today": Integer;
            "jail_sentences": Integer;
        };
        "communication": {
            "messages": Integer;
            "total_messages": Integer; /** Replaced with 'mails_friends' field. Will be removed on 1st of January 2027. */
            "friends"?: Integer | null;
            "mails_friends"?: Integer | null; /** Replaced with 'mails_coworkers' field. Will be removed on 1st of January 2027. */
            "coworkers"?: Integer | null;
            "mails_coworkers"?: Integer | null; /** Replaced with 'mails_spouses' field. Will be removed on 1st of January 2027. */
            "spouses"?: Integer | null;
            "mails_spouses"?: Integer | null;
            "mails_faction": Integer;
            "mails_total": Integer;
            "chats": Integer;
            "articles": Integer;
            "article_views": Integer;
            "article_reads": Integer;
            "classified_ads_placed": Integer;
            "personals_placed": Integer;
            "events": Integer;
            "total_events": Integer;
            "forum_posts": Integer;
            "forum_threads": Integer;
            "forum_likes": Integer;
            "forum_dislikes": Integer;
        };
        "other": {
            "logins": Integer;
            "years_played": Integer;
            "merits_bought": Integer;
            "energy_refills": Integer;
            "company_trains": Integer;
            "stat_enhancers_used": Integer;
            "gym_trains": Integer;
            "users_daily": Integer;
        };
    };
};
export type TornCompaniesResponse = {
    "companies": Array<TornCompany>;
};
export type TornCompany = {
    "id": CompanyTypeId;
    "name": string;
    "cost": Integer;
    "employees": Integer;
    "positions": Array<TornCompanyPosition>;
    "specials": Array<TornCompanySpecial>;
    "stock": Array<TornCompanyStock>;
};
export type TornCompanyPosition = {
    "id": CompanyPositionId;
    "name": string;
    "description": string;
    "ability": string;
    "working_stats": {
        "required": {
            "intelligence": Integer;
            "manual_labor": Integer;
            "endurance": Integer;
        };
        "daily_gains": {
            "intelligence": Integer;
            "manual_labor": Integer;
            "endurance": Integer;
        };
    };
};
export type TornCompanySpecial = {
    "id": CompanySpecialId;
    "name": string;
    "effect": string;
    "cost": Integer;
    "rating": Integer;
};
export type TornCompanyStock = {
    "id": CompanyStockId;
    "name": string;
    "cost": Integer;
    "rrp": Integer;
};
export type TornCrime = {
    "id": TornCrimeId;
    "name": string;
    "category_id": Integer;
    "category_name"?: string | null;
    "enhancer_id": Integer;
    "enhancer_name": string;
    "unique_outcomes_count": Integer;
    "unique_outcomes_ids": Array<Integer>;
    "notes": Array<string>;
};
export type TornCrimeId = Integer;
export type TornCrimesResponse = {
    "crimes": Array<TornCrime>;
};
export type TornEducation = {
    "id": Integer;
    "name": string;
    "courses": Array<TornEducationCourses>;
};
export type TornEducationCourses = {
    "id": EducationId;
    "code": string;
    "name": string;
    "description": string;
    "duration": Integer;
    "rewards": TornEducationRewards;
    "prerequisites": TornEducationPrerequisites;
};
export type TornEducationPrerequisites = {
    "cost": Integer;
    "courses": Array<Integer>;
};
export type TornEducationResponse = {
    "education": Array<TornEducation>;
};
export type TornEducationRewards = {
    "working_stats": {
        "manual_labor": (Integer) | (null);
        "intelligence": (Integer) | (null);
        "endurance": (Integer) | (null);
    };
    "effect": (string) | (null);
    "honor": (Integer) | (null);
};
export type TornEliminationTeam = {
    "id": EliminationTeamId;
    "name": string;
    "participants": Integer;
    "participants_left": Integer;
    "position": Integer;
    "score": Integer;
    "lives": Integer;
    "wins": Integer;
    "losses": Integer;
    "eliminated": boolean;
    "attacking_summary": Array<TornEliminationTeamAttacksSummary>;
    "eliminated_timestamp": (Integer) | (null);
    "captains": {
        "captain": (TornEliminationTeamCaptain) | (null);
        "vice_captains": Array<TornEliminationTeamCaptain>;
    };
};
export type TornEliminationTeamAttacksSummary = {
    "team_id": EliminationTeamId;
    "attacks": Integer;
};
export type TornEliminationTeamCaptain = (BasicUser) & ({
    "active": boolean;
});
export type TornEliminationTeamPlayer = {
    "id": UserId;
    "name": string;
    "level": Integer;
    "last_action": UserLastAction;
    "status": UserStatus;
    "attacks": Integer;
    "score": Integer;
};
export type TornEliminationTeamPlayersResponse = {
    "eliminationteam": Array<TornEliminationTeamPlayer>;
    "_metadata": RequestMetadataWithLinks;
};
export type TornEliminationTeamsResponse = {
    "elimination": Array<TornEliminationTeam>;
};
export type TornFactionHof = {
    "id": FactionId;
    "name": string;
    "members": Integer;
    "position": Integer; /** The full rank title & division of the faction. */
    "rank": string;
    "values": FactionHofValues;
};
export type TornFactionHofCategory = "respect" | "chains" | "rank" | (string & {});
export type TornFactionHofResponse = {
    "factionhof": Array<TornFactionHof>;
    "_metadata": RequestMetadataWithLinks;
};
export type TornFactionTree = {
    "name": string;
    "branches": Array<TornFactionTreeBranch>;
};
export type TornFactionTreeBranch = {
    "id": FactionBranchId;
    "name": string;
    "upgrades": Array<{
        "name": string;
        "level": Integer;
        "ability": string;
        "cost": Integer;
        "challenge": ({
            "description": string;
            "amount_required": Integer;
            "stat": FactionStatEnum;
        }) | (null);
    }>;
};
export type TornFactionTreeResponse = {
    "factionTree": Array<TornFactionTree>;
};
export type TornGym = {
    "id": GymId;
    "name": string;
    "class": GymClassEnum;
    "energy_cost": Integer;
    "cost": Integer;
    "modifiers": TornGymModifiers;
    "note": (string) | (null);
};
export type TornGymModifiers = {
    "strength": number;
    "speed": number;
    "defense": number;
    "dexterity": number;
};
export type TornGymsResponse = {
    "gyms": Array<TornGym>;
};
export type TornHalloween = {
    "basket_upgrades": Array<TornHalloweenUpgrade>;
};
export type TornHalloweenResponse = {
    "halloween": TornHalloween;
};
export type TornHalloweenUpgrade = {
    "id": HalloweenBasketUpgradeId;
    "name": string;
    "description": string;
    "flavor": string;
    "cost": Integer;
    "requirement": Integer;
};
export type TornHeadline = {
    "id": (Integer) | (null);
    "headline": string;
    "link": (string) | (null);
    "type": string;
    "importance": "normal" | "urgent" | (string & {});
    "start_at": Integer;
    "end_at": Integer;
    "has_countdown": boolean;
};
export type TornHeadlinesResponse = {
    "headlines": Array<TornHeadline>;
};
export type TornHof = (TornHofBasic) | (TornHofWithOffenses);
export type TornHofBasic = {
    "id": UserId;
    "username": string;
    "faction_id": FactionId;
    "level": Integer;
    "last_action": Integer;
    "rank_name": UserRankEnum;
    "rank_number": Integer;
    "position": Integer;
    "signed_up": Integer;
    "age_in_days": Integer; /** Value representing the chosen category. Traveltime is shown in seconds. If the chosen category is 'rank', the value is of type string. If the chosen category is 'racingskill', the value is of type float. Otherwise it is an integer. */
    "value": (Integer) | (string) | (number);
    "rank": string;
};
export type TornHofCategory = "level" | "busts" | "rank" | "traveltime" | "workstats" | "networth" | "revives" | "defends" | "offences" | "attacks" | "awards" | "racingwins" | "racingpoints" | "racingskill" | (string & {});
export type TornHofResponse = {
    "hof": Array<TornHof>;
    "_metadata": RequestMetadataWithLinks;
};
export type TornHofWithOffenses = (TornHofBasic) & ({
    "criminal_offenses": Integer;
});
/** Properties 'circulation', 'equipped' & 'rarity' are only populated for honors which do not have type.id value 1. */
export type TornHonor = {
    "id": HonorId;
    "name": string;
    "description": string;
    "type": {
        "id": Integer;
        "title": HonorTypeEnum;
    };
    "circulation"?: Integer | null;
    "equipped"?: Integer | null;
    "rarity"?: HonorRarityEnum | null; /** Populated only when the type.id is 5. */
    "crimes_version"?: AwardCrimesVersionEnum | null;
};
export type TornHonorsResponse = {
    "honors": Array<TornHonor>;
};
export type TornInventoryItemType = "Collectible" | "Clothing" | "Other" | "Tool" | "Melee" | "Defensive" | "Material" | "Car" | "Primary" | "Secondary" | "Book" | "Special" | "Supply Pack" | "Temporary" | "Enhancer" | "Artifact" | "Flower" | "Booster" | "Medical" | "Candy" | "Jewelry" | "Alcohol" | "Plushie" | "Drug" | "Energy Drink" | (string & {});
export type TornItem = {
    "id": ItemId;
    "name": string;
    "description": string;
    "effect": (string) | (null);
    "requirement": (string) | (null);
    "image": string;
    "type": TornItemTypeEnum;
    "sub_type": (TornItemWeaponTypeEnum) | (null);
    "is_masked": boolean;
    "is_tradable": boolean;
    "is_found_in_city": boolean;
    "value": {
        "vendor"?: ({
            "country": string;
            "name": string;
        }) | (null) | null;
        "shops": Array<TornItemShop>; /** This field is replaced with shops array and will be removed on 1st of January 2027. */
        "buy_price"?: (Integer) | (null) | null; /** This field is replaced with shops array and will be removed on 1st of January 2027. */
        "sell_price"?: (Integer) | (null) | null;
        "market_price": Integer;
    };
    "circulation": Integer; /** If the item 'type' is 'Armor' then TornItemArmorDetails is returned. If the item 'type' is 'Weapon' then TornItemWeaponDetails is returned. Otherwise, null is returned. */
    "details": (TornItemWeaponDetails) | (TornItemArmorDetails) | (null);
};
export type TornItemAmmo = {
    "id": AmmoId;
    "name": string;
    "price": Integer; /** Types of ammo */
    "types": Array<TornItemAmmoTypeEnum>;
};
export type TornItemAmmoResponse = {
    "itemammo": Array<TornItemAmmo>;
};
export type TornItemAmmoTypeEnum = "Standard" | "Hollow Point" | "Piercing" | "Tracer" | "Incendiary" | (string & {});
export type TornItemArmorCoverage = {
    "name": TornItemArmorCoveragePartEnum;
    "value": number;
};
export type TornItemArmorCoveragePartEnum = "Full Body" | "Heart" | "Stomach" | "Chest" | "Arm" | "Groin" | "Leg" | "Throat" | "Hand" | "Foot" | "Head" | (string & {});
export type TornItemArmorDetails = {
    "coverage": Array<TornItemArmorCoverage>;
    "base_stats": TornItemBaseStats;
};
export type TornItemBaseStats = {
    "damage": Integer;
    "accuracy": Integer;
    "armor": Integer;
};
export type TornItemBonus = {
    "id": ItemBonusId;
    "name": string;
    "description": string;
    "type": TornItemBonusTypeEnum;
    "items": Array<ItemId>;
};
export type TornItemBonusesResponse = {
    "itembonuses": Array<TornItemBonus>;
};
export type TornItemBonusTypeEnum = "Weapon" | "Armor" | (string & {});
export type TornItemCategory = "All" | "Alcohol" | "Armor" | "Artifact" | "Book" | "Booster" | "Candy" | "Car" | "Clothing" | "Collectible" | "Defensive" | "Drug" | "Energy Drink" | "Enhancer" | "Flower" | "Jewelry" | "Material" | "Medical" | "Melee" | "Other" | "Plushie" | "Primary" | "Secondary" | "Special" | "Supply Pack" | "Temporary" | "Tool" | "Unused" | "Weapon" | (string & {});
export type TornItemDetails = (ItemMarketListingItemDetails) & ({
    "id": ItemId;
    "name": string;
    "type": TornItemTypeEnum;
    "sub_type": (TornItemWeaponTypeEnum) | (null);
});
/** This object is deprecated, and starting on 1st January 2027 it will be replaced with an array of TornItemDetails. */
export type TornItemDetailsDeprecated = (ItemMarketListingItemDetails) & ({
    "id": ItemId;
    "name": string;
    "type": TornItemTypeEnum;
    "sub_type": (TornItemWeaponTypeEnum) | (null);
});
export type TornItemDetailsResponse = {
    "itemdetails": (Array<TornItemDetails>) | (TornItemDetailsDeprecated);
};
export type TornItemMods = {
    "id": ItemModId;
    "name": string;
    "image": string;
    "description": string; /** Whether the upgrade fits on dual weapons. */
    "dual_fit": boolean; /** The weapon types this upgrade can be attached to. */
    "weapons": Array<TornItemWeaponTypeEnum>;
};
export type TornItemModsResponse = {
    "itemmods": Array<TornItemMods>;
};
export type TornItemShop = {
    "country": CountryEnum;
    "shop": ShopNameEnum;
    "buy_price": (Integer) | (null);
    "sell_price": (Integer) | (null);
};
export type TornItemsResponse = {
    "items": Array<TornItem>;
};
export type TornItemStat = {
    "id": ItemStatId;
    "title": string;
    "value": Integer;
};
export type TornItemStats = {
    "id": ItemId;
    "uid": ItemUid;
    "name": string;
    "type": TornItemTypeEnum;
    "sub_type": (TornItemWeaponTypeEnum) | (null);
    "stats": Array<TornItemStat>;
};
export type TornItemStatsResponse = {
    "itemdetails": Array<TornItemStats>; /** Wire name Torn sends for `itemdetails` (spec-overrides.json wire_name). */
    "itemstats": Array<TornItemStats>;
};
export type TornItemStatTitleEnum = "Damage" | "Rounds fired" | "Hits" | "Misses" | "Damage taken" | "Reloads" | "Highest damage" | "Hits received" | "Most damage taken" | "Damage mitigated" | "Most damage mitigated" | "Finishing hits" | "Critical hits" | "First owner" | "First faction owner" | "Time created" | "Respect earned" | (string & {});
export type TornItemTypeEnum = "Alcohol" | "Armor" | "Artifact" | "Book" | "Booster" | "Candy" | "Car" | "Clothing" | "Collectible" | "Drug" | "Energy Drink" | "Enhancer" | "Flower" | "Jewelry" | "Material" | "Medical" | "Other" | "Plushie" | "Special" | "Supply Pack" | "Tool" | "Unused" | "Weapon" | (string & {});
export type TornItemWeaponCategoryEnum = "Melee" | "Secondary" | "Primary" | "Temporary" | (string & {});
export type TornItemWeaponDetails = {
    "stealth_level": number;
    "base_stats": TornItemBaseStats;
    "category": TornItemWeaponCategoryEnum;
    "ammo": ({
        "id": AmmoId;
        "name": string;
        "magazine_rounds": Integer;
        "rate_of_fire": {
            "minimum": Integer;
            "maximum": Integer;
        };
    }) | (null);
    "mods": Array<ItemModId>;
};
export type TornItemWeaponTypeEnum = "Heavy artillery" | "Machine gun" | "Pistol" | "Rifle" | "Shotgun" | "SMG" | "Temporary" | "Clubbing" | "Piercing" | "Slashing" | "Mechanical" | (string & {});
export type TornLog = {
    "id": LogId;
    "title": string;
};
export type TornLogCategoriesResponse = {
    "logcategories": Array<TornLogCategory>;
};
export type TornLogCategory = {
    "id": LogCategoryId;
    "title": string;
};
export type TornLogTypesResponse = {
    "logtypes": Array<TornLog>;
};
export type TornLookupResponse = {
    "selections": Array<TornSelectionName>;
};
export type TornMedal = {
    "id": MedalId;
    "name": string;
    "description": string;
    "type": {
        "id": string;
        "title": MedalTypeEnum;
    };
    "circulation": Integer;
    "rarity": HonorRarityEnum; /** Populated only when the type.id is 'CRM'. */
    "crimes_version"?: AwardCrimesVersionEnum | null;
};
export type TornMedalsResponse = {
    "medals": Array<TornMedal>;
};
export type TornMerit = {
    "id": MeritId;
    "name": string;
    "description": string;
};
export type TornMeritsResponse = {
    "merits": Array<TornMerit>;
};
export type TornMuseumResponse = {
    "museum": Array<TornMuseumSet>;
};
export type TornMuseumSet = {
    "name": string;
    "points": Integer;
    "items": Array<ItemId>;
};
export type TornOrganizedCrime = {
    "name": OrganizedCrimeName;
    "description": string;
    "difficulty": Integer;
    "spawn": TornOrganizedCrimeSpawn;
    "scope": TornOrganizedCrimeScope;
    "prerequisite": (OrganizedCrimeName) | (null);
    "slots": Array<TornOrganizedCrimeSlot>;
};
export type TornOrganizedCrimePositionId = "P1" | "P2" | "P3" | "P4" | "P5" | "P6" | (string & {});
/** This field is now available in 'position_info' object as 'id' field. This field will be removed on 1st of June 2026. */
export type TornOrganizedCrimePositionIdDeprecated = "P1" | "P2" | "P3" | "P4" | "P5" | "P6" | (string & {});
export type TornOrganizedCrimeRequiredItem = {
    "id": ItemId;
    "name": string;
    "is_used": boolean;
};
export type TornOrganizedCrimeResponse = {
    "organizedcrimes": Array<TornOrganizedCrime>;
};
export type TornOrganizedCrimeScope = {
    "cost": Integer;
    "return": Integer;
};
export type TornOrganizedCrimeSlot = {
    "position_info": FactionSlotPositionInfo;
    "name": string;
    "required_item": (TornOrganizedCrimeRequiredItem) | (null);
};
export type TornOrganizedCrimeSpawn = {
    "level": Integer;
    "name": string;
};
export type TornPokerTable = {
    "id": PokerTableId;
    "name": string;
    "blinds": {
        "big": Integer;
        "small": Integer;
    };
    "players": {
        "current": Integer;
        "maximum": Integer;
    };
    "speed": Integer;
};
export type TornPokerTablesResponse = {
    "pokertables": Array<TornPokerTable>;
};
export type TornProperties = {
    "properties"?: Array<{
        "id": PropertyTypeId;
        "name": string;
        "cost": Integer;
        "happy": Integer;
        "upkeep": Integer;
        "modifications": Array<PropertyModificationEnum>;
        "staff": Array<PropertyStaffEnum>;
    }> | null;
};
export type TornRacket = {
    "name": string;
    "level": Integer;
    "description": string;
    "reward": TornRacketReward;
    "created_at": Integer;
    "changed_at": Integer;
};
export type TornRacketReward = {
    "type": TornRacketType;
    "quantity": Integer;
    "id": (ItemId) | (null);
};
export type TornRacketType = "Item" | "Points" | "Money" | (string & {});
export type TornRankedWarTemplateEntry = {
    "name": string; /** 'description' is null when the mode or rule has no description. */
    "description": (string) | (null);
};
export type TornRankedWarTemplates = {
    "modes": Array<TornRankedWarTemplateEntry>;
    "rules": Array<TornRankedWarTemplateEntry>;
};
export type TornRankedWarTemplatesResponse = {
    "rankedwartemplates": TornRankedWarTemplates;
};
export type TornRockPaperScissorsResponse = {
    "rockpaperscissors": Array<{
        "type": "rock" | "paper" | "scissors" | (string & {});
        "count": Integer;
    }>;
};
export type TornSearchForCash = {
    "id": TornSubCrimeId;
    "title": string;
    "percentage": Integer;
};
export type TornSearchForCashResponse = {
    "searchforcash": Array<TornSearchForCash>;
};
export type TornSelectionName = ("attacklog" | "bank" | "bounties" | "calendar" | "cards" | "cityshops" | "companies" | "crimes" | "education" | "elimination" | "eliminationteam" | "factionhof" | "factiontree" | "gyms" | "halloween" | "headlines" | "hof" | "honors" | "itemammo" | "itembonuses" | "itemdetails" | "itemmods" | "items" | "itemstats" | "logcategories" | "logtypes" | "medals" | "merits" | "museum" | "organizedcrimes" | "pokertables" | "properties" | "rankedwartemplates" | "rockpaperscissors" | "searchforcash" | "shoplifting" | "stats" | "stocks" | "subcrimes" | "territory" | "lookup" | "timestamp" | "competition" | "organisedcrimes" | (string & {})) | (string);
export type TornShoplifting = {
    "id": TornSubCrimeId;
    "status": Array<TornShopliftingSecurityStatus>;
};
export type TornShopliftingResponse = {
    "shoplifting": Array<TornShoplifting>;
};
export type TornShopliftingSecurityStatus = {
    "title": TornShopliftingStatusTitleEnum;
    "disabled": boolean;
};
export type TornShopliftingStatusTitleEnum = "One camera" | "Two cameras" | "Three cameras" | "Four cameras" | "Checkpoint" | "One guard" | "Two guards" | (string & {});
export type TornStock = {
    "id": StockId;
    "name": string;
    "acronym": string;
    "images": {
        "logo": string;
        "full": string;
    };
    "market": {
        "price": number;
        "cap": Integer;
        "shares": Integer;
        "investors": Integer;
    };
    "bonus": {
        "passive": boolean;
        "frequency": Integer;
        "requirement": Integer;
        "description": string;
    };
};
export type TornStockChartCategoryEnum = "hour" | "day" | "week" | "month" | "year" | "full" | (string & {});
export type TornStockDetailed = (TornStock) & ({
    "chart": {
        "performance": {
            "last_hour": TornStockPerformance;
            "last_day": TornStockPerformance;
            "last_week": TornStockPerformance;
            "last_month": TornStockPerformance;
            "last_year": TornStockPerformance;
            "all_time": TornStockPerformance;
        };
        "history": Array<TornStockHistory>;
    };
});
export type TornStockDetailedResponse = {
    "stocks": TornStockDetailed;
};
export type TornStockHistory = {
    "price": number;
    "change": number;
    "timestamp": Integer;
};
export type TornStockPerformance = {
    "change": number;
    "change_percentage": number;
    "start": number;
    "end": number;
    "high": number;
    "low": number;
};
export type TornStocksResponse = {
    "stocks": Array<TornStock>;
};
export type TornSubcrime = {
    "id": TornSubCrimeId;
    "name": string;
    "nerve_cost": Integer;
};
export type TornSubCrimeId = Integer;
export type TornSubcrimesResponse = {
    "subcrimes": Array<TornSubcrime>;
};
export type TornTerritoriesNoLinksResponse = {
    "territory": Array<TornTerritory>;
};
export type TornTerritoriesResponse = {
    "territory": Array<TornTerritory>;
    "_metadata": RequestMetadataWithLinks;
};
export type TornTerritory = {
    "id": FactionTerritoryEnum;
    "sector": Integer;
    "size": Integer;
    "density": Integer;
    "slots": Integer;
    "respect": Integer;
    "coordinates": TornTerritoryCoordinates;
    "neighbors": Array<FactionTerritoryEnum>;
};
export type TornTerritoryCoordinates = {
    "x": number;
    "y": number;
};
export type TradeCategoryEnum = "finished" | "ongoing" | (string & {});
export type TradeId = Integer;
export type TradeItem = (TradeItemMoney) | (TradeItemItem) | (TradeItemFaction) | (TradeItemCompany) | (TradeItemProperty) | (TradeItemNap);
export type TradeItemCompany = {
    "user_id": UserId;
    "type": "Company" | (string & {});
    "details": {
        "id": CompanyId;
        "name": string;
        "value": Integer;
    };
};
export type TradeItemFaction = {
    "user_id": UserId;
    "type": "Faction" | (string & {});
    "details": {
        "id": FactionId;
        "name": string;
        "respect": Integer;
    };
};
export type TradeItemItem = {
    "user_id": UserId;
    "type": "Item" | (string & {});
    "details": {
        "id": ItemId;
        "uid": (ItemUid) | (null);
        "amount": Integer;
    };
};
export type TradeItemMoney = {
    "user_id": UserId;
    "type": "Money" | (string & {});
    "details": {
        "amount": Integer;
    };
};
export type TradeItemNap = {
    "user_id": UserId;
    "type": "NAP" | (string & {});
    "details": {
        "days": Integer;
        "factions": Array<UserFactionBasic>;
    };
};
export type TradeItemProperty = {
    "user_id": UserId;
    "type": "Property" | (string & {});
    "details": {
        "id": PropertyId;
        "happiness": Integer;
    };
};
export type UserAmmo = {
    "id": AmmoId;
    "name": string;
    "types": Array<UserAmmoType>;
};
export type UserAmmoResponse = {
    "ammo"?: Array<UserAmmo> | null;
};
export type UserAmmoType = {
    "name": TornItemAmmoTypeEnum;
    "quantity": Integer;
    "equipped": boolean;
};
export type UserArmouryItemDetails = {
    "stats": (ItemMarketListingItemStats) | (null);
    "bonuses": Array<ItemMarketListingItemBonus>;
    "rarity": ("yellow" | "orange" | "red" | (string & {})) | (null);
};
export type UserAuctionHouseCategory = "all" | "ongoing" | "complete" | (string & {});
export type UserAuctionHouseListing = {
    "id": AuctionListingId;
    "buyer": BasicUser;
    "timestamp": Integer;
    "price": Integer;
    "bids": Integer;
    "item": (AuctionHouseStackableItem) | (TornItemDetails);
};
export type UserAuctionHouseResponse = {
    "auctionhouse": Array<UserAuctionHouseListing>;
    "_metadata": RequestMetadataWithLinks;
};
export type UserBar = {
    "current": Integer;
    "maximum": Integer;
    "increment": Integer;
    "interval": Integer;
    "tick_time": Integer;
    "full_time": Integer;
};
export type UserBars = {
    "energy": UserBar;
    "nerve": UserBar;
    "happy": UserBar;
    "life": UserBar;
    "chain": (FactionOngoingChain) | (null);
};
export type UserBarsResponse = {
    "bars": UserBars;
};
export type UserBasic = {
    "id": UserId;
    "name": string;
    "level": Integer;
    "gender": UserGenderEnum;
    "status": UserStatus;
};
export type UserBasicResponse = {
    "profile": UserBasic;
};
export type UserBattleStatDetail = {
    "value": Integer;
    "modifier": Integer;
    "modifiers": Array<UserBattleStatModifierDetail>;
};
export type UserBattleStatModifierDetail = {
    "effect": string;
    "value": Integer;
    "type": string;
};
export type UserBattleStatsResponse = {
    "battlestats": {
        "strength": UserBattleStatDetail;
        "defense": UserBattleStatDetail;
        "speed": UserBattleStatDetail;
        "dexterity": UserBattleStatDetail;
        "total": Integer;
    };
};
export type UserBazaar = {
    "exists": boolean;
    "is_open": boolean;
    "items": Array<UserBazaarItem>;
};
export type UserBazaarItem = {
    "id": ItemId;
    "uids": Array<UserBazaarItemUid>;
    "name": string;
    "type": TornInventoryItemType;
    "quantity": Integer;
    "price": (Integer) | (null);
    "market_price": Integer;
    "item_details": (UserArmouryItemDetails) | (null);
};
export type UserBazaarItemUid = {
    "uid": ItemUid;
    "price": Integer;
};
export type UserBazaarResponse = {
    "bazaar": UserBazaar;
    "_metadata": RequestMetadataWithLinks;
};
export type UserBloodType = {
    "type": "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-" | (string & {});
    "bag": UserBloodTypeBag;
    "compatible_bags": Array<UserBloodTypeBag>;
};
export type UserBloodTypeBag = {
    "id": ItemId;
    "name": string;
};
export type UserBloodTypeResponse = {
    "bloodtype": (UserBloodType) | (null);
};
export type UserBountiesResponse = {
    "bounties": Array<Bounty>;
    "bounties_timestamp": Integer; /** The minimum amount of time needed before the cache timestamp can change. */
    "bounties_delay"?: Integer | null;
};
export type UserCalendar = {
    "start_time": string;
};
export type UserCalendarResponse = {
    "calendar": UserCalendar;
};
export type UserCasinoResponse = {
    "casino": {
        "tokens": Integer;
        "streak": Integer;
    };
};
export type UserClothing = {
    "id": ItemId;
    "name": string;
    "uid": ItemUid;
    "type": TornItemTypeEnum;
};
export type UserCompany = {
    "type": "company" | (string & {});
    "id": CompanyId;
    "type_id": CompanyTypeId;
    "name": string;
    "rating": Integer;
    "position": string;
    "days_in_company": Integer;
};
export type UserCompanyPoints = {
    "company": {
        "id": CompanyTypeId;
        "name": string;
    };
    "points": Integer;
};
export type UserCompetitionEasterEggs = {
    "name": "Easter Egg Hunt" | (string & {});
    "score": Integer;
    "total": Integer;
};
export type UserCompetitionElimination = {
    "name": "Elimination" | (string & {});
    "score": Integer;
    "team": string;
    "team_id": (EliminationTeamId) | (null);
    "attacks": Integer;
};
export type UserCompetitionHalloween = {
    "name": "Halloween" | (string & {});
    "treats_collected": Integer;
    "basket": {
        "id": ItemId;
        "name": string;
    };
};
export type UserCompetitionResponse = {
    "competition": (UserCompetitionHalloween) | (UserCompetitionEasterEggs) | (UserCompetitionRps) | (UserCompetitionElimination);
};
export type UserCompetitionRps = {
    "name": "Rock, Paper, Scissors" | (string & {});
    "status": UserRpsStatus;
    "hp": {
        "current": Integer;
        "maximum": Integer;
    };
};
export type UserCooldownsResponse = {
    "cooldowns": {
        "drug": Integer;
        "medical": Integer;
        "booster": Integer;
    };
};
export type UserCrime = {
    "nerve_spent": Integer;
    "skill": Integer;
    "progression_bonus": Integer;
    "rewards": UserCrimeRewards;
    "attempts": UserCrimeAttempts;
    "uniques": Array<UserCrimeUniques>; /** Miscellaneous stats for specific crime. Results differ based on the cat id. */
    "miscellaneous": (UserCrimeDetailsBootlegging) | (UserCrimeDetailsGraffiti) | (UserCrimeDetailsShoplifting) | (UserCrimeDetailsCardSkimming) | (UserCrimeDetailsHustling) | (UserCrimeDetailsCracking) | (UserCrimeDetailsScamming) | (null);
};
export type UserCrimeAttempts = {
    "total": Integer;
    "success": Integer;
    "fail": Integer;
    "critical_fail": Integer;
    "subcrimes": Array<UserSubcrime>;
};
export type UserCrimeDetailsBootlegging = {
    "online_store": {
        "earnings": Integer;
        "visits": Integer;
        "customers": Integer;
        "sales": Integer;
    }; /** DVD sales statistics. */
    "dvd_sales": {
        "action": Integer;
        "comedy": Integer;
        "drama": Integer;
        "fantasy": Integer;
        "horror": Integer;
        "romance": Integer;
        "thriller": Integer;
        "sci_fi": Integer;
        "total": Integer;
        "earnings": Integer;
    };
    "dvds_copied": Integer;
};
export type UserCrimeDetailsCardSkimming = {
    "card_details": {
        "recoverable": Integer;
        "recovered": Integer;
        "sold": Integer;
        "lost": Integer;
        "areas": Array<{
            "id": Integer;
            "amount": Integer;
        }>;
    };
    "skimmers": {
        "active": Integer;
        "most_lucrative": Integer;
        "oldest_recovered": Integer;
        "lost": Integer;
    };
};
export type UserCrimeDetailsCracking = {
    "brute_force_cycles": Integer;
    "encryption_layers_broken": Integer;
    "highest_mips": Integer;
    "chars_guessed": Integer;
    "chars_guessed_total": Integer;
};
export type UserCrimeDetailsGraffiti = {
    "cans_used": Integer;
    "most_graffiti_in_one_area": Integer;
    "most_graffiti_simultaneously": Integer;
    "graffiti_removed": Integer;
    "cost_to_city": Integer;
};
export type UserCrimeDetailsHustling = {
    "total_audience_gathered": Integer;
    "biggest_money_won": Integer;
    "shill_money_collected": Integer;
    "pickpocket_money_collected": Integer;
};
export type UserCrimeDetailsScamming = {
    "most_responses": Integer;
    "zones": {
        "red": Integer;
        "neutral": Integer;
        "concern": Integer;
        "sensitivity": Integer;
        "temptation": Integer;
        "hesitation": Integer;
        "low_reward": Integer;
        "medium_reward": Integer;
        "high_reward": Integer;
    };
    "concerns": {
        "attempts": Integer;
        "resolved": Integer;
    };
    "payouts": {
        "low": Integer;
        "medium": Integer;
        "high": Integer;
    };
    "emails": {
        "scraper": Integer;
        "phisher": Integer;
    };
};
export type UserCrimeDetailsShoplifting = {
    "average_notoriety": Integer;
};
export type UserCrimeRewardAmmo = {
    "standard": Integer;
    "special": Integer;
};
export type UserCrimeRewardItem = {
    "id": Integer;
    "amount": Integer;
};
export type UserCrimeRewards = {
    "money": Integer;
    "ammo": UserCrimeRewardAmmo;
    "items": Array<UserCrimeRewardItem>;
};
export type UserCrimesResponse = {
    "crimes": UserCrime;
};
export type UserCrimeUniques = {
    "id": Integer;
    "rewards": UserCrimeUniquesReward;
};
export type UserCrimeUniquesReward = {
    "items": Array<UserCrimeRewardItem>;
    "money": (UserCrimeUniquesRewardMoney) | (null);
    "ammo": (UserCrimeUniquesRewardAmmo) | (null);
};
export type UserCrimeUniquesRewardAmmo = {
    "amount": Integer;
    "type": UserCrimeUniquesRewardAmmoEnum;
};
export type UserCrimeUniquesRewardAmmoEnum = "standard" | "special" | (string & {});
export type UserCrimeUniquesRewardMoney = {
    "min": Integer;
    "max": Integer;
};
export type UserCriminalRecordResponse = {
    "criminalrecord": (UserCriminalRecordV2) | (UserCriminalRecordV1);
};
export type UserCriminalRecordV1 = {
    "version": "v1" | (string & {});
    "sell_illegal_goods": Integer;
    "theft": Integer;
    "auto_theft": Integer;
    "drug_deals": Integer;
    "computer": Integer;
    "fraud": Integer;
    "murder": Integer;
    "other": Integer;
    "total": Integer;
};
export type UserCriminalRecordV2 = {
    "version": "v2" | (string & {});
    "vandalism": Integer;
    "theft": Integer;
    "counterfeiting": Integer;
    "fraud": Integer;
    "illicit_services": Integer;
    "cybercrime": Integer;
    "extortion": Integer;
    "illegal_production": Integer;
    "total": Integer;
};
export type UserCurrentEducation = {
    "id": EducationId;
    "until": Integer;
};
export type UserDiscordPathId = (UserId) | (DiscordId);
export type UserDiscordResponse = {
    "discord": {
        "discord_id": DiscordId;
        "user_id": UserId;
    };
};
export type UserDisplay = {
    "items": Array<UserDisplayItem>;
};
export type UserDisplayItem = {
    "id": ItemId;
    "uids": Array<ItemUid>;
    "name": string;
    "type": TornInventoryItemType;
    "quantity": Integer;
    "circulation": Integer;
    "market_price": Integer;
    "item_details": (UserArmouryItemDetails) | (null);
};
export type UserDisplayResponse = {
    "display": UserDisplay;
    "_metadata": RequestMetadataWithLinks;
};
export type UserDonatorStatusEnum = "Donator" | "Subscriber" | (string & {});
export type UserEducation = {
    "complete": Array<EducationId>;
    "current": (UserCurrentEducation) | (null);
};
export type UserEducationResponse = {
    "education": UserEducation;
};
export type UserEnlistedCarsResponse = {
    "enlistedcars": Array<UserRaceCarDetails>;
};
export type UserEquipment = (TornItemDetails) & ({
    "slot": Integer;
    "mods": Array<UserEquipmentItemMod>;
    "ammo": (UserEquipmentAmmo) | (null);
});
export type UserEquipmentAmmo = {
    "id": AmmoId;
    "name": string;
    "quantity": Integer;
    "type": TornItemAmmoTypeEnum;
};
export type UserEquipmentItemMod = {
    "id": ItemModId;
    "name": string;
};
export type UserEquipmentResponse = {
    "equipment": Array<UserEquipment>;
    "clothing": Array<UserClothing>;
};
export type UserEvent = {
    "id": UserEventId;
    "timestamp": Integer;
    "event": string;
};
export type UserEventId = string;
export type UserEventsResponse = {
    "events": Array<UserEvent>;
    "_metadata": RequestMetadataWithLinks;
};
export type UserFaction = {
    "id": FactionId;
    "name": string;
    "tag": string;
    "tag_image": string;
    "position": string;
    "days_in_faction": Integer;
};
export type UserFactionBasic = {
    "id": FactionId;
    "name": string;
};
export type UserFactionResponse = {
    "faction": (UserFaction) | (null);
};
export type UserFlyMethodEnum = "Private" | "Business" | "Airstrip" | "Standard" | (string & {});
export type UserForumFeedResponse = {
    "forumFeed": Array<ForumFeed>;
};
export type UserForumFriendsResponse = {
    "forumFriends": Array<ForumFeed>;
};
export type UserForumPostsResponse = {
    "forumPosts": Array<ForumPost>;
    "_metadata": RequestMetadataWithLinks;
};
export type UserForumSubscribedThreadsResponse = {
    "forumSubscribedThreads": Array<ForumSubscribedThread>;
};
export type UserForumThreadsResponse = {
    "forumThreads": Array<ForumThreadUserExtended>;
    "_metadata": RequestMetadataWithLinks;
};
export type UserGenderEnum = "Male" | "Female" | "Enby" | (string & {});
export type UserGymResponse = {
    "gym": {
        "id": GymId;
        "name": string;
        "unlocked_gyms": Array<UserUnlockedGym>;
    };
};
export type UserHalloween = {
    "treats": {
        "total": Integer;
        "current": Integer;
    };
    "basket_upgrades": Array<UserHalloweenBasketUpgrade>;
};
export type UserHalloweenBasketUpgrade = {
    "id": HalloweenBasketUpgradeId;
    "timestamp": Integer;
};
export type UserHalloweenResponse = {
    "halloween": UserHalloween;
};
export type UserHofResponse = {
    "hof": UserHofStats;
};
export type UserHofStats = {
    "attacks": HofValue;
    "busts": HofValue;
    "defends": HofValue;
    "networth": HofValue;
    "offences": HofValue;
    "revives": HofValue;
    "level": HofValue;
    "rank": HofValue;
    "awards": HofValue;
    "racing_skill": HofValueFloat;
    "racing_points": HofValue;
    "racing_wins": HofValue;
    "travel_time": HofValue;
    "working_stats": HofValue;
    "battle_stats": (HofValue) | (null);
};
export type UserHonor = {
    "id": HonorId;
    "timestamp": Integer;
};
export type UserHonorDetailed = {
    "id": HonorId;
    "name": string;
    "description": string;
    "is_unlocked": boolean;
    "is_tracked": boolean; /** 'timestamp' is null when 'is_unlocked' is false. */
    "timestamp": (Integer) | (null); /** 'progress' is null when 'is_unlocked' is true or 'is_tracked' is false. */
    "progress": (UserHonorProgress) | (null);
};
export type UserHonorProgress = {
    "current": Integer;
    "target": Integer;
};
export type UserHonorsCategory = "all" | "latest" | "attacking" | "camo" | "weapons" | "education" | "crimes" | "drugs" | "jail" | "hospital" | "travel" | "gym" | "level" | "competitions" | "money" | "items" | "commitment" | "casino" | "missions" | "misc" | (string & {});
export type UserHonorsDetailedResponse = {
    "honors": Array<UserHonorDetailed>;
};
export type UserHonorsResponse = {
    "honors": Array<UserHonor>;
};
export type UserIconId = Integer;
export type UserIconPrivate = (UserIconPublic) & ({
    "until": (Integer) | (null);
});
export type UserIconPublic = {
    "id": UserIconId;
    "title": string;
    "description": (string) | (null);
};
export type UserIconsResponse = {
    "icons": (Array<UserIconPrivate>) | (Array<UserIconPublic>);
};
export type UserId = Integer;
export type UserInventory = {
    "items": Array<UserInventoryItem>;
    "timestamp": Integer;
};
export type UserInventoryItem = {
    "id": ItemId;
    "amount": Integer;
    "equipped": boolean;
    "name": string;
    "faction_owned": boolean;
    "uid": (ItemUid) | (null);
};
export type UserInventoryResponse = {
    "inventory": UserInventory;
    "_metadata": RequestMetadataWithLinksAndTotal;
};
export type UserItemMarkeListingItemDetails = {
    "id": Integer;
    "name": string;
    "type": string;
    "rarity": ("yellow" | "orange" | "red" | (string & {})) | (null);
    "uid": (ItemUid) | (null);
    "stats": (ItemMarketListingItemStats) | (null);
    "bonuses": Array<ItemMarketListingItemBonus>;
};
export type UserItemMarketListing = {
    "id": Integer;
    "price": Integer;
    "average_price": Integer;
    "amount": Integer;
    "is_anonymous": boolean; /** Amount remaining in the inventory. */
    "available": Integer;
    "item": UserItemMarkeListingItemDetails;
};
export type UserItemMarketResponse = {
    "itemmarket": Array<UserItemMarketListing>;
    "_metadata": RequestMetadataWithLinks;
};
export type UserItemMod = {
    "id": ItemModId;
    "title": string;
    "equipped": boolean;
    "equipped_item_uid": (ItemUid) | (null);
};
export type UserItemModsResponse = {
    "itemmods": Array<UserItemMod>;
};
export type UserItemsCategory = "All" | "Alcohol" | "Artifact" | "Booster" | "Candy" | "Car" | "Clothing" | "Collectible" | "Defensive" | "Drug" | "Energy Drink" | "Enhancer" | "Flower" | "Jewelry" | "Material" | "Medical" | "Melee" | "Other" | "Plushie" | "Primary" | "Secondary" | "Special" | "Supply Pack" | "Temporary" | "Tool" | (string & {});
export type UserJob = {
    "type": "job" | (string & {});
    "name": JobTypeEnum; /** Position enum corresponds to the name enum. */
    "position": (JobPositionArmyEnum) | (JobPositionGrocerEnum) | (JobPositionCasinoEnum) | (JobPositionMedicalEnum) | (JobPositionLawEnum) | (JobPositionEducationEnum);
};
export type UserJobPointsResponse = {
    "jobpoints": {
        "jobs": {
            "army": Integer;
            "casino": Integer;
            "education": Integer;
            "grocer": Integer;
            "law": Integer;
            "medical": Integer;
        };
        "companies": Array<UserCompanyPoints>;
    };
};
export type UserJobRanks = {
    "army": JobPositionArmyEnum;
    "grocer": JobPositionGrocerEnum;
    "casino": JobPositionCasinoEnum;
    "medical": JobPositionMedicalEnum;
    "law": JobPositionLawEnum;
    "education": JobPositionEducationEnum;
};
export type UserJobRanksResponse = {
    "jobranks": UserJobRanks;
};
export type UserJobResponse = {
    "job": (UserJob) | (UserCompany) | (null);
};
/** Details about a user's last action. */
export type UserLastAction = {
    "status": UserLastActionStatusEnum;
    "timestamp": Integer;
    "relative": string;
};
export type UserLastActionStatusEnum = "Online" | "Idle" | "Offline" | (string & {});
export type UserList = {
    "id": UserId;
    "name": string;
    "level": Integer;
    "faction_id": (FactionId) | (null);
    "last_action": UserLastAction;
    "status": UserStatus;
};
export type UserListEnum = "Friends" | "Enemies" | "Targets" | (string & {});
export type UserListResponse = {
    "list": Array<UserList>;
    "_metadata": RequestMetadataWithLinks;
};
export type UserLog = {
    "id": UserLogId;
    "timestamp": Integer;
    "details": {
        "id": LogId;
        "title": string;
        "category": string;
    }; /** Dynamic key-value pairs related to the log. */
    "data": Record<string, JsonValue>; /** Dynamic key-value pairs related to the log. */
    "params": Record<string, JsonValue>;
};
export type UserLogId = string;
export type UserLogsResponse = {
    "log": Array<UserLog>;
    "_metadata": RequestMetadataWithLinksAndNanostamp;
};
export type UserLookupResponse = {
    "selections": Array<UserSelectionName>;
};
export type UserMaritalStatusEnum = "Engaged" | "Newlywed" | "Married" | (string & {});
export type UserMedal = {
    "id": MedalId;
    "timestamp": Integer;
};
export type UserMedalDetailed = {
    "id": MedalId;
    "name": string;
    "description": string;
    "is_unlocked": boolean; /** 'timestamp' is null when 'is_unlocked' is false. */
    "timestamp": (Integer) | (null); /** 'progress' is null when 'is_unlocked' is true. */
    "progress": (UserMedalProgress) | (null);
};
export type UserMedalProgress = {
    "current": Integer;
    "target": Integer;
};
export type UserMedalsCategory = "all" | "latest" | "general" | "attacking" | "crimes" | "commitment" | "rank" | "level" | "networth" | (string & {});
export type UserMedalsDetailedResponse = {
    "medals": Array<UserMedalDetailed>;
};
export type UserMedalsResponse = {
    "medals": Array<UserMedal>;
};
export type UserMerits = {
    "upgrades": Array<UserMeritUpgrade>;
    "available": Integer;
    "used": Integer;
    "medals": Integer;
    "honors": Integer;
};
export type UserMeritsResponse = {
    "merits": UserMerits;
};
export type UserMeritUpgrade = {
    "id": MeritId;
    "level": Integer;
};
export type UserMessage = {
    "id": UserMessageId;
    "sender": BasicUser;
    "timestamp": Integer;
    "topic": string;
    "type": UserMessageTypeEnum;
    "seen": boolean;
    "read": boolean;
};
export type UserMessageId = Integer;
export type UserMessagesResponse = {
    "messages": Array<UserMessage>;
    "_metadata": RequestMetadataWithLinks;
};
export type UserMessageTypeEnum = "Company newsletter" | "Faction newsletter" | "Warning" | "User message" | (string & {});
export type UserMissionsResponse = {
    "missions": {
        "credits": Integer;
        "givers": Array<{
            "id": UserId;
            "name": string;
            "contracts": Array<{
                "title": string;
                "difficulty": MissionDifficultyEnum;
                "status": MissionStatusEnum;
                "created_at": Integer; /** Null if the status is 'Available'. */
                "started_at": (Integer) | (null); /** Null if the status is not 'Accepted'. */
                "expires_at": (Integer) | (null); /** Null if the status is not 'Failed' or 'Completed'. */
                "completed_at": (Integer) | (null); /** Null if the status is not 'Completed'. */
                "rewards": ({
                    "money": Integer;
                    "credits": Integer;
                }) | (null);
            }>;
        }>;
        "rewards": Array<{
            "type": (MissionRewardUpgrade) | (string); /** The response depends on the 'type' value. */
            "details": (MissionRewardDetailsAmmo) | (MissionRewardDetailsUpgrade) | (MissionRewardDetailsItem);
            "amount": Integer;
            "cost": Integer;
            "expires_at": Integer;
        }>;
    };
};
export type UserMoneyResponse = {
    "money": {
        "points": Integer;
        "wallet": Integer;
        "company": Integer;
        "vault": Integer;
        "cayman_bank": Integer;
        "city_bank": ({
            "amount": Integer;
            "profit": Integer; /** Initial duration in days. */
            "duration": Integer;
            "interest_rate": number;
            "until": Integer;
            "invested_at": Integer;
        }) | (null);
        "faction": ({
            "money": Integer;
            "points": Integer;
        }) | (null);
        "daily_networth": Integer;
    };
};
export type UserNetworthResponse = {
    "networth": {
        "money": {
            "pending": Integer;
            "wallet": Integer;
            "vault": Integer;
            "bookie": Integer;
            "city_bank": Integer;
            "cayman_bank": Integer;
            "piggy_bank": Integer;
            "loans": Integer;
            "unpaid_fees": Integer;
        };
        "items": {
            "inventory": Integer;
            "display_case": Integer;
            "bazaar": Integer;
            "trades": Integer;
            "item_market": Integer;
            "auction_house": Integer;
            "enlisted_cars": Integer;
        };
        "assets": {
            "property": Integer;
            "stock_market": Integer;
            "company": Integer;
        };
        "points": Integer;
        "total": Integer;
        "timestamp": Integer;
    };
};
export type UserNewEventsResponse = {
    "events": Array<UserEvent>;
};
export type UserNewMessagesResponse = {
    "messages": Array<UserMessage>;
};
export type UserNotificationsResponse = {
    "notifications": {
        "messages": Integer;
        "events": Integer;
        "awards": Integer;
        "competition": Integer;
    };
};
export type UserOrganizedCrimeError = {
    "code": 27 | (number & {});
    "error": string;
};
export type UserOrganizedCrimeResponse = {
    "organizedCrime": (FactionCrime) | (UserOrganizedCrimeError) | (null);
};
export type UserOrganizedCrimesResponse = {
    "organizedcrimes": Array<FactionCrime>;
};
export type UserPerksResponse = {
    "perks": {
        "faction": Array<string>;
        "job": Array<string>;
        "property": Array<string>;
        "education": Array<string>;
        "enhancer": Array<string>;
        "book": Array<string>;
        "stock": Array<string>;
        "merit": Array<string>;
    };
};
/** Schema name corresponds to the requested category */
export type UserPersonalStatsCategory = {
    "personalstats": (PersonalStatsAttackingPublic) | (PersonalStatsJobsPublic) | (PersonalStatsTrading) | (PersonalStatsJail) | (PersonalStatsHospital) | (PersonalStatsFinishingHits) | (PersonalStatsCommunication) | (PersonalStatsCrimes) | (PersonalStatsBounties) | (PersonalStatsItems) | (PersonalStatsTravel) | (PersonalStatsDrugs) | (PersonalStatsMissions) | (PersonalStatsRacing) | (PersonalStatsNetworthPublic) | (PersonalStatsOther);
};
export type UserPersonalStatsFull = {
    "personalstats": (PersonalStatsAttackingExtended) & (PersonalStatsBattleStats) & (PersonalStatsJobsExtended) & (PersonalStatsTrading) & (PersonalStatsJail) & (PersonalStatsHospital) & (PersonalStatsFinishingHits) & (PersonalStatsCommunication) & (PersonalStatsCrimes) & (PersonalStatsBounties) & (PersonalStatsInvestments) & (PersonalStatsItems) & (PersonalStatsTravel) & (PersonalStatsDrugs) & (PersonalStatsMissions) & (PersonalStatsRacing) & (PersonalStatsNetworthExtended) & (PersonalStatsOther);
};
export type UserPersonalStatsFullPublic = {
    "personalstats": (PersonalStatsAttackingPublic) & (PersonalStatsJobsPublic) & (PersonalStatsTrading) & (PersonalStatsJail) & (PersonalStatsHospital) & (PersonalStatsFinishingHits) & (PersonalStatsCommunication) & (PersonalStatsCrimes) & (PersonalStatsBounties) & (PersonalStatsItems) & (PersonalStatsTravel) & (PersonalStatsDrugs) & (PersonalStatsMissions) & (PersonalStatsRacing) & (PersonalStatsNetworthPublic) & (PersonalStatsOther);
};
export type UserPersonalStatsHistoric = {
    "personalstats": Array<PersonalStatsHistoricStat>;
};
export type UserPersonalStatsPopular = {
    "personalstats": (PersonalStatsAttackingPopular) & (PersonalStatsJobsPublic) & (PersonalStatsHospitalPopular) & (PersonalStatsCrimesPopular) & (PersonalStatsItemsPopular) & (PersonalStatsTravelPopular) & (PersonalStatsDrugs) & (PersonalStatsNetworthPublic) & (PersonalStatsOtherPopular);
};
export type UserPersonalStatsResponse = (UserPersonalStatsFull) | (UserPersonalStatsFullPublic) | (UserPersonalStatsPopular) | (UserPersonalStatsCategory) | (UserPersonalStatsHistoric);
export type UserPlaneImageTypeEnum = "private_jet" | "light_aircraft" | "airliner" | (string & {});
export type UserPlayerList = {
    "id": UserId; /** Null if the user is added without a description, if the key is not a full access key or a custom key with sensitive data enabled, or if the category is 'ignored' or 'ignoredby'. */
    "description": (string) | (null);
    "name": string;
    "level": Integer;
    "faction_id": (FactionId) | (null);
    "last_action": UserLastAction;
    "status": UserStatus;
};
export type UserPlayerListsCategoryEnum = "friends" | "enemies" | "targets" | "ignored" | "ignoredby" | (string & {});
export type UserPlayerListsResponse = {
    "playerlists": Array<UserPlayerList>;
    "_metadata": RequestMetadataWithLinks;
};
export type UserProfileResponse = {
    "profile": {
        "id": UserId;
        "name": string;
        "level": Integer;
        "rank": (UserRankEnum) | (string);
        "title": (UserTitleEnum) | (string);
        "donator_status": (UserDonatorStatusEnum) | (null); /** Age in days. */
        "age": Integer;
        "signed_up": Integer;
        "faction_id": (FactionId) | (null);
        "honor_id": HonorId; /** This field is shown only for 'Limited' or 'Full' access keys and only for the key owner, otherwise, the status is 'Unknown'. */
        "revive_setting": ReviveSetting;
        "property": {
            "id": PropertyId;
            "name": string;
        };
        "image": (string) | (null);
        "gender": UserGenderEnum;
        "revivable": boolean;
        "role": UserRoleEnum;
        "status": UserStatus;
        "spouse": (ProfileSpouse) | (null);
        "awards": Integer;
        "friends": Integer;
        "enemies": Integer;
        "forum_posts": Integer;
        "karma": Integer;
        "last_action": UserLastAction;
        "life": {
            "current": Integer;
            "maximum": Integer;
        };
    };
};
export type UserPropertiesResponse = {
    "properties": Array<(UserPropertyBasicDetails) | (UserPropertyDetailsExtended) | (UserPropertyDetailsExtendedRented) | (UserPropertyDetailsExtendedForRent) | (UserPropertyDetailsExtendedForSale)>;
    "_metadata": RequestMetadataWithLinks;
};
export type UserPropertyBasicDetails = {
    "id": PropertyId;
    "owner": BasicUser;
    "property": BasicProperty;
    "happy": Integer;
    "upkeep": {
        "property": Integer;
        "staff": Integer;
    };
    "market_price": Integer;
    "modifications": Array<PropertyModificationEnum>;
    "staff": Array<{
        "type": PropertyStaffEnum;
        "amount": Integer;
    }>;
};
export type UserPropertyDetails = (UserPropertyBasicDetails) & ({
    "used_by": Array<BasicUser>;
});
export type UserPropertyDetailsExtended = (UserPropertyBasicDetails) & ({
    "used_by": Array<BasicUser>;
    "status": "none" | "in_use" | "for_sale" | "rented" | "for_rent" | (string & {});
});
export type UserPropertyDetailsExtendedForRent = (UserPropertyBasicDetails) & ({
    "used_by": Array<BasicUser>;
    "status": "for_rent" | (string & {});
    "cost": Integer;
    "cost_per_day": Integer;
    "rental_period": Integer;
    "renter_asked"?: BasicUser | null;
});
export type UserPropertyDetailsExtendedForSale = (UserPropertyBasicDetails) & ({
    "used_by": Array<BasicUser>;
    "status": "for_sale" | (string & {});
    "cost": Integer;
});
export type UserPropertyDetailsExtendedRented = (UserPropertyBasicDetails) & ({
    "used_by": Array<BasicUser>;
    "status": "rented" | (string & {});
    "cost": Integer;
    "cost_per_day": Integer;
    "rental_period": Integer;
    "rental_period_remaining": Integer;
    "rented_by": BasicUser;
    "lease_extension": ({
        "cost": Integer;
        "period": Integer;
        "created_at": Integer;
    }) | (null);
});
export type UserPropertyDetailsExtendedWithRent = (UserPropertyBasicDetails) & ({
    "used_by": Array<BasicUser>;
    "rented_by"?: BasicUser | null;
});
export type UserPropertyResponse = {
    "property": UserPropertyDetails;
};
export type UserRaceCarDetails = (RaceCar) & ({
    "id": RaceCarId; /** Car nickanme. */
    "car_name": (string) | (null);
    "worth": Integer;
    "points_spent": Integer;
    "races_entered": Integer;
    "races_won": Integer;
    "is_removed": boolean;
    "parts": Array<RaceCarUpgradeId>;
});
export type UserRaceDetails = (RacingRaceDetails) & ({
    "skill_gain": (number) | (null);
});
export type UserRacesResponse = {
    "races": Array<UserRaceDetails>;
    "_metadata": RequestMetadataWithLinks;
};
export type UserRacingRecordsResponse = {
    "racingrecords": Array<{
        "track": {
            "id": RaceTrackId;
            "name": string;
        };
        "records": Array<{
            "car_id": ItemId;
            "car_name": string;
            "lap_time": Integer;
        }>;
    }>;
};
export type UserRankEnum = "Absolute beginner" | "Beginner" | "Inexperienced" | "Rookie" | "Novice" | "Below average" | "Average" | "Reasonable" | "Above average" | "Competent" | "Highly competent" | "Veteran" | "Distinguished" | "Highly distinguished" | "Professional" | "Star" | "Master" | "Outstanding" | "Celebrity" | "Supreme" | "Idolized" | "Champion" | "Heroic" | "Legendary" | "Elite" | "Invincible" | (string & {});
export type UserReferral = {
    "id": UserId;
    "name": string;
    "level": Integer;
    "status": UserStatus;
    "signed_up": Integer;
    "last_action": UserLastAction;
};
export type UserReferralsResponse = {
    "referrals": Array<UserReferral>;
    "_metadata": RequestMetadataWithLinksAndTotal;
};
export type UserRefillsResponse = {
    "refills": {
        "energy": boolean;
        "nerve": boolean;
        "token": boolean;
        "special_count": Integer;
    };
};
export type UserRoleEnum = "Admin" | "Officer" | "Moderator" | "Helper" | "Tester" | "NPC" | "Committee" | "Reporter" | "Wiki Contributor" | "Wiki Editor" | "Civilian" | (string & {});
export type UserRpsStatus = "scissors" | "rock" | "paper" | (string & {});
export type UserSearch = {
    "id": UserId;
    "name": string;
    "level": Integer;
    "online": UserLastActionStatusEnum;
    "faction_id": FactionId;
    "icons": Array<UserIconPublic>;
};
export type UserSearchResponse = {
    "search": Array<UserSearch>;
    "_metadata": RequestMetadataWithLinksAndTotal;
};
export type UserSelectionName = ("ammo" | "attacks" | "attacksfull" | "auctionhouse" | "bars" | "basic" | "battlestats" | "bazaar" | "bloodtype" | "bounties" | "calendar" | "casino" | "competition" | "cooldowns" | "crimes" | "criminalrecord" | "discord" | "display" | "education" | "enlistedcars" | "equipment" | "events" | "faction" | "forumfeed" | "forumfriends" | "forumposts" | "forumsubscribedthreads" | "forumthreads" | "gym" | "halloween" | "hof" | "honors" | "icons" | "inventory" | "itemmarket" | "itemmods" | "job" | "jobpoints" | "jobranks" | "list" | "log" | "medals" | "merits" | "messages" | "missions" | "money" | "networth" | "newevents" | "newmessages" | "notifications" | "organizedcrime" | "organizedcrimes" | "perks" | "personalstats" | "playerlists" | "profile" | "properties" | "property" | "races" | "racingrecords" | "referrals" | "refills" | "reports" | "revives" | "revivesfull" | "skills" | "stocks" | "trade" | "trades" | "travel" | "travelinventory" | "virus" | "weaponexp" | "workstats" | "lookup" | "timestamp" | (string & {})) | (string);
export type UserSkillDetail = {
    "slug": (UserSkillSlugEnum) | (string);
    "name": string;
    "level": number;
};
export type UserSkillSlugEnum = "hunting" | "racing" | "reviving" | "search_for_cash" | "bootlegging" | "graffiti" | "shoplifting" | "pickpocketing" | "card_skimming" | "burglary" | "hustling" | "disposal" | "cracking" | "forgery" | "scamming" | "arson" | (string & {});
export type UserSkillsResponse = {
    "skills": Array<UserSkillDetail>;
};
/** Details about a user's status. */
export type UserStatus = {
    "description": string;
    "details": (string) | (null);
    "state": (UserStatusStateEnum) | (string);
    "color": string;
    "until": (Integer) | (null); /** This field is populated only if the state is 'Traveling'. */
    "plane_image_type"?: UserPlaneImageTypeEnum | null;
};
export type UserStatusStateEnum = "Abroad" | "Awoken" | "Dormant" | "Fallen" | "Federal" | "Hospital" | "Jail" | "Okay" | "Traveling" | (string & {});
export type UserStock = {
    "id": StockId;
    "shares": Integer;
    "transactions": Array<UserStockTransaction>;
    "bonus": {
        "available": boolean;
        "increment": Integer;
        "progress": Integer;
        "frequency": Integer;
    };
};
export type UserStocksResponse = {
    "stocks": Array<UserStock>;
};
export type UserStockTransaction = {
    "id": Integer;
    "shares": Integer;
    "price": number;
    "timestamp": Integer;
};
export type UserSubcrime = {
    "id": TornSubCrimeId;
    "total": Integer;
    "success": Integer;
    "fail": Integer;
};
export type UserTitleEnum = "Alcoholic" | "Sharpshooter" | "Accomplice" | "Loser" | "Silent Killer" | "Killer" | "Merchant" | "Medalist" | "Tycoon" | "Damage Dealer" | "Slayer" | "Hired Gun" | "Egotist" | "Outcast" | "Punchbag" | "Tank" | "Antagonist" | "Druggy" | "Scavenger" | "Boxer" | "Importer" | "Looter" | "Samaritan" | "Felon" | "Socialite" | "Mercenary" | "Investor" | "Thief" | "One Hit Killer" | "Mobster" | "Addict" | "Bonds Agent" | "Buster" | "Hoarder" | "Racer" | "Soldier" | "Avenger" | "Healer" | "Booster" | "Intimidator" | "Trader" | "Jobsworth" | "Tourist" | "Nudist" | "Sage" | "Coward" | "Newcomer" | "Deserter" | "Citizen" | (string & {});
export type UserTrade = {
    "id": TradeId; /** This field is depracted and replaced with 'completed_at' field. */
    "timestamp"?: Integer | null;
    "description": string; /** Populated when selected category is 'finished'. */
    "completed_at": (Integer) | (null); /** Populated when selected category is 'ongoing'. */
    "expires_at": (Integer) | (null); /** Populated when selected category is 'ongoing'. */
    "modified_at": (Integer) | (null);
    "user": UserTradeParticipant;
    "trader": UserTradeParticipant;
};
export type UserTradeDetailed = (UserTrade) & ({
    "items": Array<TradeItem>;
});
export type UserTradeParticipant = {
    "id": UserId;
    "name": string;
};
export type UserTradeResponse = {
    "trade": UserTradeDetailed;
};
export type UserTradesResponse = {
    "trades": Array<UserTrade>;
    "_metadata": RequestMetadataWithLinks;
};
export type UserTravelInventory = {
    "capacity": UserTravelInventoryCapacity;
    "inventory": Array<UserTravelInventorySlot>;
};
export type UserTravelInventoryCapacity = {
    "base": Integer;
    "special": Integer;
};
export type UserTravelInventoryItem = {
    "id": ItemId;
    "uid": (ItemUid) | (null);
    "is_equipped": boolean;
    "name": string;
    "type": string;
    "is_faction_owned": boolean; /** True for items added while player was in Torn. */
    "is_permanent": boolean;
};
export type UserTravelInventoryResponse = {
    "travelinventory": UserTravelInventory;
};
export type UserTravelInventorySlot = {
    "id": Integer;
    "item": (UserTravelInventoryItem) | (null);
};
export type UserTravelResponse = {
    "travel": {
        "destination": CountryEnum; /** Null if the player has never flown before. */
        "method": (UserFlyMethodEnum) | (null); /** Null if the player has never flown before. */
        "departed_at": (Integer) | (null); /** Null if the player has never flown before. */
        "arrival_at": (Integer) | (null); /** Time left in seconds. */
        "time_left": Integer;
    };
};
export type UserUnlockedGym = {
    "id": GymId;
    "name": string;
    "available": boolean;
};
export type UserVirus = {
    "item": {
        "id": ItemId;
        "name": string;
    };
    "until": Integer;
};
export type UserVirusResponse = {
    "virus": (UserVirus) | (null);
};
export type UserWeaponExp = {
    "id": ItemId;
    "name": string;
    "exp": Integer;
};
export type UserWeaponExpResponse = {
    "weaponexp": Array<UserWeaponExp>;
};
export type UserWorkStatsResponse = {
    "workstats": {
        "endurance": Integer;
        "intelligence": Integer;
        "manual_labor": Integer;
        "total": Integer;
    };
};
export type WeaponBonusEnum = "Any" | "Double" | "Yellow" | "Orange" | "Red" | "Achilles" | "Assassinate" | "Backstab" | "Berserk" | "Bleed" | "Blindfire" | "Blindside" | "Bloodlust" | "Burn" | "Comeback" | "Conserve" | "Cripple" | "Crusher" | "Cupid" | "Deadeye" | "Deadly" | "Demoralize" | "Disarm" | "Double-edged" | "Double Tap" | "Emasculate" | "Empower" | "Eviscerate" | "Execute" | "Expose" | "Finale" | "Focus" | "Freeze" | "Frenzy" | "Fury" | "Grace" | "Hazardous" | "Home run" | "Irradiate" | "Lacerate" | "Motivation" | "Paralyze" | "Parry" | "Penetrate" | "Plunder" | "Poison" | "Powerful" | "Proficience" | "Puncture" | "Quicken" | "Rage" | "Revitalize" | "Roshambo" | "Shock" | "Sleep" | "Slow" | "Smash" | "Smurf" | "Specialist" | "Spray" | "Storage" | "Stricken" | "Stun" | "Suppress" | "Sure Shot" | "Throttle" | "Toxin" | "Warlord" | "Weaken" | "Wind-up" | "Wither" | (string & {});
export type GetCompanyGenericSelectionsParameter = Array<CompanySelectionName>;
export type GetCompanyGenericIdParameter = (CompanyId);
export type GetCompanyGenericLegacyParameter = Array<CompanySelectionName>;
export type GetCompanyGenericCatParameter = (CompanyNewsCategory) | (CompanyIncomeChartCategoryEnum);
export type GetCompanyGenericLimitParameter = Integer;
export type GetCompanyGenericStriptagsParameter = "true" | "false" | (string & {});
export type GetCompanyGenericOffsetParameter = Integer;
export type GetCompanyGenericTimestampParameter = (Integer) | (string);
export type GetCompanyGenericCommentParameter = string;
export type GetCompanyGenericParams = {
    "selections"?: Array<CompanySelectionName> | null;
    "id"?: (CompanyId) | null;
    "legacy"?: Array<CompanySelectionName> | null;
    "cat"?: (CompanyNewsCategory) | (CompanyIncomeChartCategoryEnum) | null;
    "limit"?: Integer | null;
    "striptags"?: "true" | "false" | (string & {}) | null;
    "offset"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetCompanyGenericResponse = {
    "applications"?: Array<CompanyApplication> | null;
    "employees"?: (Array<(CompanyEmployee) | (CompanyEmployeeExtended) | (CompanyEmployeeFull)>) | (Array<CompanyEmployee>) | null;
    "profile"?: (CompanyProfile) | (CompanyProfileExtended) | null;
    "news"?: Array<News> | null;
    "_metadata"?: RequestMetadataWithLinks | null;
    "incomechart"?: CompanyIncomeChart | null;
    "stock"?: Array<CompanyStockItem> | null;
    "selections"?: Array<CompanySelectionName> | null;
    "timestamp"?: Integer | null;
};
export type GetCompanyEmployeesIdParameter = CompanyId;
export type GetCompanyEmployeesStriptagsParameter = "true" | "false" | (string & {});
export type GetCompanyEmployeesTimestampParameter = (Integer) | (string);
export type GetCompanyEmployeesCommentParameter = string;
export type GetCompanyEmployeesParams = {
    "id": CompanyId;
    "striptags"?: "true" | "false" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetCompanyEmployeesResponse = CompanyEmployeesResponseBasic;
export type GetCompanyProfileIdParameter = CompanyId;
export type GetCompanyProfileStriptagsParameter = "true" | "false" | (string & {});
export type GetCompanyProfileTimestampParameter = (Integer) | (string);
export type GetCompanyProfileCommentParameter = string;
export type GetCompanyProfileParams = {
    "id": CompanyId;
    "striptags"?: "true" | "false" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetCompanyProfileResponse = CompanyProfileResponse;
export type GetCompaniesListTypeIdParameter = CompanyTypeId;
export type GetCompaniesListLimitParameter = Integer;
export type GetCompaniesListOffsetParameter = Integer;
export type GetCompaniesListStriptagsParameter = "true" | "false" | (string & {});
export type GetCompaniesListTimestampParameter = (Integer) | (string);
export type GetCompaniesListCommentParameter = string;
export type GetCompaniesListParams = {
    "typeId": CompanyTypeId;
    "limit"?: Integer | null;
    "offset"?: Integer | null;
    "striptags"?: "true" | "false" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetCompaniesListResponse = CompaniesResponse;
export type GetMyCompanyApplicationsTimestampParameter = (Integer) | (string);
export type GetMyCompanyApplicationsCommentParameter = string;
export type GetMyCompanyApplicationsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyCompanyApplicationsResponse = CompanyApplicationsResponse;
export type GetMyCompanyEmployeesStriptagsParameter = "true" | "false" | (string & {});
export type GetMyCompanyEmployeesTimestampParameter = (Integer) | (string);
export type GetMyCompanyEmployeesCommentParameter = string;
export type GetMyCompanyEmployeesParams = {
    "striptags"?: "true" | "false" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyCompanyEmployeesResponse = CompanyEmployeesResponse;
export type GetMyCompanyIncomeChartCatParameter = CompanyIncomeChartCategoryEnum;
export type GetMyCompanyIncomeChartSortParameter = "DESC" | "ASC" | (string & {});
export type GetMyCompanyIncomeChartTimestampParameter = (Integer) | (string);
export type GetMyCompanyIncomeChartCommentParameter = string;
export type GetMyCompanyIncomeChartParams = {
    "cat"?: CompanyIncomeChartCategoryEnum | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyCompanyIncomeChartResponse = CompanyIncomeChartResponse;
export type GetCompanyLookupTimestampParameter = (Integer) | (string);
export type GetCompanyLookupCommentParameter = string;
export type GetCompanyLookupParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetCompanyLookupResponse = CompanyLookupResponse;
export type GetMyCompanyNewsStriptagsParameter = "true" | "false" | (string & {});
export type GetMyCompanyNewsLimitParameter = Integer;
export type GetMyCompanyNewsSortParameter = "DESC" | "ASC" | (string & {});
export type GetMyCompanyNewsToParameter = Integer;
export type GetMyCompanyNewsFromParameter = Integer;
export type GetMyCompanyNewsCatParameter = CompanyNewsCategory;
export type GetMyCompanyNewsTimestampParameter = (Integer) | (string);
export type GetMyCompanyNewsCommentParameter = string;
export type GetMyCompanyNewsParams = {
    "striptags"?: "true" | "false" | (string & {}) | null;
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "to"?: Integer | null;
    "from"?: Integer | null;
    "cat": CompanyNewsCategory;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyCompanyNewsResponse = NewsResponse;
export type GetMyCompanyProfileStriptagsParameter = "true" | "false" | (string & {});
export type GetMyCompanyProfileTimestampParameter = (Integer) | (string);
export type GetMyCompanyProfileCommentParameter = string;
export type GetMyCompanyProfileParams = {
    "striptags"?: "true" | "false" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyCompanyProfileResponse = CompanyProfileResponseMixed;
export type GetCompaniesSearchNameParameter = string;
export type GetCompaniesSearchFiltersParameter = Array<("recruiting" | "notRecruiting" | (string & {})) | (string)>;
export type GetCompaniesSearchLimitParameter = Integer;
export type GetCompaniesSearchOffsetParameter = Integer;
export type GetCompaniesSearchTimestampParameter = (Integer) | (string);
export type GetCompaniesSearchCommentParameter = string;
export type GetCompaniesSearchParams = {
    "name"?: string | null;
    "filters"?: Array<("recruiting" | "notRecruiting" | (string & {})) | (string)> | null;
    "limit"?: Integer | null;
    "offset"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetCompaniesSearchResponse = CompaniesSearchResponse;
export type GetCompaniesSnapshotTimestampParameter = (Integer) | (string);
export type GetCompaniesSnapshotCommentParameter = string;
export type GetCompaniesSnapshotParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetCompaniesSnapshotResponse = string;
export type GetMyCompanyStockTimestampParameter = (Integer) | (string);
export type GetMyCompanyStockCommentParameter = string;
export type GetMyCompanyStockParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyCompanyStockResponse = CompanyStockResponse;
export type GetCompanyTimestampTimestampParameter = (Integer) | (string);
export type GetCompanyTimestampCommentParameter = string;
export type GetCompanyTimestampParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetCompanyTimestampResponse = TimestampResponse;
export type GetFactionGenericSelectionsParameter = Array<FactionSelectionName>;
export type GetFactionGenericIdParameter = (FactionId) | (FactionCrimeId) | (ChainId) | (RankedWarId) | (TerritoryWarId) | (RaidWarId);
export type GetFactionGenericLegacyParameter = Array<FactionSelectionName>;
export type GetFactionGenericLimitParameter = Integer;
export type GetFactionGenericFromParameter = Integer;
export type GetFactionGenericToParameter = Integer;
export type GetFactionGenericCatParameter = ("all" | "current" | (string & {})) | ("all" | "recruiting" | "planning" | "failure" | "successful" | "expired" | "available" | "completed" | (string & {})) | (FactionNewsCategory) | (FactionRankedWarsCategoryEnum) | (FactionArmoryCategoryEnum) | (ReportTypeEnum) | (FactionWarfareTypeEnum) | (FactionTerritoryWarsCategoryEnum);
export type GetFactionGenericStatParameter = FactionStatEnum;
export type GetFactionGenericSortbyParameter = "created_at" | "executed_at" | "ready_at" | "expired_at" | (string & {});
export type GetFactionGenericFiltersParameter = "created_at" | "executed_at" | "ready_at" | "expired_at" | "incoming" | "outgoing" | (string & {});
export type GetFactionGenericStriptagsParameter = "true" | "false" | (string & {});
export type GetFactionGenericSortParameter = "DESC" | "ASC" | (string & {});
export type GetFactionGenericOffsetParameter = Integer;
export type GetFactionGenericTimestampParameter = (Integer) | (string);
export type GetFactionGenericCommentParameter = string;
export type GetFactionGenericParams = {
    "selections"?: Array<FactionSelectionName> | null;
    "id"?: (FactionId) | (FactionCrimeId) | (ChainId) | (RankedWarId) | (TerritoryWarId) | (RaidWarId) | null;
    "legacy"?: Array<FactionSelectionName> | null;
    "limit"?: Integer | null;
    "from"?: Integer | null;
    "to"?: Integer | null;
    "cat"?: ("all" | "current" | (string & {})) | ("all" | "recruiting" | "planning" | "failure" | "successful" | "expired" | "available" | "completed" | (string & {})) | (FactionNewsCategory) | (FactionRankedWarsCategoryEnum) | (FactionArmoryCategoryEnum) | (ReportTypeEnum) | (FactionWarfareTypeEnum) | (FactionTerritoryWarsCategoryEnum) | null;
    "stat"?: FactionStatEnum | null;
    "sortby"?: "created_at" | "executed_at" | "ready_at" | "expired_at" | (string & {}) | null;
    "filters"?: "created_at" | "executed_at" | "ready_at" | "expired_at" | "incoming" | "outgoing" | (string & {}) | null;
    "striptags"?: "true" | "false" | (string & {}) | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "offset"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetFactionGenericResponse = {
    "hof"?: FactionHofStats | null;
    "members"?: Array<FactionMember> | null;
    "basic"?: FactionBasic | null;
    "pacts"?: Array<FactionPact> | null;
    "wars"?: FactionWars | null;
    "news"?: Array<News> | null;
    "_metadata"?: {
        "links": RequestLinks; /** Nanosecond paging cursor. Send it back (without `to`) as the next request's `nanostamp` to continue from the exact position; also bypasses the limitation when 100 or more entries share the same second. */
        "nanostamp"?: string | null;
        "total"?: Integer | null;
    } | null;
    "headlines"?: Array<TornHeadline> | null;
    "revives"?: (Array<Revive>) | (Array<ReviveSimplified>) | null;
    "territorywars"?: Array<FactionTerritoryWarFinished> | null;
    "attacks"?: (Array<Attack>) | (Array<AttackSimplified>) | null;
    "balance"?: FactionBalance | null;
    "raidreport"?: FactionRaidReport | null;
    "territoryOwnership"?: Array<FactionTerritoryOwnership> | null;
    "positions"?: Array<FactionPosition> | null;
    "applications"?: Array<FactionApplication> | null;
    "chain"?: FactionOngoingChain | null;
    "chains"?: Array<FactionChain> | null;
    "chainreport"?: FactionChainReport | null;
    "crimes"?: Array<FactionCrime> | null;
    "crime"?: FactionCrime | null;
    "ochistory"?: FactionOcHistory | null;
    "raids"?: Array<FactionRaidWarfare> | null;
    "warfare"?: (Array<FactionRankedWarDetails>) | (Array<FactionTerritoryWarfare>) | (Array<FactionChainWarfare>) | (Array<FactionRaidWarfare>) | (Array<FactionWarfareDirtyBomb>) | null;
    "rankedwarreport"?: {
        "id": RankedWarId; /** Timestamp the war started at. */
        "start": Integer; /** Timestamp the war ended at. */
        "end": Integer;
        "winner": FactionId;
        "forfeit": boolean;
        "template": FactionRankedWarTemplate;
        "factions": Array<{
            "id": FactionId;
            "name": string;
            "score": Integer;
            "attacks": Integer;
            "rank": {
                "before": string;
                "after": string;
            };
            "rewards": {
                "respect": Integer;
                "points": Integer;
                "items": Array<{
                    "id": ItemId;
                    "name": string;
                    "quantity": Integer;
                }>;
            };
            "members": Array<{
                "id": UserId;
                "name": string;
                "level": Integer;
                "attacks": Integer;
                "score": number;
            }>;
        }>;
    } | null;
    "territorywarreport"?: FactionTerritoryWarReport | null;
    "territory"?: Array<FactionTerritory> | null;
    "upgrades"?: FactionUpgrades | null;
    "state"?: FactionBranchStateEnum | null;
    "stats"?: Array<FactionStat> | null;
    "contributors"?: Array<FactionContributor> | null;
    "inventory_timestamp"?: Integer | null;
    "inventory"?: Array<FactionInventoryItem> | null;
    "crimeexp"?: Array<UserId> | null;
    "rackets"?: Array<TornRacket> | null;
    "rankedwars"?: Array<FactionRankedWarDetails> | null;
    "selections"?: Array<FactionSelectionName> | null;
    "dirtybombs"?: Array<FactionWarfareDirtyBomb> | null;
    "warfarechains"?: Array<FactionChainWarfare> | null;
    "warfareterritory"?: Array<FactionTerritoryWarfare> | null;
    "warfareraids"?: Array<FactionRaidWarfare> | null;
    "warfareranked"?: Array<FactionRankedWarDetails> | null;
    "timestamp"?: Integer | null;
};
export type GetChainReportChainIdParameter = ChainId;
export type GetChainReportTimestampParameter = (Integer) | (string);
export type GetChainReportCommentParameter = string;
export type GetChainReportParams = {
    "chainId": ChainId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetChainReportResponse = FactionChainReportResponse;
export type GetMyFactionOrganizedCrimeCrimeIdParameter = FactionCrimeId;
export type GetMyFactionOrganizedCrimeTimestampParameter = (Integer) | (string);
export type GetMyFactionOrganizedCrimeCommentParameter = string;
export type GetMyFactionOrganizedCrimeParams = {
    "crimeId": FactionCrimeId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionOrganizedCrimeResponse = FactionCrimeResponse;
export type GetMyFactionOrganizedCrimeHistoryCrimeIdParameter = FactionCrimeId;
export type GetMyFactionOrganizedCrimeHistoryStriptagsParameter = "true" | "false" | (string & {});
export type GetMyFactionOrganizedCrimeHistoryTimestampParameter = (Integer) | (string);
export type GetMyFactionOrganizedCrimeHistoryCommentParameter = string;
export type GetMyFactionOrganizedCrimeHistoryParams = {
    "crimeId": FactionCrimeId;
    "striptags"?: "true" | "false" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionOrganizedCrimeHistoryResponse = FactionOcHistoryResponse;
export type GetFactionBasicInformationIdParameter = FactionId;
export type GetFactionBasicInformationTimestampParameter = (Integer) | (string);
export type GetFactionBasicInformationCommentParameter = string;
export type GetFactionBasicInformationParams = {
    "id": FactionId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetFactionBasicInformationResponse = FactionBasicResponse;
export type GetFactionChainIdParameter = FactionId;
export type GetFactionChainTimestampParameter = (Integer) | (string);
export type GetFactionChainCommentParameter = string;
export type GetFactionChainParams = {
    "id": FactionId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetFactionChainResponse = FactionOngoingChainResponse;
export type GetFactionCompletedChainsIdParameter = FactionId;
export type GetFactionCompletedChainsLimitParameter = Integer;
export type GetFactionCompletedChainsSortParameter = "DESC" | "ASC" | (string & {});
export type GetFactionCompletedChainsToParameter = Integer;
export type GetFactionCompletedChainsFromParameter = Integer;
export type GetFactionCompletedChainsTimestampParameter = (Integer) | (string);
export type GetFactionCompletedChainsCommentParameter = string;
export type GetFactionCompletedChainsParams = {
    "id": FactionId;
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "to"?: Integer | null;
    "from"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetFactionCompletedChainsResponse = FactionChainsResponse;
export type GetFactionHoFIdParameter = FactionId;
export type GetFactionHoFTimestampParameter = (Integer) | (string);
export type GetFactionHoFCommentParameter = string;
export type GetFactionHoFParams = {
    "id": FactionId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetFactionHoFResponse = FactionHofResponse;
export type GetFactionMembersIdParameter = FactionId;
export type GetFactionMembersStriptagsParameter = "true" | "false" | (string & {});
export type GetFactionMembersTimestampParameter = (Integer) | (string);
export type GetFactionMembersCommentParameter = string;
export type GetFactionMembersParams = {
    "id": FactionId;
    "striptags"?: "true" | "false" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetFactionMembersResponse = FactionMembersResponse;
export type GetFactionRaidsHistoryIdParameter = FactionId;
export type GetFactionRaidsHistoryFromParameter = Integer;
export type GetFactionRaidsHistoryToParameter = Integer;
export type GetFactionRaidsHistorySortParameter = "DESC" | "ASC" | (string & {});
export type GetFactionRaidsHistoryLimitParameter = Integer;
export type GetFactionRaidsHistoryTimestampParameter = (Integer) | (string);
export type GetFactionRaidsHistoryCommentParameter = string;
export type GetFactionRaidsHistoryParams = {
    "id": FactionId;
    "from"?: Integer | null;
    "to"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "limit"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetFactionRaidsHistoryResponse = FactionRaidsResponse;
export type GetFactionRankedWarsHistoryIdParameter = FactionId;
export type GetFactionRankedWarsHistoryOffsetParameter = Integer;
export type GetFactionRankedWarsHistoryLimitParameter = Integer;
export type GetFactionRankedWarsHistoryTimestampParameter = (Integer) | (string);
export type GetFactionRankedWarsHistoryCommentParameter = string;
export type GetFactionRankedWarsHistoryParams = {
    "id": FactionId;
    "offset"?: Integer | null;
    "limit"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetFactionRankedWarsHistoryResponse = FactionRankedWarResponse;
export type GetFactionTerritoryIdParameter = FactionId;
export type GetFactionTerritoryTimestampParameter = (Integer) | (string);
export type GetFactionTerritoryCommentParameter = string;
export type GetFactionTerritoryParams = {
    "id": FactionId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetFactionTerritoryResponse = FactionTerritoriesResponse;
export type GetFactionTerritoryWarsHistoryIdParameter = FactionId;
export type GetFactionTerritoryWarsHistoryFromParameter = Integer;
export type GetFactionTerritoryWarsHistoryToParameter = Integer;
export type GetFactionTerritoryWarsHistorySortParameter = "DESC" | "ASC" | (string & {});
export type GetFactionTerritoryWarsHistoryLimitParameter = Integer;
export type GetFactionTerritoryWarsHistoryTimestampParameter = (Integer) | (string);
export type GetFactionTerritoryWarsHistoryCommentParameter = string;
export type GetFactionTerritoryWarsHistoryParams = {
    "id": FactionId;
    "from"?: Integer | null;
    "to"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "limit"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetFactionTerritoryWarsHistoryResponse = FactionTerritoryWarsHistoryResponse;
export type GetFactionWarsIdParameter = FactionId;
export type GetFactionWarsTimestampParameter = (Integer) | (string);
export type GetFactionWarsCommentParameter = string;
export type GetFactionWarsParams = {
    "id": FactionId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetFactionWarsResponse = FactionWarsResponse;
export type GetRaidReportRaidWarIdParameter = RaidWarId;
export type GetRaidReportTimestampParameter = (Integer) | (string);
export type GetRaidReportCommentParameter = string;
export type GetRaidReportParams = {
    "raidWarId": RaidWarId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetRaidReportResponse = FactionRaidWarReportResponse;
export type GetRankedWarReportRankedWarIdParameter = RankedWarId;
export type GetRankedWarReportTimestampParameter = (Integer) | (string);
export type GetRankedWarReportCommentParameter = string;
export type GetRankedWarReportParams = {
    "rankedWarId": RankedWarId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetRankedWarReportResponse = FactionRankedWarReportResponse;
export type GetTerritoryWarReportTerritoryWarIdParameter = TerritoryWarId;
export type GetTerritoryWarReportTimestampParameter = (Integer) | (string);
export type GetTerritoryWarReportCommentParameter = string;
export type GetTerritoryWarReportParams = {
    "territoryWarId": TerritoryWarId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTerritoryWarReportResponse = FactionTerritoryWarReportResponse;
export type GetMyFactionApplicationsTimestampParameter = (Integer) | (string);
export type GetMyFactionApplicationsCommentParameter = string;
export type GetMyFactionApplicationsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionApplicationsResponse = FactionApplicationsResponse;
export type GetMyFactionAttacksFiltersParameter = Array<ApiFiltersAttacksRevivesEnum>;
export type GetMyFactionAttacksSortbyParameter = "timestamp" | "id" | (string & {});
export type GetMyFactionAttacksLimitParameter = Integer;
export type GetMyFactionAttacksSortParameter = "DESC" | "ASC" | (string & {});
export type GetMyFactionAttacksToParameter = Integer;
export type GetMyFactionAttacksFromParameter = Integer;
export type GetMyFactionAttacksTimestampParameter = (Integer) | (string);
export type GetMyFactionAttacksCommentParameter = string;
export type GetMyFactionAttacksParams = {
    "filters"?: Array<ApiFiltersAttacksRevivesEnum> | null;
    "sortby"?: "timestamp" | "id" | (string & {}) | null;
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "to"?: Integer | null;
    "from"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionAttacksResponse = AttacksResponse;
export type GetMyFactionAttacksSimplifiedFiltersParameter = Array<ApiFiltersAttacksRevivesEnum>;
export type GetMyFactionAttacksSimplifiedSortbyParameter = "timestamp" | "id" | (string & {});
export type GetMyFactionAttacksSimplifiedLimitParameter = Integer;
export type GetMyFactionAttacksSimplifiedSortParameter = "DESC" | "ASC" | (string & {});
export type GetMyFactionAttacksSimplifiedToParameter = Integer;
export type GetMyFactionAttacksSimplifiedFromParameter = Integer;
export type GetMyFactionAttacksSimplifiedTimestampParameter = (Integer) | (string);
export type GetMyFactionAttacksSimplifiedCommentParameter = string;
export type GetMyFactionAttacksSimplifiedParams = {
    "filters"?: Array<ApiFiltersAttacksRevivesEnum> | null;
    "sortby"?: "timestamp" | "id" | (string & {}) | null;
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "to"?: Integer | null;
    "from"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionAttacksSimplifiedResponse = AttacksFullResponse;
export type GetMyFactionBalanceCatParameter = "all" | "current" | (string & {});
export type GetMyFactionBalanceTimestampParameter = (Integer) | (string);
export type GetMyFactionBalanceCommentParameter = string;
export type GetMyFactionBalanceParams = {
    "cat"?: "all" | "current" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionBalanceResponse = FactionBalanceResponse;
export type GetMyFactionBasicInformationTimestampParameter = (Integer) | (string);
export type GetMyFactionBasicInformationCommentParameter = string;
export type GetMyFactionBasicInformationParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionBasicInformationResponse = FactionBasicResponse;
export type GetMyFactionChainTimestampParameter = (Integer) | (string);
export type GetMyFactionChainCommentParameter = string;
export type GetMyFactionChainParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionChainResponse = FactionOngoingChainResponse;
export type GetMyFactionLatestChainReportTimestampParameter = (Integer) | (string);
export type GetMyFactionLatestChainReportCommentParameter = string;
export type GetMyFactionLatestChainReportParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionLatestChainReportResponse = FactionChainReportResponse;
export type GetMyFactionCompletedChainsLimitParameter = Integer;
export type GetMyFactionCompletedChainsSortParameter = "DESC" | "ASC" | (string & {});
export type GetMyFactionCompletedChainsToParameter = Integer;
export type GetMyFactionCompletedChainsFromParameter = Integer;
export type GetMyFactionCompletedChainsTimestampParameter = (Integer) | (string);
export type GetMyFactionCompletedChainsCommentParameter = string;
export type GetMyFactionCompletedChainsParams = {
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "to"?: Integer | null;
    "from"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionCompletedChainsResponse = FactionChainsResponse;
export type GetMyFactionContributorsStatParameter = FactionStatEnum;
export type GetMyFactionContributorsCatParameter = "all" | "current" | (string & {});
export type GetMyFactionContributorsTimestampParameter = (Integer) | (string);
export type GetMyFactionContributorsCommentParameter = string;
export type GetMyFactionContributorsParams = {
    "stat": FactionStatEnum;
    "cat"?: "all" | "current" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionContributorsResponse = FactionContributorsResponse;
export type GetMyFactionCrimeExpTimestampParameter = (Integer) | (string);
export type GetMyFactionCrimeExpCommentParameter = string;
export type GetMyFactionCrimeExpParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionCrimeExpResponse = FactionCrimeExpResponse;
export type GetMyFactionOrganizedCrimesCatParameter = "all" | "recruiting" | "planning" | "failure" | "successful" | "expired" | "available" | "completed" | (string & {});
export type GetMyFactionOrganizedCrimesSortbyParameter = "created_at" | "executed_at" | "ready_at" | "expired_at" | (string & {});
export type GetMyFactionOrganizedCrimesFiltersParameter = "created_at" | "executed_at" | "ready_at" | "expired_at" | (string & {});
export type GetMyFactionOrganizedCrimesLimitParameter = Integer;
export type GetMyFactionOrganizedCrimesOffsetParameter = Integer;
export type GetMyFactionOrganizedCrimesFromParameter = Integer;
export type GetMyFactionOrganizedCrimesToParameter = Integer;
export type GetMyFactionOrganizedCrimesSortParameter = "DESC" | "ASC" | (string & {});
export type GetMyFactionOrganizedCrimesTimestampParameter = (Integer) | (string);
export type GetMyFactionOrganizedCrimesCommentParameter = string;
export type GetMyFactionOrganizedCrimesParams = {
    "cat"?: "all" | "recruiting" | "planning" | "failure" | "successful" | "expired" | "available" | "completed" | (string & {}) | null;
    "sortby"?: "created_at" | "executed_at" | "ready_at" | "expired_at" | (string & {}) | null;
    "filters"?: "created_at" | "executed_at" | "ready_at" | "expired_at" | (string & {}) | null;
    "limit"?: Integer | null;
    "offset"?: Integer | null;
    "from"?: Integer | null;
    "to"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionOrganizedCrimesResponse = FactionCrimesResponse;
export type GetWarfareDirtyBombsTimestampParameter = (Integer) | (string);
export type GetWarfareDirtyBombsCommentParameter = string;
export type GetWarfareDirtyBombsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetWarfareDirtyBombsResponse = FactionWarfareDirtyBombsResponse;
export type GetMyFactionHeadlinesStriptagsParameter = "true" | "false" | (string & {});
export type GetMyFactionHeadlinesTimestampParameter = (Integer) | (string);
export type GetMyFactionHeadlinesCommentParameter = string;
export type GetMyFactionHeadlinesParams = {
    "striptags"?: "true" | "false" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionHeadlinesResponse = FactionHeadlinesResponse;
export type GetMyFactionHoFTimestampParameter = (Integer) | (string);
export type GetMyFactionHoFCommentParameter = string;
export type GetMyFactionHoFParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionHoFResponse = FactionHofResponse;
export type GetMyFactionInventoryCatParameter = FactionArmoryCategoryEnum;
export type GetMyFactionInventoryLimitParameter = Integer;
export type GetMyFactionInventoryOffsetParameter = Integer;
export type GetMyFactionInventoryTimestampParameter = (Integer) | (string);
export type GetMyFactionInventoryCommentParameter = string;
export type GetMyFactionInventoryParams = {
    "cat": FactionArmoryCategoryEnum;
    "limit"?: Integer | null;
    "offset"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionInventoryResponse = FactionInventoryResponse;
export type GetFactionLookupTimestampParameter = (Integer) | (string);
export type GetFactionLookupCommentParameter = string;
export type GetFactionLookupParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetFactionLookupResponse = FactionLookupResponse;
export type GetMyFactionMembersStriptagsParameter = "true" | "false" | (string & {});
export type GetMyFactionMembersTimestampParameter = (Integer) | (string);
export type GetMyFactionMembersCommentParameter = string;
export type GetMyFactionMembersParams = {
    "striptags"?: "true" | "false" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionMembersResponse = FactionMembersResponse;
export type GetMyFactionNewsStriptagsParameter = "true" | "false" | (string & {});
export type GetMyFactionNewsLimitParameter = Integer;
export type GetMyFactionNewsSortParameter = "DESC" | "ASC" | (string & {});
export type GetMyFactionNewsToParameter = Integer;
export type GetMyFactionNewsFromParameter = Integer;
export type GetMyFactionNewsCatParameter = FactionNewsCategory;
export type GetMyFactionNewsTimestampParameter = (Integer) | (string);
export type GetMyFactionNewsNanostampParameter = string;
export type GetMyFactionNewsCommentParameter = string;
export type GetMyFactionNewsParams = {
    "striptags"?: "true" | "false" | (string & {}) | null;
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "to"?: Integer | null;
    "from"?: Integer | null;
    "cat": FactionNewsCategory;
    "timestamp"?: (Integer) | (string) | null;
    "nanostamp"?: string | null;
    "comment"?: string | null;
};
export type GetMyFactionNewsResponse = FactionNewsResponse;
export type GetMyFactionPositionsTimestampParameter = (Integer) | (string);
export type GetMyFactionPositionsCommentParameter = string;
export type GetMyFactionPositionsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionPositionsResponse = FactionPositionsResponse;
export type GetFactionRacketsTimestampParameter = (Integer) | (string);
export type GetFactionRacketsCommentParameter = string;
export type GetFactionRacketsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetFactionRacketsResponse = FactionRacketsResponse;
export type GetMyFactionRaidsHistoryFromParameter = Integer;
export type GetMyFactionRaidsHistoryToParameter = Integer;
export type GetMyFactionRaidsHistorySortParameter = "DESC" | "ASC" | (string & {});
export type GetMyFactionRaidsHistoryLimitParameter = Integer;
export type GetMyFactionRaidsHistoryTimestampParameter = (Integer) | (string);
export type GetMyFactionRaidsHistoryCommentParameter = string;
export type GetMyFactionRaidsHistoryParams = {
    "from"?: Integer | null;
    "to"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "limit"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionRaidsHistoryResponse = FactionRaidsResponse;
export type GetMyFactionRankedWarsHistoryOffsetParameter = Integer;
export type GetMyFactionRankedWarsHistoryLimitParameter = Integer;
export type GetMyFactionRankedWarsHistoryFromParameter = Integer;
export type GetMyFactionRankedWarsHistoryToParameter = Integer;
export type GetMyFactionRankedWarsHistorySortParameter = "DESC" | "ASC" | (string & {});
export type GetMyFactionRankedWarsHistoryTimestampParameter = (Integer) | (string);
export type GetMyFactionRankedWarsHistoryCommentParameter = string;
export type GetMyFactionRankedWarsHistoryParams = {
    "offset"?: Integer | null;
    "limit"?: Integer | null;
    "from"?: Integer | null;
    "to"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionRankedWarsHistoryResponse = FactionRankedWarResponse;
export type GetMyFactionReportsCatParameter = ReportTypeEnum;
export type GetMyFactionReportsTargetParameter = UserId;
export type GetMyFactionReportsLimitParameter = Integer;
export type GetMyFactionReportsOffsetParameter = Integer;
export type GetMyFactionReportsSortParameter = "DESC" | "ASC" | (string & {});
export type GetMyFactionReportsTimestampParameter = (Integer) | (string);
export type GetMyFactionReportsCommentParameter = string;
export type GetMyFactionReportsParams = {
    "cat"?: ReportTypeEnum | null;
    "target"?: UserId | null;
    "limit"?: Integer | null;
    "offset"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionReportsResponse = ReportsResponse;
export type GetMyFactionRevivesFiltersParameter = Array<ApiFiltersAttacksRevivesEnum>;
export type GetMyFactionRevivesSortbyParameter = "timestamp" | "id" | (string & {});
export type GetMyFactionRevivesLimitParameter = Integer;
export type GetMyFactionRevivesSortParameter = "DESC" | "ASC" | (string & {});
export type GetMyFactionRevivesToParameter = Integer;
export type GetMyFactionRevivesFromParameter = Integer;
export type GetMyFactionRevivesStriptagsParameter = "true" | "false" | (string & {});
export type GetMyFactionRevivesTimestampParameter = (Integer) | (string);
export type GetMyFactionRevivesCommentParameter = string;
export type GetMyFactionRevivesParams = {
    "filters"?: Array<ApiFiltersAttacksRevivesEnum> | null;
    "sortby"?: "timestamp" | "id" | (string & {}) | null;
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "to"?: Integer | null;
    "from"?: Integer | null;
    "striptags"?: "true" | "false" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionRevivesResponse = RevivesResponse;
export type GetMyFactionRevivesSimplifiedFiltersParameter = Array<ApiFiltersAttacksRevivesEnum>;
export type GetMyFactionRevivesSimplifiedSortbyParameter = "timestamp" | "id" | (string & {});
export type GetMyFactionRevivesSimplifiedLimitParameter = Integer;
export type GetMyFactionRevivesSimplifiedSortParameter = "DESC" | "ASC" | (string & {});
export type GetMyFactionRevivesSimplifiedToParameter = Integer;
export type GetMyFactionRevivesSimplifiedFromParameter = Integer;
export type GetMyFactionRevivesSimplifiedStriptagsParameter = "true" | "false" | (string & {});
export type GetMyFactionRevivesSimplifiedTimestampParameter = (Integer) | (string);
export type GetMyFactionRevivesSimplifiedCommentParameter = string;
export type GetMyFactionRevivesSimplifiedParams = {
    "filters"?: Array<ApiFiltersAttacksRevivesEnum> | null;
    "sortby"?: "timestamp" | "id" | (string & {}) | null;
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "to"?: Integer | null;
    "from"?: Integer | null;
    "striptags"?: "true" | "false" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionRevivesSimplifiedResponse = RevivesFullResponse;
export type GetFactionSearchNameParameter = string;
export type GetFactionSearchFiltersParameter = Array<("destroyed" | "notDestroyed" | "recruiting" | "notRecruiting" | (string & {})) | (string)>;
export type GetFactionSearchLimitParameter = Integer;
export type GetFactionSearchOffsetParameter = Integer;
export type GetFactionSearchTimestampParameter = (Integer) | (string);
export type GetFactionSearchCommentParameter = string;
export type GetFactionSearchParams = {
    "name"?: string | null;
    "filters"?: Array<("destroyed" | "notDestroyed" | "recruiting" | "notRecruiting" | (string & {})) | (string)> | null;
    "limit"?: Integer | null;
    "offset"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetFactionSearchResponse = FactionSearchResponse;
export type GetFactionsSnapshotTimestampParameter = (Integer) | (string);
export type GetFactionsSnapshotCommentParameter = string;
export type GetFactionsSnapshotParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetFactionsSnapshotResponse = string;
export type GetMyFactionStatsTimestampParameter = (Integer) | (string);
export type GetMyFactionStatsCommentParameter = string;
export type GetMyFactionStatsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionStatsResponse = FactionStatsResponse;
export type GetMyFactionTerritoryTimestampParameter = (Integer) | (string);
export type GetMyFactionTerritoryCommentParameter = string;
export type GetMyFactionTerritoryParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionTerritoryResponse = FactionTerritoriesResponse;
export type GetTerritoryOwnershipOffsetParameter = Integer;
export type GetTerritoryOwnershipLimitParameter = Integer;
export type GetTerritoryOwnershipTimestampParameter = (Integer) | (string);
export type GetTerritoryOwnershipCommentParameter = string;
export type GetTerritoryOwnershipParams = {
    "offset"?: Integer | null;
    "limit"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTerritoryOwnershipResponse = FactionTerritoriesOwnershipResponse;
export type GetMyFactionTerritoryWarsHistoryFromParameter = Integer;
export type GetMyFactionTerritoryWarsHistoryToParameter = Integer;
export type GetMyFactionTerritoryWarsHistorySortParameter = "DESC" | "ASC" | (string & {});
export type GetMyFactionTerritoryWarsHistoryLimitParameter = Integer;
export type GetMyFactionTerritoryWarsHistoryTimestampParameter = (Integer) | (string);
export type GetMyFactionTerritoryWarsHistoryCommentParameter = string;
export type GetMyFactionTerritoryWarsHistoryParams = {
    "from"?: Integer | null;
    "to"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "limit"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionTerritoryWarsHistoryResponse = FactionTerritoryWarsHistoryResponse;
export type GetFactionTimestampTimestampParameter = (Integer) | (string);
export type GetFactionTimestampCommentParameter = string;
export type GetFactionTimestampParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetFactionTimestampResponse = TimestampResponse;
export type GetMyFactionUpgradesTimestampParameter = (Integer) | (string);
export type GetMyFactionUpgradesCommentParameter = string;
export type GetMyFactionUpgradesParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionUpgradesResponse = FactionUpgradesResponse;
export type GetWarfareCatParameter = FactionWarfareTypeEnum;
export type GetWarfareLimitParameter = Integer;
export type GetWarfareSortParameter = "DESC" | "ASC" | (string & {});
export type GetWarfareFromParameter = Integer;
export type GetWarfareToParameter = Integer;
export type GetWarfareTimestampParameter = (Integer) | (string);
export type GetWarfareCommentParameter = string;
export type GetWarfareParams = {
    "cat": FactionWarfareTypeEnum;
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "from"?: Integer | null;
    "to"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetWarfareResponse = FactionWarfareResponse;
export type GetWarfareChainsCatParameter = "active" | "complete" | (string & {});
export type GetWarfareChainsLimitParameter = Integer;
export type GetWarfareChainsSortParameter = "DESC" | "ASC" | (string & {});
export type GetWarfareChainsFromParameter = Integer;
export type GetWarfareChainsToParameter = Integer;
export type GetWarfareChainsTimestampParameter = (Integer) | (string);
export type GetWarfareChainsCommentParameter = string;
export type GetWarfareChainsParams = {
    "cat": "active" | "complete" | (string & {});
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "from"?: Integer | null;
    "to"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetWarfareChainsResponse = FactionWarfareChainsResponse;
export type GetWarfareRaidsLimitParameter = Integer;
export type GetWarfareRaidsSortParameter = "DESC" | "ASC" | (string & {});
export type GetWarfareRaidsFromParameter = Integer;
export type GetWarfareRaidsToParameter = Integer;
export type GetWarfareRaidsTimestampParameter = (Integer) | (string);
export type GetWarfareRaidsCommentParameter = string;
export type GetWarfareRaidsParams = {
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "from"?: Integer | null;
    "to"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetWarfareRaidsResponse = FactionWarfareRaidsResponse;
export type GetWarfareRankedWarsLimitParameter = Integer;
export type GetWarfareRankedWarsSortParameter = "DESC" | "ASC" | (string & {});
export type GetWarfareRankedWarsFromParameter = Integer;
export type GetWarfareRankedWarsToParameter = Integer;
export type GetWarfareRankedWarsTimestampParameter = (Integer) | (string);
export type GetWarfareRankedWarsCommentParameter = string;
export type GetWarfareRankedWarsParams = {
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "from"?: Integer | null;
    "to"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetWarfareRankedWarsResponse = FactionWarfareRankedResponse;
export type GetWarfareTerritoryWarsLimitParameter = Integer;
export type GetWarfareTerritoryWarsSortParameter = "DESC" | "ASC" | (string & {});
export type GetWarfareTerritoryWarsFromParameter = Integer;
export type GetWarfareTerritoryWarsToParameter = Integer;
export type GetWarfareTerritoryWarsTimestampParameter = (Integer) | (string);
export type GetWarfareTerritoryWarsCommentParameter = string;
export type GetWarfareTerritoryWarsParams = {
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "from"?: Integer | null;
    "to"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetWarfareTerritoryWarsResponse = FactionWarfareTerritoryWarsResponse;
export type GetMyFactionWarsTimestampParameter = (Integer) | (string);
export type GetMyFactionWarsCommentParameter = string;
export type GetMyFactionWarsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionWarsResponse = FactionWarsResponse;
export type GetForumGenericSelectionsParameter = Array<ForumSelectionName>;
export type GetForumGenericIdParameter = (ForumThreadId) | (Array<ForumId>);
export type GetForumGenericStriptagsParameter = "true" | "false" | (string & {});
export type GetForumGenericLimitParameter = Integer;
export type GetForumGenericSortParameter = "DESC" | "ASC" | (string & {});
export type GetForumGenericFromParameter = Integer;
export type GetForumGenericToParameter = Integer;
export type GetForumGenericOffsetParameter = Integer;
export type GetForumGenericTimestampParameter = (Integer) | (string);
export type GetForumGenericCommentParameter = string;
export type GetForumGenericParams = {
    "selections"?: Array<ForumSelectionName> | null;
    "id"?: (ForumThreadId) | (Array<ForumId>) | null;
    "striptags"?: "true" | "false" | (string & {}) | null;
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "from"?: Integer | null;
    "to"?: Integer | null;
    "offset"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetForumGenericResponse = {
    "categories"?: Array<{
        "id": ForumId;
        "title": string;
        "acronym": string;
        "threads": Integer;
    }> | null;
    "threads"?: Array<ForumThreadBase> | null;
    "_metadata"?: {
        "links": RequestLinks;
        "total"?: Integer | null;
    } | null;
    "thread"?: ForumThreadExtended | null;
    "posts"?: Array<ForumPost> | null;
    "search"?: Array<ForumSearchPost> | null;
    "selections"?: Array<ForumSelectionName> | null;
    "timestamp"?: Integer | null;
};
export type GetForumThreadsLimitParameter = Integer;
export type GetForumThreadsSortParameter = "DESC" | "ASC" | (string & {});
export type GetForumThreadsFromParameter = Integer;
export type GetForumThreadsToParameter = Integer;
export type GetForumThreadsCategoryIdsParameter = Array<ForumId>;
export type GetForumThreadsTimestampParameter = (Integer) | (string);
export type GetForumThreadsCommentParameter = string;
export type GetForumThreadsParams = {
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "from"?: Integer | null;
    "to"?: Integer | null;
    "categoryIds": Array<ForumId>;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetForumThreadsResponse = ForumThreadsResponse;
export type GetForumThreadPostsStriptagsParameter = "true" | "false" | (string & {});
export type GetForumThreadPostsOffsetParameter = Integer;
export type GetForumThreadPostsSortParameter = "DESC" | "ASC" | (string & {});
export type GetForumThreadPostsFromParameter = Integer;
export type GetForumThreadPostsToParameter = Integer;
export type GetForumThreadPostsThreadIdParameter = ForumThreadId;
export type GetForumThreadPostsTimestampParameter = (Integer) | (string);
export type GetForumThreadPostsCommentParameter = string;
export type GetForumThreadPostsParams = {
    "striptags"?: "true" | "false" | (string & {}) | null;
    "offset"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "from"?: Integer | null;
    "to"?: Integer | null;
    "threadId": ForumThreadId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetForumThreadPostsResponse = ForumPostsResponse;
export type GetForumThreadThreadIdParameter = ForumThreadId;
export type GetForumThreadTimestampParameter = (Integer) | (string);
export type GetForumThreadCommentParameter = string;
export type GetForumThreadParams = {
    "threadId": ForumThreadId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetForumThreadResponse = ForumThreadResponse;
export type GetForumCategoriesTimestampParameter = (Integer) | (string);
export type GetForumCategoriesCommentParameter = string;
export type GetForumCategoriesParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetForumCategoriesResponse = ForumCategoriesResponse;
export type GetForumLookupTimestampParameter = (Integer) | (string);
export type GetForumLookupCommentParameter = string;
export type GetForumLookupParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetForumLookupResponse = ForumLookupResponse;
export type SearchForumPostsNameParameter = string;
export type SearchForumPostsTargetParameter = Integer;
export type SearchForumPostsFiltersParameter = "all" | "titles" | "original_posts" | "replies" | "polls" | (string & {});
export type SearchForumPostsCatParameter = ForumId;
export type SearchForumPostsStriptagsParameter = "true" | "false" | (string & {});
export type SearchForumPostsCursorParameter = string;
export type SearchForumPostsTimestampParameter = (Integer) | (string);
export type SearchForumPostsCommentParameter = string;
export type SearchForumPostsParams = {
    "name"?: string | null;
    "target"?: Integer | null;
    "filters"?: "all" | "titles" | "original_posts" | "replies" | "polls" | (string & {}) | null;
    "cat"?: ForumId | null;
    "striptags"?: "true" | "false" | (string & {}) | null;
    "cursor"?: string | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type SearchForumPostsResponse = ForumSearchResponse;
export type GetForumAllThreadsLimitParameter = Integer;
export type GetForumAllThreadsSortParameter = "DESC" | "ASC" | (string & {});
export type GetForumAllThreadsFromParameter = Integer;
export type GetForumAllThreadsToParameter = Integer;
export type GetForumAllThreadsTimestampParameter = (Integer) | (string);
export type GetForumAllThreadsCommentParameter = string;
export type GetForumAllThreadsParams = {
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "from"?: Integer | null;
    "to"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetForumAllThreadsResponse = ForumThreadsResponse;
export type GetForumTimestampTimestampParameter = (Integer) | (string);
export type GetForumTimestampCommentParameter = string;
export type GetForumTimestampParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetForumTimestampResponse = TimestampResponse;
export type GetKeyGenericSelectionsParameter = Array<KeySelectionName>;
export type GetKeyGenericLimitParameter = Integer;
export type GetKeyGenericOffsetParameter = Integer;
export type GetKeyGenericTimestampParameter = (Integer) | (string);
export type GetKeyGenericCommentParameter = string;
export type GetKeyGenericParams = {
    "selections"?: Array<KeySelectionName> | null;
    "limit"?: Integer | null;
    "offset"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetKeyGenericResponse = {
    "info"?: {
        "selections": {
            "company": Array<string>;
            "faction": Array<FactionSelectionName>;
            "market": Array<MarketSelectionName>;
            "property": Array<string>;
            "torn": Array<TornSelectionName>;
            "user": Array<UserSelectionName>;
            "racing": Array<RacingSelectionName>;
            "forum": Array<ForumSelectionName>;
            "key": Array<KeySelectionName>;
        };
        "user": {
            "faction_id": (FactionId) | (null); /** Null only if the user is not in a company. */
            "company_id": (CompanyId) | (null);
            "id": UserId;
        };
        "access": {
            "level": Integer;
            "type": ApiKeyAccessTypeEnum;
            "sensitive_data": boolean;
            "legacy_permissions": boolean;
            "faction": boolean;
            "company": boolean;
            "log": {
                "custom_permissions": boolean;
                "available": Array<KeyInfoAvailableLog>;
            };
        };
    } | null;
    "log"?: Array<{
        "timestamp": Integer;
        "type": string;
        "selections": string;
        "id": (Integer) | (string) | (null);
        "comment"?: (string) | (null) | null;
        "ip": string;
        "parameters"?: Array<{
            "name": KeyLogParameterNameEnum;
            "value": (string) | (Integer);
        }> | null;
        "is_cached"?: boolean | null;
    }> | null;
};
export type GetKeyInfoTimestampParameter = (Integer) | (string);
export type GetKeyInfoCommentParameter = string;
export type GetKeyInfoParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetKeyInfoResponse = KeyInfoResponse;
export type GetKeyLogLimitParameter = Integer;
export type GetKeyLogOffsetParameter = Integer;
export type GetKeyLogTimestampParameter = (Integer) | (string);
export type GetKeyLogCommentParameter = string;
export type GetKeyLogParams = {
    "limit"?: Integer | null;
    "offset"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetKeyLogResponse = KeyLogResponse;
export type GetMarketGenericSelectionsParameter = Array<MarketSelectionName>;
export type GetMarketGenericIdParameter = (ItemId) | (AuctionListingId) | (PropertyTypeId);
export type GetMarketGenericLegacyParameter = Array<MarketSelectionName>;
export type GetMarketGenericCatParameter = MarketSpecializedBazaarCategoryEnum;
export type GetMarketGenericBonusParameter = WeaponBonusEnum;
export type GetMarketGenericSortParameter = "DESC" | "ASC" | (string & {});
export type GetMarketGenericOffsetParameter = Integer;
export type GetMarketGenericLimitParameter = Integer;
export type GetMarketGenericTimestampParameter = (Integer) | (string);
export type GetMarketGenericCommentParameter = string;
export type GetMarketGenericParams = {
    "selections"?: Array<MarketSelectionName> | null;
    "id"?: (ItemId) | (AuctionListingId) | (PropertyTypeId) | null;
    "legacy"?: Array<MarketSelectionName> | null;
    "cat"?: MarketSpecializedBazaarCategoryEnum | null;
    "bonus"?: WeaponBonusEnum | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "offset"?: Integer | null;
    "limit"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMarketGenericResponse = {
    "bazaar"?: (BazaarWeekly) | (BazaarSpecialized) | null;
    "itemmarket"?: ItemMarket | null;
    "_metadata"?: {
        "links": RequestLinks;
        "total"?: Integer | null;
    } | null;
    "itemhistory"?: Array<MarketHistoryEntry> | null;
    "pointshistory"?: Array<MarketHistoryEntry> | null;
    "rentals"?: MarketRentalDetails | null;
    "rentals_timestamp"?: Integer | null; /** The minimum amount of time needed before the cache timestamp can change. */
    "rentals_delay"?: Integer | null;
    "auctionhouse"?: Array<AuctionHouseListing> | null;
    "auctionhouse_timestamp"?: Integer | null;
    "auctionhouse_delay"?: Integer | null;
    "auctionhouselisting"?: AuctionHouseListing | null;
    "pointsmarket"?: Array<{
        "id": Integer;
        "quantity": Integer;
        "cost": Integer;
        "total_cost": Integer;
    }> | null;
    "properties"?: MarketPropertyDetails | null;
    "properties_timestamp"?: Integer | null; /** The minimum amount of time needed before the cache timestamp can change. */
    "properties_delay"?: Integer | null;
    "selections"?: Array<MarketSelectionName> | null;
    "timestamp"?: Integer | null;
};
export type GetMarketAuctionHouseItemIdParameter = ItemId;
export type GetMarketAuctionHouseItemCatParameter = MarketAuctionHouseCategory;
export type GetMarketAuctionHouseItemLimitParameter = Integer;
export type GetMarketAuctionHouseItemSortParameter = "DESC" | "ASC" | (string & {});
export type GetMarketAuctionHouseItemFromParameter = Integer;
export type GetMarketAuctionHouseItemToParameter = Integer;
export type GetMarketAuctionHouseItemTimestampParameter = (Integer) | (string);
export type GetMarketAuctionHouseItemCommentParameter = string;
export type GetMarketAuctionHouseItemParams = {
    "id": ItemId;
    "cat"?: MarketAuctionHouseCategory | null;
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "from"?: Integer | null;
    "to"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMarketAuctionHouseItemResponse = AuctionHouseResponse;
export type GetMarketAuctionHouseListingIdParameter = AuctionListingId;
export type GetMarketAuctionHouseListingTimestampParameter = (Integer) | (string);
export type GetMarketAuctionHouseListingCommentParameter = string;
export type GetMarketAuctionHouseListingParams = {
    "id": AuctionListingId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMarketAuctionHouseListingResponse = AuctionHouseListingResponse;
export type GetMarketBazaarItemIdParameter = ItemId;
export type GetMarketBazaarItemTimestampParameter = (Integer) | (string);
export type GetMarketBazaarItemCommentParameter = string;
export type GetMarketBazaarItemParams = {
    "id": ItemId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMarketBazaarItemResponse = BazaarResponseSpecialized;
export type GetMarketItemHistoryIdParameter = ItemId;
export type GetMarketItemHistoryLimitParameter = Integer;
export type GetMarketItemHistorySortParameter = "DESC" | "ASC" | (string & {});
export type GetMarketItemHistoryFromParameter = Integer;
export type GetMarketItemHistoryToParameter = Integer;
export type GetMarketItemHistoryTimestampParameter = (Integer) | (string);
export type GetMarketItemHistoryCommentParameter = string;
export type GetMarketItemHistoryParams = {
    "id": ItemId;
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "from"?: Integer | null;
    "to"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMarketItemHistoryResponse = MarketItemHistoryResponse;
export type GetMarketItemMarketItemIdParameter = ItemId;
export type GetMarketItemMarketItemBonusParameter = WeaponBonusEnum;
export type GetMarketItemMarketItemLimitParameter = Integer;
export type GetMarketItemMarketItemOffsetParameter = Integer;
export type GetMarketItemMarketItemTimestampParameter = (Integer) | (string);
export type GetMarketItemMarketItemCommentParameter = string;
export type GetMarketItemMarketItemParams = {
    "id": ItemId;
    "bonus"?: WeaponBonusEnum | null;
    "limit"?: Integer | null;
    "offset"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMarketItemMarketItemResponse = MarketItemMarketResponse;
export type GetMarketPropertiesPropertyTypeIdParameter = PropertyTypeId;
export type GetMarketPropertiesOffsetParameter = Integer;
export type GetMarketPropertiesLimitParameter = Integer;
export type GetMarketPropertiesSortParameter = "DESC" | "ASC" | (string & {});
export type GetMarketPropertiesTimestampParameter = (Integer) | (string);
export type GetMarketPropertiesCommentParameter = string;
export type GetMarketPropertiesParams = {
    "propertyTypeId": PropertyTypeId;
    "offset"?: Integer | null;
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMarketPropertiesResponse = MarketPropertiesResponse;
export type GetMarketPropertiesRentalPropertyTypeIdParameter = PropertyTypeId;
export type GetMarketPropertiesRentalOffsetParameter = Integer;
export type GetMarketPropertiesRentalLimitParameter = Integer;
export type GetMarketPropertiesRentalSortParameter = "DESC" | "ASC" | (string & {});
export type GetMarketPropertiesRentalTimestampParameter = (Integer) | (string);
export type GetMarketPropertiesRentalCommentParameter = string;
export type GetMarketPropertiesRentalParams = {
    "propertyTypeId": PropertyTypeId;
    "offset"?: Integer | null;
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMarketPropertiesRentalResponse = MarketRentalsResponse;
export type GetMarketAuctionHouseCatParameter = MarketAuctionHouseCategory;
export type GetMarketAuctionHouseLimitParameter = Integer;
export type GetMarketAuctionHouseSortParameter = "DESC" | "ASC" | (string & {});
export type GetMarketAuctionHouseFromParameter = Integer;
export type GetMarketAuctionHouseToParameter = Integer;
export type GetMarketAuctionHouseTimestampParameter = (Integer) | (string);
export type GetMarketAuctionHouseCommentParameter = string;
export type GetMarketAuctionHouseParams = {
    "cat"?: MarketAuctionHouseCategory | null;
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "from"?: Integer | null;
    "to"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMarketAuctionHouseResponse = AuctionHouseResponse;
export type GetMarketBazaarCatParameter = MarketSpecializedBazaarCategoryEnum;
export type GetMarketBazaarTimestampParameter = (Integer) | (string);
export type GetMarketBazaarCommentParameter = string;
export type GetMarketBazaarParams = {
    "cat"?: MarketSpecializedBazaarCategoryEnum | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMarketBazaarResponse = BazaarResponse;
export type GetMarketLookupTimestampParameter = (Integer) | (string);
export type GetMarketLookupCommentParameter = string;
export type GetMarketLookupParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMarketLookupResponse = MarketLookupResponse;
export type GetMarketPointsHistoryLimitParameter = Integer;
export type GetMarketPointsHistorySortParameter = "DESC" | "ASC" | (string & {});
export type GetMarketPointsHistoryFromParameter = Integer;
export type GetMarketPointsHistoryToParameter = Integer;
export type GetMarketPointsHistoryTimestampParameter = (Integer) | (string);
export type GetMarketPointsHistoryCommentParameter = string;
export type GetMarketPointsHistoryParams = {
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "from"?: Integer | null;
    "to"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMarketPointsHistoryResponse = MarketPointsHistoryResponse;
export type GetMarketPointsTimestampParameter = (Integer) | (string);
export type GetMarketPointsCommentParameter = string;
export type GetMarketPointsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMarketPointsResponse = PointsMarketResponse;
export type GetMarketTimestampTimestampParameter = (Integer) | (string);
export type GetMarketTimestampCommentParameter = string;
export type GetMarketTimestampParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMarketTimestampResponse = TimestampResponse;
export type GetPropertyGenericSelectionsParameter = Array<PropertySelectionName>;
export type GetPropertyGenericIdParameter = PropertyId;
export type GetPropertyGenericTimestampParameter = (Integer) | (string);
export type GetPropertyGenericCommentParameter = string;
export type GetPropertyGenericParams = {
    "selections"?: Array<PropertySelectionName> | null;
    "id": PropertyId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetPropertyGenericResponse = {
    "property"?: UserPropertyDetails | null;
    "selections"?: Array<PropertySelectionName> | null;
    "timestamp"?: Integer | null;
};
export type GetPropertyIdParameter = PropertyId;
export type GetPropertyTimestampParameter = (Integer) | (string);
export type GetPropertyCommentParameter = string;
export type GetPropertyParams = {
    "id": PropertyId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetPropertyResponse = PropertyPropertyResponse;
export type GetPropertyLookupTimestampParameter = (Integer) | (string);
export type GetPropertyLookupCommentParameter = string;
export type GetPropertyLookupParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetPropertyLookupResponse = PropertyLookupResponse;
export type GetPropertyTimestampTimestampParameter = (Integer) | (string);
export type GetPropertyTimestampCommentParameter = string;
export type GetPropertyTimestampParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetPropertyTimestampResponse = TimestampResponse;
export type GetRacingGenericSelectionsParameter = Array<RacingSelectionName>;
export type GetRacingGenericIdParameter = (RaceId) | (RaceTrackId);
export type GetRacingGenericLimitParameter = Integer;
export type GetRacingGenericSortParameter = "DESC" | "ASC" | (string & {});
export type GetRacingGenericToParameter = Integer;
export type GetRacingGenericFromParameter = Integer;
export type GetRacingGenericCatParameter = (RacingRacesCategoryEnum) | (RaceClassEnum);
export type GetRacingGenericOffsetParameter = Integer;
export type GetRacingGenericTimestampParameter = (Integer) | (string);
export type GetRacingGenericCommentParameter = string;
export type GetRacingGenericParams = {
    "selections"?: Array<RacingSelectionName> | null;
    "id"?: (RaceId) | (RaceTrackId) | null;
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "to"?: Integer | null;
    "from"?: Integer | null;
    "cat"?: (RacingRacesCategoryEnum) | (RaceClassEnum) | null;
    "offset"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetRacingGenericResponse = {
    "races"?: Array<Race> | null;
    "_metadata"?: RequestMetadataWithLinks | null;
    "records"?: Array<RaceRecord> | null;
    "race"?: RacingRaceDetails | null;
    "cars"?: Array<RaceCar> | null;
    "tracks"?: Array<RaceTrack> | null;
    "carupgrades"?: Array<RaceCarUpgrade> | null;
    "selections"?: Array<RacingSelectionName> | null;
    "timestamp"?: Integer | null;
};
export type GetRacingRaceDetailsRaceIdParameter = RaceId;
export type GetRacingRaceDetailsTimestampParameter = (Integer) | (string);
export type GetRacingRaceDetailsCommentParameter = string;
export type GetRacingRaceDetailsParams = {
    "raceId": RaceId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetRacingRaceDetailsResponse = RacingRaceDetailsResponse;
export type GetRacingTrackRecordsTrackIdParameter = RaceTrackId;
export type GetRacingTrackRecordsCatParameter = RaceClassEnum;
export type GetRacingTrackRecordsTimestampParameter = (Integer) | (string);
export type GetRacingTrackRecordsCommentParameter = string;
export type GetRacingTrackRecordsParams = {
    "trackId": RaceTrackId;
    "cat": RaceClassEnum;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetRacingTrackRecordsResponse = RacingTrackRecordsResponse;
export type GetRacingCarsTimestampParameter = (Integer) | (string);
export type GetRacingCarsCommentParameter = string;
export type GetRacingCarsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetRacingCarsResponse = RacingCarsResponse;
export type GetRacingCarUpgradesTimestampParameter = (Integer) | (string);
export type GetRacingCarUpgradesCommentParameter = string;
export type GetRacingCarUpgradesParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetRacingCarUpgradesResponse = RacingCarUpgradesResponse;
export type GetRacingLookupTimestampParameter = (Integer) | (string);
export type GetRacingLookupCommentParameter = string;
export type GetRacingLookupParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetRacingLookupResponse = RacingLookupResponse;
export type GetRacingRacesLimitParameter = Integer;
export type GetRacingRacesSortParameter = "DESC" | "ASC" | (string & {});
export type GetRacingRacesToParameter = Integer;
export type GetRacingRacesFromParameter = Integer;
export type GetRacingRacesCatParameter = RacingRacesCategoryEnum;
export type GetRacingRacesTimestampParameter = (Integer) | (string);
export type GetRacingRacesCommentParameter = string;
export type GetRacingRacesParams = {
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "to"?: Integer | null;
    "from"?: Integer | null;
    "cat"?: RacingRacesCategoryEnum | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetRacingRacesResponse = RacingRacesResponse;
export type GetRacingTimestampTimestampParameter = (Integer) | (string);
export type GetRacingTimestampCommentParameter = string;
export type GetRacingTimestampParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetRacingTimestampResponse = TimestampResponse;
export type GetRacingTracksTimestampParameter = (Integer) | (string);
export type GetRacingTracksCommentParameter = string;
export type GetRacingTracksParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetRacingTracksResponse = RacingTracksResponse;
export type GetTornGenericSelectionsParameter = Array<TornSelectionName>;
export type GetTornGenericIdParameter = (LogCategoryId) | (TornCrimeId) | (StockId) | (EliminationTeamId) | (CityShopId) | (ItemUid) | (Array<ItemId>) | (Array<MedalId>) | (Array<HonorId>) | (Array<FactionTerritoryEnum>);
export type GetTornGenericLegacyParameter = Array<TornSelectionName>;
export type GetTornGenericStriptagsParameter = "true" | "false" | (string & {});
export type GetTornGenericLimitParameter = Integer;
export type GetTornGenericToParameter = Integer;
export type GetTornGenericFromParameter = Integer;
export type GetTornGenericSortParameter = "DESC" | "ASC" | (string & {});
export type GetTornGenericCatParameter = (TornFactionHofCategory) | (TornHofCategory) | (TornItemCategory) | (TornStockChartCategoryEnum);
export type GetTornGenericOffsetParameter = Integer;
export type GetTornGenericTimestampParameter = (Integer) | (string);
export type GetTornGenericCommentParameter = string;
export type GetTornGenericParams = {
    "selections"?: Array<TornSelectionName> | null;
    "id"?: (LogCategoryId) | (TornCrimeId) | (StockId) | (EliminationTeamId) | (CityShopId) | (ItemUid) | (Array<ItemId>) | (Array<MedalId>) | (Array<HonorId>) | (Array<FactionTerritoryEnum>) | null;
    "legacy"?: Array<TornSelectionName> | null;
    "striptags"?: "true" | "false" | (string & {}) | null;
    "limit"?: Integer | null;
    "to"?: Integer | null;
    "from"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "cat"?: (TornFactionHofCategory) | (TornHofCategory) | (TornItemCategory) | (TornStockChartCategoryEnum) | null;
    "offset"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornGenericResponse = {
    "subcrimes"?: Array<TornSubcrime> | null;
    "crimes"?: Array<TornCrime> | null;
    "calendar"?: {
        "competitions": Array<TornCalendarActivity>;
        "events": Array<TornCalendarActivity>;
    } | null;
    "hof"?: Array<TornHof> | null;
    "_metadata"?: {
        "links": RequestLinks;
        "total"?: Integer | null;
    } | null;
    "factionhof"?: Array<TornFactionHof> | null;
    "logtypes"?: Array<TornLog> | null;
    "cards"?: Array<TornCard> | null;
    "items"?: Array<TornItem> | null;
    "rockpaperscissors"?: Array<{
        "type": "rock" | "paper" | "scissors" | (string & {});
        "count": Integer;
    }> | null;
    "stats"?: {
        "users": {
            "total": Integer;
            "male": Integer;
            "female": Integer;
            "enby": Integer;
            "married": Integer;
        };
        "items": {
            "found_in_city": Integer;
            "found_in_dump": Integer;
            "trashed": Integer;
            "total": Integer;
        };
        "trading": {
            "sold_on_market": Integer;
            "sold_in_bazaar": Integer;
            "sold_points": Integer;
            "bazaar_profit": Integer;
            "auctions": Integer;
            "trades": Integer;
            "items_sent": Integer;
        };
        "currency": {
            "money_on_hand": Integer;
            "money_on_hand_average": Integer;
            "money_in_bank": Integer;
            "points_total": Integer;
            "points_players": Integer;
            "points_factions": Integer;
            "points_market": Integer;
            "points_used": Integer;
            "points_bought": Integer;
            "points_average_cost": Integer;
        };
        "attacking": {
            "attacks_won": Integer;
            "attacks_lost": Integer;
            "attacks_stalemated": Integer;
            "attacks_stealthed": Integer;
            "escapes": Integer;
            "hits": Integer;
            "misses": Integer;
            "critical_hits": Integer;
            "rounds_fired": Integer;
            "money_mugged": Integer;
            "respect_gained": Integer;
            "wars_ranked": Integer;
            "wars_territory": Integer;
            "wars_raid": Integer;
        };
        "jobs": {
            "army": Integer;
            "grocer": Integer;
            "casino": Integer;
            "education": Integer;
            "medical": Integer;
            "law": Integer;
            "company": Integer;
            "unemployed": Integer;
        };
        "jail": {
            "jailings": Integer;
            "busts": Integer;
            "busts_failed": Integer;
            "bails": Integer;
            "bails_spent": Integer;
        };
        "hospital": {
            "trips": Integer;
            "medical_items_used": Integer;
            "revives": Integer;
        };
        "drugs": {
            "total_used": Integer;
            "overdoses": Integer;
            "cannabis": Integer;
            "ecstasy": Integer;
            "ketamine": Integer;
            "lsd": Integer;
            "opium": Integer;
            "shrooms": Integer;
            "speed": Integer;
            "pcp": Integer;
            "xanax": Integer;
            "vicodin": Integer;
        };
        "traveling": {
            "items_bought_abroad": Integer;
            "total_trips": Integer;
            "argentina": Integer;
            "mexico": Integer;
            "united_arab_emirates": Integer;
            "hawaii": Integer;
            "japan": Integer;
            "united_kingdom": Integer;
            "south_africa": Integer;
            "switzerland": Integer;
            "china": Integer;
            "cayman_islands": Integer;
            "canada": Integer;
        };
        "bounties": {
            "placed": Integer;
            "money_spent": Integer;
        };
        "crimes": {
            "total": Integer;
            "today": Integer;
            "jail_sentences": Integer;
        };
        "communication": {
            "messages": Integer;
            "total_messages": Integer; /** Replaced with 'mails_friends' field. Will be removed on 1st of January 2027. */
            "friends"?: Integer | null;
            "mails_friends"?: Integer | null; /** Replaced with 'mails_coworkers' field. Will be removed on 1st of January 2027. */
            "coworkers"?: Integer | null;
            "mails_coworkers"?: Integer | null; /** Replaced with 'mails_spouses' field. Will be removed on 1st of January 2027. */
            "spouses"?: Integer | null;
            "mails_spouses"?: Integer | null;
            "mails_faction": Integer;
            "mails_total": Integer;
            "chats": Integer;
            "articles": Integer;
            "article_views": Integer;
            "article_reads": Integer;
            "classified_ads_placed": Integer;
            "personals_placed": Integer;
            "events": Integer;
            "total_events": Integer;
            "forum_posts": Integer;
            "forum_threads": Integer;
            "forum_likes": Integer;
            "forum_dislikes": Integer;
        };
        "other": {
            "logins": Integer;
            "years_played": Integer;
            "merits_bought": Integer;
            "energy_refills": Integer;
            "company_trains": Integer;
            "stat_enhancers_used": Integer;
            "gym_trains": Integer;
            "users_daily": Integer;
        };
    } | null;
    "logcategories"?: Array<TornLogCategory> | null;
    "education"?: Array<TornEducation> | null;
    "merits"?: Array<TornMerit> | null;
    "organizedcrimes"?: Array<TornOrganizedCrime> | null;
    "itemdetails"?: (Array<TornItemStats>) | ((Array<TornItemDetails>) | (TornItemDetailsDeprecated)) | null;
    "itemstats"?: Array<TornItemStats> | null;
    "honors"?: Array<TornHonor> | null;
    "elimination"?: Array<TornEliminationTeam> | null;
    "cityshops"?: Array<TornCityShop> | null;
    "eliminationteam"?: Array<TornEliminationTeamPlayer> | null;
    "medals"?: Array<TornMedal> | null;
    "bank"?: Array<TornBank> | null;
    "halloween"?: TornHalloween | null;
    "headlines"?: Array<TornHeadline> | null;
    "bounties"?: Array<Bounty> | null;
    "bounties_timestamp"?: Integer | null; /** The minimum amount of time needed before the cache timestamp can change. */
    "bounties_delay"?: Integer | null;
    "gyms"?: Array<TornGym> | null;
    "pokertables"?: Array<TornPokerTable> | null;
    "itemammo"?: Array<TornItemAmmo> | null;
    "itembonuses"?: Array<TornItemBonus> | null;
    "properties"?: Array<{
        "id": PropertyTypeId;
        "name": string;
        "cost": Integer;
        "happy": Integer;
        "upkeep": Integer;
        "modifications": Array<PropertyModificationEnum>;
        "staff": Array<PropertyStaffEnum>;
    }> | null;
    "factionTree"?: Array<TornFactionTree> | null;
    "attacklog"?: {
        "log": Array<AttackLog>;
        "summary": Array<AttackLogSummary>;
    } | null;
    "museum"?: Array<TornMuseumSet> | null;
    "rankedwartemplates"?: TornRankedWarTemplates | null;
    "stocks"?: (TornStockDetailed) | (Array<TornStock>) | null;
    "territory"?: Array<TornTerritory> | null;
    "itemmods"?: Array<TornItemMods> | null;
    "selections"?: Array<TornSelectionName> | null;
    "timestamp"?: Integer | null;
};
export type GetTornSubcrimesCrimeIdParameter = TornCrimeId;
export type GetTornSubcrimesTimestampParameter = (Integer) | (string);
export type GetTornSubcrimesCommentParameter = string;
export type GetTornSubcrimesParams = {
    "crimeId": TornCrimeId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornSubcrimesResponse = TornSubcrimesResponse;
export type GetTornEliminationTeamIdParameter = EliminationTeamId;
export type GetTornEliminationTeamLimitParameter = Integer;
export type GetTornEliminationTeamOffsetParameter = Integer;
export type GetTornEliminationTeamTimestampParameter = (Integer) | (string);
export type GetTornEliminationTeamCommentParameter = string;
export type GetTornEliminationTeamParams = {
    "id": EliminationTeamId;
    "limit"?: Integer | null;
    "offset"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornEliminationTeamResponse = TornEliminationTeamPlayersResponse;
export type GetTornHonorsSpecificIdsParameter = Array<HonorId>;
export type GetTornHonorsSpecificTimestampParameter = (Integer) | (string);
export type GetTornHonorsSpecificCommentParameter = string;
export type GetTornHonorsSpecificParams = {
    "ids": Array<HonorId>;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornHonorsSpecificResponse = TornHonorsResponse;
export type GetTornItemBonusesSpecificIdsParameter = Array<ItemBonusId>;
export type GetTornItemBonusesSpecificTimestampParameter = (Integer) | (string);
export type GetTornItemBonusesSpecificCommentParameter = string;
export type GetTornItemBonusesSpecificParams = {
    "ids": Array<ItemBonusId>;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornItemBonusesSpecificResponse = TornItemBonusesResponse;
export type GetTornItemDetailsIdsParameter = Array<ItemUid>;
export type GetTornItemDetailsTimestampParameter = (Integer) | (string);
export type GetTornItemDetailsCommentParameter = string;
export type GetTornItemDetailsParams = {
    "ids": Array<ItemUid>;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornItemDetailsResponse = TornItemDetailsResponse;
export type GetTornItemsSpecificIdsParameter = Array<ItemId>;
export type GetTornItemsSpecificSortParameter = "DESC" | "ASC" | (string & {});
export type GetTornItemsSpecificTimestampParameter = (Integer) | (string);
export type GetTornItemsSpecificCommentParameter = string;
export type GetTornItemsSpecificParams = {
    "ids": Array<ItemId>;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornItemsSpecificResponse = TornItemsResponse;
export type GetTornItemStatsIdsParameter = Array<ItemUid>;
export type GetTornItemStatsTimestampParameter = (Integer) | (string);
export type GetTornItemStatsCommentParameter = string;
export type GetTornItemStatsParams = {
    "ids": Array<ItemUid>;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornItemStatsResponse = TornItemStatsResponse;
export type GetTornMedalsSpecificIdsParameter = Array<MedalId>;
export type GetTornMedalsSpecificTimestampParameter = (Integer) | (string);
export type GetTornMedalsSpecificCommentParameter = string;
export type GetTornMedalsSpecificParams = {
    "ids": Array<MedalId>;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornMedalsSpecificResponse = TornMedalsResponse;
export type GetTornLogTypesSpecificLogCategoryIdParameter = LogCategoryId;
export type GetTornLogTypesSpecificTimestampParameter = (Integer) | (string);
export type GetTornLogTypesSpecificCommentParameter = string;
export type GetTornLogTypesSpecificParams = {
    "logCategoryId": LogCategoryId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornLogTypesSpecificResponse = TornLogTypesResponse;
export type GetTornCityShopSpecificShopIdParameter = CityShopId;
export type GetTornCityShopSpecificTimestampParameter = (Integer) | (string);
export type GetTornCityShopSpecificCommentParameter = string;
export type GetTornCityShopSpecificParams = {
    "shopId": CityShopId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornCityShopSpecificResponse = TornCityShopsResponse;
export type GetSpecificTornStockStockIdParameter = StockId;
export type GetSpecificTornStockCatParameter = TornStockChartCategoryEnum;
export type GetSpecificTornStockTimestampParameter = (Integer) | (string);
export type GetSpecificTornStockCommentParameter = string;
export type GetSpecificTornStockParams = {
    "stockId": StockId;
    "cat"?: TornStockChartCategoryEnum | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetSpecificTornStockResponse = TornStockDetailedResponse;
export type GetTornCompaniesSpecificTypeIdParameter = CompanyTypeId;
export type GetTornCompaniesSpecificTimestampParameter = (Integer) | (string);
export type GetTornCompaniesSpecificCommentParameter = string;
export type GetTornCompaniesSpecificParams = {
    "typeId": CompanyTypeId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornCompaniesSpecificResponse = TornCompaniesResponse;
export type GetTornAttackLogLogParameter = AttackCode;
export type GetTornAttackLogOffsetParameter = Integer;
export type GetTornAttackLogSortParameter = "DESC" | "ASC" | (string & {});
export type GetTornAttackLogStriptagsParameter = "true" | "false" | (string & {});
export type GetTornAttackLogTimestampParameter = (Integer) | (string);
export type GetTornAttackLogCommentParameter = string;
export type GetTornAttackLogParams = {
    "log": AttackCode;
    "offset"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "striptags"?: "true" | "false" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornAttackLogResponse = AttackLogResponse;
export type GetTornBankTimestampParameter = (Integer) | (string);
export type GetTornBankCommentParameter = string;
export type GetTornBankParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornBankResponse = TornBankResponse;
export type GetTornBountiesLimitParameter = Integer;
export type GetTornBountiesOffsetParameter = Integer;
export type GetTornBountiesTimestampParameter = (Integer) | (string);
export type GetTornBountiesCommentParameter = string;
export type GetTornBountiesParams = {
    "limit"?: Integer | null;
    "offset"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornBountiesResponse = TornBountiesResponse;
export type GetTornCalendarTimestampParameter = (Integer) | (string);
export type GetTornCalendarCommentParameter = string;
export type GetTornCalendarParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornCalendarResponse = TornCalendarResponse;
export type GetTornCardsTimestampParameter = (Integer) | (string);
export type GetTornCardsCommentParameter = string;
export type GetTornCardsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornCardsResponse = TornCardsResponse;
export type GetTornCityShopsTimestampParameter = (Integer) | (string);
export type GetTornCityShopsCommentParameter = string;
export type GetTornCityShopsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornCityShopsResponse = TornCityShopsResponse;
export type GetTornCompaniesTimestampParameter = (Integer) | (string);
export type GetTornCompaniesCommentParameter = string;
export type GetTornCompaniesParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornCompaniesResponse = TornCompaniesResponse;
export type GetTornCrimesTimestampParameter = (Integer) | (string);
export type GetTornCrimesCommentParameter = string;
export type GetTornCrimesParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornCrimesResponse = TornCrimesResponse;
export type GetTornEducationTimestampParameter = (Integer) | (string);
export type GetTornEducationCommentParameter = string;
export type GetTornEducationParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornEducationResponse = TornEducationResponse;
export type GetTornEliminationTimestampParameter = (Integer) | (string);
export type GetTornEliminationCommentParameter = string;
export type GetTornEliminationParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornEliminationResponse = TornEliminationTeamsResponse;
export type GetTornFactionHoFLimitParameter = Integer;
export type GetTornFactionHoFOffsetParameter = Integer;
export type GetTornFactionHoFCatParameter = TornFactionHofCategory;
export type GetTornFactionHoFTimestampParameter = (Integer) | (string);
export type GetTornFactionHoFCommentParameter = string;
export type GetTornFactionHoFParams = {
    "limit"?: Integer | null;
    "offset"?: Integer | null;
    "cat": TornFactionHofCategory;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornFactionHoFResponse = TornFactionHofResponse;
export type GetTornFactionTreeTimestampParameter = (Integer) | (string);
export type GetTornFactionTreeCommentParameter = string;
export type GetTornFactionTreeParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornFactionTreeResponse = TornFactionTreeResponse;
export type GetTornGymsTimestampParameter = (Integer) | (string);
export type GetTornGymsCommentParameter = string;
export type GetTornGymsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornGymsResponse = TornGymsResponse;
export type GetTornHalloweenTimestampParameter = (Integer) | (string);
export type GetTornHalloweenCommentParameter = string;
export type GetTornHalloweenParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornHalloweenResponse = TornHalloweenResponse;
export type GetTornHeadlinesStriptagsParameter = "true" | "false" | (string & {});
export type GetTornHeadlinesTimestampParameter = (Integer) | (string);
export type GetTornHeadlinesCommentParameter = string;
export type GetTornHeadlinesParams = {
    "striptags"?: "true" | "false" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornHeadlinesResponse = TornHeadlinesResponse;
export type GetTornHoFLimitParameter = Integer;
export type GetTornHoFOffsetParameter = Integer;
export type GetTornHoFCatParameter = TornHofCategory;
export type GetTornHoFTimestampParameter = (Integer) | (string);
export type GetTornHoFCommentParameter = string;
export type GetTornHoFParams = {
    "limit"?: Integer | null;
    "offset"?: Integer | null;
    "cat": TornHofCategory;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornHoFResponse = TornHofResponse;
export type GetTornHonorsLimitParameter = Integer;
export type GetTornHonorsOffsetParameter = Integer;
export type GetTornHonorsSortParameter = "DESC" | "ASC" | (string & {});
export type GetTornHonorsTimestampParameter = (Integer) | (string);
export type GetTornHonorsCommentParameter = string;
export type GetTornHonorsParams = {
    "limit"?: Integer | null;
    "offset"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornHonorsResponse = TornHonorsResponse;
export type GetTornItemAmmoTimestampParameter = (Integer) | (string);
export type GetTornItemAmmoCommentParameter = string;
export type GetTornItemAmmoParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornItemAmmoResponse = TornItemAmmoResponse;
export type GetTornItemBonusesTimestampParameter = (Integer) | (string);
export type GetTornItemBonusesCommentParameter = string;
export type GetTornItemBonusesParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornItemBonusesResponse = TornItemBonusesResponse;
export type GetTornItemModsTimestampParameter = (Integer) | (string);
export type GetTornItemModsCommentParameter = string;
export type GetTornItemModsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornItemModsResponse = TornItemModsResponse;
export type GetTornItemsCatParameter = TornItemCategory;
export type GetTornItemsSortParameter = "DESC" | "ASC" | (string & {});
export type GetTornItemsTimestampParameter = (Integer) | (string);
export type GetTornItemsCommentParameter = string;
export type GetTornItemsParams = {
    "cat"?: TornItemCategory | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornItemsResponse = TornItemsResponse;
export type GetTornLogCategoriesTimestampParameter = (Integer) | (string);
export type GetTornLogCategoriesCommentParameter = string;
export type GetTornLogCategoriesParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornLogCategoriesResponse = TornLogCategoriesResponse;
export type GetTornLogTypesTimestampParameter = (Integer) | (string);
export type GetTornLogTypesCommentParameter = string;
export type GetTornLogTypesParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornLogTypesResponse = TornLogTypesResponse;
export type GetTornLookupTimestampParameter = (Integer) | (string);
export type GetTornLookupCommentParameter = string;
export type GetTornLookupParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornLookupResponse = TornLookupResponse;
export type GetTornMedalsTimestampParameter = (Integer) | (string);
export type GetTornMedalsCommentParameter = string;
export type GetTornMedalsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornMedalsResponse = TornMedalsResponse;
export type GetTornMeritsTimestampParameter = (Integer) | (string);
export type GetTornMeritsCommentParameter = string;
export type GetTornMeritsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornMeritsResponse = TornMeritsResponse;
export type GetTornMuseumTimestampParameter = (Integer) | (string);
export type GetTornMuseumCommentParameter = string;
export type GetTornMuseumParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornMuseumResponse = TornMuseumResponse;
export type GetTornOrganizedCrimesTimestampParameter = (Integer) | (string);
export type GetTornOrganizedCrimesCommentParameter = string;
export type GetTornOrganizedCrimesParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornOrganizedCrimesResponse = TornOrganizedCrimeResponse;
export type GetTornPokerTablesTimestampParameter = (Integer) | (string);
export type GetTornPokerTablesCommentParameter = string;
export type GetTornPokerTablesParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornPokerTablesResponse = TornPokerTablesResponse;
export type GetTornPropertiesTimestampParameter = (Integer) | (string);
export type GetTornPropertiesCommentParameter = string;
export type GetTornPropertiesParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornPropertiesResponse = TornProperties;
export type GetTornRankedWarTemplatesTimestampParameter = (Integer) | (string);
export type GetTornRankedWarTemplatesCommentParameter = string;
export type GetTornRankedWarTemplatesParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornRankedWarTemplatesResponse = TornRankedWarTemplatesResponse;
export type GetTornRpsTimestampParameter = (Integer) | (string);
export type GetTornRpsCommentParameter = string;
export type GetTornRpsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornRpsResponse = TornRockPaperScissorsResponse;
export type GetTornSearchForCashTimestampParameter = (Integer) | (string);
export type GetTornSearchForCashCommentParameter = string;
export type GetTornSearchForCashParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornSearchForCashResponse = TornSearchForCashResponse;
export type GetTornShopliftingTimestampParameter = (Integer) | (string);
export type GetTornShopliftingCommentParameter = string;
export type GetTornShopliftingParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornShopliftingResponse = TornShopliftingResponse;
export type GetTornCityStatsTimestampParameter = (Integer) | (string);
export type GetTornCityStatsCommentParameter = string;
export type GetTornCityStatsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornCityStatsResponse = TornCityStatsResponse;
export type GetTornStocksTimestampParameter = (Integer) | (string);
export type GetTornStocksCommentParameter = string;
export type GetTornStocksParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornStocksResponse = TornStocksResponse;
export type GetTornTerritoryIdsParameter = Array<FactionTerritoryEnum>;
export type GetTornTerritoryOffsetParameter = Integer;
export type GetTornTerritoryLimitParameter = Integer;
export type GetTornTerritoryTimestampParameter = (Integer) | (string);
export type GetTornTerritoryCommentParameter = string;
export type GetTornTerritoryParams = {
    "ids"?: Array<FactionTerritoryEnum> | null;
    "offset"?: Integer | null;
    "limit"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornTerritoryResponse = TornTerritoriesResponse;
export type GetTornTimestampTimestampParameter = (Integer) | (string);
export type GetTornTimestampCommentParameter = string;
export type GetTornTimestampParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetTornTimestampResponse = TimestampResponse;
export type GetUserGenericSelectionsParameter = Array<UserSelectionName>;
export type GetUserGenericIdParameter = (UserDiscordPathId) | (TornCrimeId) | (TradeId) | (string);
export type GetUserGenericLegacyParameter = Array<UserSelectionName>;
export type GetUserGenericLimitParameter = Integer;
export type GetUserGenericFromParameter = Integer;
export type GetUserGenericToParameter = Integer;
export type GetUserGenericSortParameter = "DESC" | "ASC" | (string & {});
export type GetUserGenericCatParameter = (ReportTypeEnum) | (UserListEnum) | (UserPlayerListsCategoryEnum) | (PersonalStatsCategoryEnum) | (RacingRaceTypeEnum) | (TornInventoryItemType) | (TradeCategoryEnum);
export type GetUserGenericStatParameter = Array<PersonalStatsStatName>;
export type GetUserGenericFiltersParameter = "incoming" | "outgoing" | "ownedByUser" | "ownedBySpouse" | (string & {});
export type GetUserGenericStriptagsParameter = "true" | "false" | (string & {});
export type GetUserGenericOffsetParameter = Integer;
export type GetUserGenericTimestampParameter = (Integer) | (string);
export type GetUserGenericCommentParameter = string;
export type GetUserGenericParams = {
    "selections"?: Array<UserSelectionName> | null;
    "id"?: (UserDiscordPathId) | (TornCrimeId) | (TradeId) | (string) | null;
    "legacy"?: Array<UserSelectionName> | null;
    "limit"?: Integer | null;
    "from"?: Integer | null;
    "to"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "cat"?: (ReportTypeEnum) | (UserListEnum) | (UserPlayerListsCategoryEnum) | (PersonalStatsCategoryEnum) | (RacingRaceTypeEnum) | (TornInventoryItemType) | (TradeCategoryEnum) | null;
    "stat"?: Array<PersonalStatsStatName> | null;
    "filters"?: "incoming" | "outgoing" | "ownedByUser" | "ownedBySpouse" | (string & {}) | null;
    "striptags"?: "true" | "false" | (string & {}) | null;
    "offset"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetUserGenericResponse = {
    "crimes"?: UserCrime | null;
    "weaponexp"?: Array<UserWeaponExp> | null;
    "ammo"?: Array<UserAmmo> | null;
    "discord"?: {
        "discord_id": DiscordId;
        "user_id": UserId;
    } | null;
    "races"?: Array<UserRaceDetails> | null;
    "_metadata"?: {
        "links": RequestLinks;
        "total"?: Integer | null;
    } | null;
    "enlistedcars"?: Array<UserRaceCarDetails> | null;
    "forumPosts"?: Array<ForumPost> | null;
    "forumThreads"?: Array<ForumThreadUserExtended> | null;
    "forumSubscribedThreads"?: Array<ForumSubscribedThread> | null;
    "forumFeed"?: Array<ForumFeed> | null;
    "forumFriends"?: Array<ForumFeed> | null;
    "property"?: UserPropertyDetails | null;
    "reports"?: Array<Report> | null;
    "hof"?: UserHofStats | null;
    "calendar"?: UserCalendar | null;
    "racingrecords"?: Array<{
        "track": {
            "id": RaceTrackId;
            "name": string;
        };
        "records": Array<{
            "car_id": ItemId;
            "car_name": string;
            "lap_time": Integer;
        }>;
    }> | null;
    "education"?: UserEducation | null;
    "stocks"?: Array<UserStock> | null;
    "bounties"?: Array<Bounty> | null;
    "bounties_timestamp"?: Integer | null; /** The minimum amount of time needed before the cache timestamp can change. */
    "bounties_delay"?: Integer | null;
    "jobranks"?: UserJobRanks | null;
    "properties"?: Array<(UserPropertyBasicDetails) | (UserPropertyDetailsExtended) | (UserPropertyDetailsExtendedRented) | (UserPropertyDetailsExtendedForRent) | (UserPropertyDetailsExtendedForSale)> | null;
    "profile"?: (UserBasic) | ({
        "id": UserId;
        "name": string;
        "level": Integer;
        "rank": (UserRankEnum) | (string);
        "title": (UserTitleEnum) | (string);
        "donator_status": (UserDonatorStatusEnum) | (null); /** Age in days. */
        "age": Integer;
        "signed_up": Integer;
        "faction_id": (FactionId) | (null);
        "honor_id": HonorId; /** This field is shown only for 'Limited' or 'Full' access keys and only for the key owner, otherwise, the status is 'Unknown'. */
        "revive_setting": ReviveSetting;
        "property": {
            "id": PropertyId;
            "name": string;
        };
        "image": (string) | (null);
        "gender": UserGenderEnum;
        "revivable": boolean;
        "role": UserRoleEnum;
        "status": UserStatus;
        "spouse": (ProfileSpouse) | (null);
        "awards": Integer;
        "friends": Integer;
        "enemies": Integer;
        "forum_posts": Integer;
        "karma": Integer;
        "last_action": UserLastAction;
        "life": {
            "current": Integer;
            "maximum": Integer;
        };
    }) | null;
    "revives"?: (Array<Revive>) | (Array<ReviveSimplified>) | null;
    "honors"?: (Array<UserHonor>) | (Array<UserHonorDetailed>) | null;
    "medals"?: (Array<UserMedal>) | (Array<UserMedalDetailed>) | null;
    "merits"?: UserMerits | null;
    "job"?: (UserJob) | (UserCompany) | (null) | null;
    "faction"?: (UserFaction) | (null) | null;
    "competition"?: (UserCompetitionHalloween) | (UserCompetitionEasterEggs) | (UserCompetitionRps) | (UserCompetitionElimination) | null;
    "icons"?: (Array<UserIconPrivate>) | (Array<UserIconPublic>) | null;
    "itemmarket"?: Array<UserItemMarketListing> | null;
    "list"?: Array<UserList> | null;
    "playerlists"?: Array<UserPlayerList> | null;
    "equipment"?: Array<UserEquipment> | null;
    "clothing"?: Array<UserClothing> | null;
    "missions"?: {
        "credits": Integer;
        "givers": Array<{
            "id": UserId;
            "name": string;
            "contracts": Array<{
                "title": string;
                "difficulty": MissionDifficultyEnum;
                "status": MissionStatusEnum;
                "created_at": Integer; /** Null if the status is 'Available'. */
                "started_at": (Integer) | (null); /** Null if the status is not 'Accepted'. */
                "expires_at": (Integer) | (null); /** Null if the status is not 'Failed' or 'Completed'. */
                "completed_at": (Integer) | (null); /** Null if the status is not 'Completed'. */
                "rewards": ({
                    "money": Integer;
                    "credits": Integer;
                }) | (null);
            }>;
        }>;
        "rewards": Array<{
            "type": (MissionRewardUpgrade) | (string); /** The response depends on the 'type' value. */
            "details": (MissionRewardDetailsAmmo) | (MissionRewardDetailsUpgrade) | (MissionRewardDetailsItem);
            "amount": Integer;
            "cost": Integer;
            "expires_at": Integer;
        }>;
    } | null;
    "organizedCrime"?: (FactionCrime) | (UserOrganizedCrimeError) | (null) | null;
    "itemmods"?: Array<UserItemMod> | null;
    "attacks"?: (Array<Attack>) | (Array<AttackSimplified>) | null;
    "bars"?: UserBars | null; /** Null if the user has not withdrawn blood yet. */
    "bloodtype"?: (UserBloodType) | (null) | null;
    "cooldowns"?: {
        "drug": Integer;
        "medical": Integer;
        "booster": Integer;
    } | null;
    "notifications"?: {
        "messages": Integer;
        "events": Integer;
        "awards": Integer;
        "competition": Integer;
    } | null;
    "perks"?: {
        "faction": Array<string>;
        "job": Array<string>;
        "property": Array<string>;
        "education": Array<string>;
        "enhancer": Array<string>;
        "book": Array<string>;
        "stock": Array<string>;
        "merit": Array<string>;
    } | null;
    "referrals"?: Array<UserReferral> | null;
    "refills"?: {
        "energy": boolean;
        "nerve": boolean;
        "token": boolean;
        "special_count": Integer;
    } | null;
    "travel"?: {
        "destination": CountryEnum; /** Null if the player has never flown before. */
        "method": (UserFlyMethodEnum) | (null); /** Null if the player has never flown before. */
        "departed_at": (Integer) | (null); /** Null if the player has never flown before. */
        "arrival_at": (Integer) | (null); /** Time left in seconds. */
        "time_left": Integer;
    } | null;
    "travelinventory"?: UserTravelInventory | null; /** Null if the player is currently not programming a virus. */
    "virus"?: (UserVirus) | (null) | null;
    "casino"?: {
        "tokens": Integer;
        "streak": Integer;
    } | null;
    "halloween"?: UserHalloween | null;
    "networth"?: {
        "money": {
            "pending": Integer;
            "wallet": Integer;
            "vault": Integer;
            "bookie": Integer;
            "city_bank": Integer;
            "cayman_bank": Integer;
            "piggy_bank": Integer;
            "loans": Integer;
            "unpaid_fees": Integer;
        };
        "items": {
            "inventory": Integer;
            "display_case": Integer;
            "bazaar": Integer;
            "trades": Integer;
            "item_market": Integer;
            "auction_house": Integer;
            "enlisted_cars": Integer;
        };
        "assets": {
            "property": Integer;
            "stock_market": Integer;
            "company": Integer;
        };
        "points": Integer;
        "total": Integer;
        "timestamp": Integer;
    } | null;
    "money"?: {
        "points": Integer;
        "wallet": Integer;
        "company": Integer;
        "vault": Integer;
        "cayman_bank": Integer;
        "city_bank": ({
            "amount": Integer;
            "profit": Integer; /** Initial duration in days. */
            "duration": Integer;
            "interest_rate": number;
            "until": Integer;
            "invested_at": Integer;
        }) | (null);
        "faction": ({
            "money": Integer;
            "points": Integer;
        }) | (null);
        "daily_networth": Integer;
    } | null;
    "jobpoints"?: {
        "jobs": {
            "army": Integer;
            "casino": Integer;
            "education": Integer;
            "grocer": Integer;
            "law": Integer;
            "medical": Integer;
        };
        "companies": Array<UserCompanyPoints>;
    } | null;
    "workstats"?: {
        "endurance": Integer;
        "intelligence": Integer;
        "manual_labor": Integer;
        "total": Integer;
    } | null;
    "skills"?: Array<UserSkillDetail> | null;
    "battlestats"?: {
        "strength": UserBattleStatDetail;
        "defense": UserBattleStatDetail;
        "speed": UserBattleStatDetail;
        "dexterity": UserBattleStatDetail;
        "total": Integer;
    } | null;
    "gym"?: {
        "id": GymId;
        "name": string;
        "unlocked_gyms": Array<UserUnlockedGym>;
    } | null;
    "trade"?: UserTradeDetailed | null;
    "trades"?: Array<UserTrade> | null;
    "events"?: Array<UserEvent> | null;
    "messages"?: Array<UserMessage> | null;
    "inventory"?: UserInventory | null;
    "bazaar"?: UserBazaar | null;
    "display"?: UserDisplay | null;
    "auctionhouse"?: Array<UserAuctionHouseListing> | null;
    "criminalrecord"?: (UserCriminalRecordV2) | (UserCriminalRecordV1) | null;
    "selections"?: Array<UserSelectionName> | null;
    "timestamp"?: Integer | null;
};
export type GetMyCrimesCrimeIdParameter = TornCrimeId;
export type GetMyCrimesTimestampParameter = (Integer) | (string);
export type GetMyCrimesCommentParameter = string;
export type GetMyCrimesParams = {
    "crimeId": TornCrimeId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyCrimesResponse = UserCrimesResponse;
export type GetUserBasicInformationIdParameter = UserDiscordPathId;
export type GetUserBasicInformationStriptagsParameter = "true" | "false" | (string & {});
export type GetUserBasicInformationTimestampParameter = (Integer) | (string);
export type GetUserBasicInformationCommentParameter = string;
export type GetUserBasicInformationParams = {
    "id": UserDiscordPathId;
    "striptags"?: "true" | "false" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetUserBasicInformationResponse = UserBasicResponse;
export type GetUserBountiesIdParameter = UserDiscordPathId;
export type GetUserBountiesTimestampParameter = (Integer) | (string);
export type GetUserBountiesCommentParameter = string;
export type GetUserBountiesParams = {
    "id": UserDiscordPathId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetUserBountiesResponse = UserBountiesResponse;
export type GetUserCompetitionInfoIdParameter = UserDiscordPathId;
export type GetUserCompetitionInfoTimestampParameter = (Integer) | (string);
export type GetUserCompetitionInfoCommentParameter = string;
export type GetUserCompetitionInfoParams = {
    "id": UserDiscordPathId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetUserCompetitionInfoResponse = UserCompetitionResponse;
export type GetUserCriminalRecordIdParameter = UserDiscordPathId;
export type GetUserCriminalRecordTimestampParameter = (Integer) | (string);
export type GetUserCriminalRecordCommentParameter = string;
export type GetUserCriminalRecordParams = {
    "id": UserDiscordPathId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetUserCriminalRecordResponse = UserCriminalRecordResponse;
export type GetUserDiscordIdParameter = UserDiscordPathId;
export type GetUserDiscordTimestampParameter = (Integer) | (string);
export type GetUserDiscordCommentParameter = string;
export type GetUserDiscordParams = {
    "id": UserDiscordPathId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetUserDiscordResponse = UserDiscordResponse;
export type GetUserDisplayCaseIdParameter = UserDiscordPathId;
export type GetUserDisplayCaseCatParameter = UserItemsCategory;
export type GetUserDisplayCaseOffsetParameter = Integer;
export type GetUserDisplayCaseLimitParameter = Integer;
export type GetUserDisplayCaseSortParameter = "DESC" | "ASC" | (string & {});
export type GetUserDisplayCaseTimestampParameter = (Integer) | (string);
export type GetUserDisplayCaseCommentParameter = string;
export type GetUserDisplayCaseParams = {
    "id": UserDiscordPathId;
    "cat"?: UserItemsCategory | null;
    "offset"?: Integer | null;
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetUserDisplayCaseResponse = UserDisplayResponse;
export type GetUserFactionIdParameter = UserDiscordPathId;
export type GetUserFactionTimestampParameter = (Integer) | (string);
export type GetUserFactionCommentParameter = string;
export type GetUserFactionParams = {
    "id": UserDiscordPathId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetUserFactionResponse = UserFactionResponse;
export type GetUserForumPostsStriptagsParameter = "true" | "false" | (string & {});
export type GetUserForumPostsIdParameter = UserDiscordPathId;
export type GetUserForumPostsLimitParameter = Integer;
export type GetUserForumPostsSortParameter = "DESC" | "ASC" | (string & {});
export type GetUserForumPostsFromParameter = Integer;
export type GetUserForumPostsToParameter = Integer;
export type GetUserForumPostsTimestampParameter = (Integer) | (string);
export type GetUserForumPostsCommentParameter = string;
export type GetUserForumPostsParams = {
    "striptags"?: "true" | "false" | (string & {}) | null;
    "id": UserDiscordPathId;
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "from"?: Integer | null;
    "to"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetUserForumPostsResponse = UserForumPostsResponse;
export type GetUserForumThreadsIdParameter = UserDiscordPathId;
export type GetUserForumThreadsLimitParameter = Integer;
export type GetUserForumThreadsSortParameter = "DESC" | "ASC" | (string & {});
export type GetUserForumThreadsFromParameter = Integer;
export type GetUserForumThreadsToParameter = Integer;
export type GetUserForumThreadsTimestampParameter = (Integer) | (string);
export type GetUserForumThreadsCommentParameter = string;
export type GetUserForumThreadsParams = {
    "id": UserDiscordPathId;
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "from"?: Integer | null;
    "to"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetUserForumThreadsResponse = UserForumThreadsResponse;
export type GetUserHoFIdParameter = UserDiscordPathId;
export type GetUserHoFTimestampParameter = (Integer) | (string);
export type GetUserHoFCommentParameter = string;
export type GetUserHoFParams = {
    "id": UserDiscordPathId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetUserHoFResponse = UserHofResponse;
export type GetUserIconsIdParameter = UserDiscordPathId;
export type GetUserIconsTimestampParameter = (Integer) | (string);
export type GetUserIconsCommentParameter = string;
export type GetUserIconsParams = {
    "id": UserDiscordPathId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetUserIconsResponse = UserIconsResponse;
export type GetUserJobIdParameter = UserDiscordPathId;
export type GetUserJobTimestampParameter = (Integer) | (string);
export type GetUserJobCommentParameter = string;
export type GetUserJobParams = {
    "id": UserDiscordPathId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetUserJobResponse = UserJobResponse;
export type GetUserMedalsIdParameter = UserDiscordPathId;
export type GetUserMedalsTimestampParameter = (Integer) | (string);
export type GetUserMedalsCommentParameter = string;
export type GetUserMedalsParams = {
    "id": UserDiscordPathId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetUserMedalsResponse = UserMedalsResponse;
export type GetUserPersonalStatsIdParameter = UserDiscordPathId;
export type GetUserPersonalStatsCatParameter = PersonalStatsCategoryEnum;
export type GetUserPersonalStatsStatParameter = Array<PersonalStatsStatName>;
export type GetUserPersonalStatsTimestampParameter = Integer;
export type GetUserPersonalStatsCommentParameter = string;
export type GetUserPersonalStatsParams = {
    "id": UserDiscordPathId;
    "cat"?: PersonalStatsCategoryEnum | null;
    "stat"?: Array<PersonalStatsStatName> | null;
    "timestamp"?: Integer | null;
    "comment"?: string | null;
};
export type GetUserPersonalStatsResponse = UserPersonalStatsResponse;
export type GetUserProfileIdParameter = UserDiscordPathId;
export type GetUserProfileStriptagsParameter = "true" | "false" | (string & {});
export type GetUserProfileTimestampParameter = (Integer) | (string);
export type GetUserProfileCommentParameter = string;
export type GetUserProfileParams = {
    "id": UserDiscordPathId;
    "striptags"?: "true" | "false" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetUserProfileResponse = UserProfileResponse;
export type GetUserPropertiesIdParameter = UserDiscordPathId;
export type GetUserPropertiesFiltersParameter = "ownedByUser" | "ownedBySpouse" | (string & {});
export type GetUserPropertiesOffsetParameter = Integer;
export type GetUserPropertiesLimitParameter = Integer;
export type GetUserPropertiesTimestampParameter = (Integer) | (string);
export type GetUserPropertiesCommentParameter = string;
export type GetUserPropertiesParams = {
    "id": UserDiscordPathId;
    "filters"?: "ownedByUser" | "ownedBySpouse" | (string & {}) | null;
    "offset"?: Integer | null;
    "limit"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetUserPropertiesResponse = UserPropertiesResponse;
export type GetUserPropertyIdParameter = UserDiscordPathId;
export type GetUserPropertyTimestampParameter = (Integer) | (string);
export type GetUserPropertyCommentParameter = string;
export type GetUserPropertyParams = {
    "id": UserDiscordPathId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetUserPropertyResponse = UserPropertyResponse;
export type GetMyDetailedTradeTradeIdParameter = TradeId;
export type GetMyDetailedTradeTimestampParameter = (Integer) | (string);
export type GetMyDetailedTradeCommentParameter = string;
export type GetMyDetailedTradeParams = {
    "tradeId": TradeId;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyDetailedTradeResponse = UserTradeResponse;
export type GetMyAmmoTimestampParameter = (Integer) | (string);
export type GetMyAmmoCommentParameter = string;
export type GetMyAmmoParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyAmmoResponse = UserAmmoResponse;
export type GetMyAttacksFiltersParameter = Array<ApiFiltersAttacksRevivesEnum>;
export type GetMyAttacksSortbyParameter = "timestamp" | "id" | (string & {});
export type GetMyAttacksLimitParameter = Integer;
export type GetMyAttacksSortParameter = "DESC" | "ASC" | (string & {});
export type GetMyAttacksToParameter = Integer;
export type GetMyAttacksFromParameter = Integer;
export type GetMyAttacksTimestampParameter = (Integer) | (string);
export type GetMyAttacksCommentParameter = string;
export type GetMyAttacksParams = {
    "filters"?: Array<ApiFiltersAttacksRevivesEnum> | null;
    "sortby"?: "timestamp" | "id" | (string & {}) | null;
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "to"?: Integer | null;
    "from"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyAttacksResponse = AttacksResponse;
export type GetMyAttacksSimplifiedFiltersParameter = Array<ApiFiltersAttacksRevivesEnum>;
export type GetMyAttacksSimplifiedSortbyParameter = "timestamp" | "id" | (string & {});
export type GetMyAttacksSimplifiedLimitParameter = Integer;
export type GetMyAttacksSimplifiedSortParameter = "DESC" | "ASC" | (string & {});
export type GetMyAttacksSimplifiedToParameter = Integer;
export type GetMyAttacksSimplifiedFromParameter = Integer;
export type GetMyAttacksSimplifiedTimestampParameter = (Integer) | (string);
export type GetMyAttacksSimplifiedCommentParameter = string;
export type GetMyAttacksSimplifiedParams = {
    "filters"?: Array<ApiFiltersAttacksRevivesEnum> | null;
    "sortby"?: "timestamp" | "id" | (string & {}) | null;
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "to"?: Integer | null;
    "from"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyAttacksSimplifiedResponse = AttacksFullResponse;
export type GetMyAuctionHouseListingsCatParameter = UserAuctionHouseCategory;
export type GetMyAuctionHouseListingsLimitParameter = Integer;
export type GetMyAuctionHouseListingsSortParameter = "DESC" | "ASC" | (string & {});
export type GetMyAuctionHouseListingsFromParameter = Integer;
export type GetMyAuctionHouseListingsToParameter = Integer;
export type GetMyAuctionHouseListingsTimestampParameter = (Integer) | (string);
export type GetMyAuctionHouseListingsCommentParameter = string;
export type GetMyAuctionHouseListingsParams = {
    "cat"?: UserAuctionHouseCategory | null;
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "from"?: Integer | null;
    "to"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyAuctionHouseListingsResponse = UserAuctionHouseResponse;
export type GetMyBarsTimestampParameter = (Integer) | (string);
export type GetMyBarsCommentParameter = string;
export type GetMyBarsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyBarsResponse = UserBarsResponse;
export type GetMyBasicInformationStriptagsParameter = "true" | "false" | (string & {});
export type GetMyBasicInformationTimestampParameter = (Integer) | (string);
export type GetMyBasicInformationCommentParameter = string;
export type GetMyBasicInformationParams = {
    "striptags"?: "true" | "false" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyBasicInformationResponse = UserBasicResponse;
export type GetMyBattlestatsTimestampParameter = (Integer) | (string);
export type GetMyBattlestatsCommentParameter = string;
export type GetMyBattlestatsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyBattlestatsResponse = UserBattleStatsResponse;
export type GetMyBazaarCatParameter = UserItemsCategory;
export type GetMyBazaarOffsetParameter = Integer;
export type GetMyBazaarLimitParameter = Integer;
export type GetMyBazaarSortParameter = "DESC" | "ASC" | (string & {});
export type GetMyBazaarTimestampParameter = (Integer) | (string);
export type GetMyBazaarCommentParameter = string;
export type GetMyBazaarParams = {
    "cat"?: UserItemsCategory | null;
    "offset"?: Integer | null;
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyBazaarResponse = UserBazaarResponse;
export type GetMyBloodTypeTimestampParameter = (Integer) | (string);
export type GetMyBloodTypeCommentParameter = string;
export type GetMyBloodTypeParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyBloodTypeResponse = UserBloodTypeResponse;
export type GetMyBountiesTimestampParameter = (Integer) | (string);
export type GetMyBountiesCommentParameter = string;
export type GetMyBountiesParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyBountiesResponse = UserBountiesResponse;
export type GetMyCalendarTimeTimestampParameter = (Integer) | (string);
export type GetMyCalendarTimeCommentParameter = string;
export type GetMyCalendarTimeParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyCalendarTimeResponse = UserCalendarResponse;
export type GetMyCasinoStreakTimestampParameter = (Integer) | (string);
export type GetMyCasinoStreakCommentParameter = string;
export type GetMyCasinoStreakParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyCasinoStreakResponse = UserCasinoResponse;
export type GetMyCompetitionInfoTimestampParameter = (Integer) | (string);
export type GetMyCompetitionInfoCommentParameter = string;
export type GetMyCompetitionInfoParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyCompetitionInfoResponse = UserCompetitionResponse;
export type GetMyCooldownsTimestampParameter = (Integer) | (string);
export type GetMyCooldownsCommentParameter = string;
export type GetMyCooldownsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyCooldownsResponse = UserCooldownsResponse;
export type GetMyCriminalRecordTimestampParameter = (Integer) | (string);
export type GetMyCriminalRecordCommentParameter = string;
export type GetMyCriminalRecordParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyCriminalRecordResponse = UserCriminalRecordResponse;
export type GetMyDiscordTimestampParameter = (Integer) | (string);
export type GetMyDiscordCommentParameter = string;
export type GetMyDiscordParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyDiscordResponse = UserDiscordResponse;
export type GetMyDisplayCaseCatParameter = UserItemsCategory;
export type GetMyDisplayCaseOffsetParameter = Integer;
export type GetMyDisplayCaseLimitParameter = Integer;
export type GetMyDisplayCaseSortParameter = "DESC" | "ASC" | (string & {});
export type GetMyDisplayCaseTimestampParameter = (Integer) | (string);
export type GetMyDisplayCaseCommentParameter = string;
export type GetMyDisplayCaseParams = {
    "cat"?: UserItemsCategory | null;
    "offset"?: Integer | null;
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyDisplayCaseResponse = UserDisplayResponse;
export type GetMyEducationTimestampParameter = (Integer) | (string);
export type GetMyEducationCommentParameter = string;
export type GetMyEducationParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyEducationResponse = UserEducationResponse;
export type GetMyEnlistedCarsTimestampParameter = (Integer) | (string);
export type GetMyEnlistedCarsCommentParameter = string;
export type GetMyEnlistedCarsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyEnlistedCarsResponse = UserEnlistedCarsResponse;
export type GetMyEquipmentTimestampParameter = (Integer) | (string);
export type GetMyEquipmentCommentParameter = string;
export type GetMyEquipmentParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyEquipmentResponse = UserEquipmentResponse;
export type GetMyEventsStriptagsParameter = "true" | "false" | (string & {});
export type GetMyEventsLimitParameter = Integer;
export type GetMyEventsFromParameter = Integer;
export type GetMyEventsToParameter = Integer;
export type GetMyEventsTimestampParameter = (Integer) | (string);
export type GetMyEventsCommentParameter = string;
export type GetMyEventsParams = {
    "striptags"?: "true" | "false" | (string & {}) | null;
    "limit"?: Integer | null;
    "from"?: Integer | null;
    "to"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyEventsResponse = UserEventsResponse;
export type GetMyFactionTimestampParameter = (Integer) | (string);
export type GetMyFactionCommentParameter = string;
export type GetMyFactionParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyFactionResponse = UserFactionResponse;
export type GetMyForumFeedTimestampParameter = (Integer) | (string);
export type GetMyForumFeedCommentParameter = string;
export type GetMyForumFeedParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyForumFeedResponse = UserForumFeedResponse;
export type GetMyForumFriendsUpdatesTimestampParameter = (Integer) | (string);
export type GetMyForumFriendsUpdatesCommentParameter = string;
export type GetMyForumFriendsUpdatesParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyForumFriendsUpdatesResponse = UserForumFriendsResponse;
export type GetMyForumPostsStriptagsParameter = "true" | "false" | (string & {});
export type GetMyForumPostsLimitParameter = Integer;
export type GetMyForumPostsSortParameter = "DESC" | "ASC" | (string & {});
export type GetMyForumPostsFromParameter = Integer;
export type GetMyForumPostsToParameter = Integer;
export type GetMyForumPostsTimestampParameter = (Integer) | (string);
export type GetMyForumPostsCommentParameter = string;
export type GetMyForumPostsParams = {
    "striptags"?: "true" | "false" | (string & {}) | null;
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "from"?: Integer | null;
    "to"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyForumPostsResponse = UserForumPostsResponse;
export type GetMyForumSubscribedThreadsTimestampParameter = (Integer) | (string);
export type GetMyForumSubscribedThreadsCommentParameter = string;
export type GetMyForumSubscribedThreadsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyForumSubscribedThreadsResponse = UserForumSubscribedThreadsResponse;
export type GetMyForumThreadsLimitParameter = Integer;
export type GetMyForumThreadsSortParameter = "DESC" | "ASC" | (string & {});
export type GetMyForumThreadsFromParameter = Integer;
export type GetMyForumThreadsToParameter = Integer;
export type GetMyForumThreadsTimestampParameter = (Integer) | (string);
export type GetMyForumThreadsCommentParameter = string;
export type GetMyForumThreadsParams = {
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "from"?: Integer | null;
    "to"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyForumThreadsResponse = UserForumThreadsResponse;
export type GetMyGymTimestampParameter = (Integer) | (string);
export type GetMyGymCommentParameter = string;
export type GetMyGymParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyGymResponse = UserGymResponse;
export type GetMyHalloweenTimestampParameter = (Integer) | (string);
export type GetMyHalloweenCommentParameter = string;
export type GetMyHalloweenParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyHalloweenResponse = UserHalloweenResponse;
export type GetMyHoFTimestampParameter = (Integer) | (string);
export type GetMyHoFCommentParameter = string;
export type GetMyHoFParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyHoFResponse = UserHofResponse;
export type GetMyHonorsCatParameter = UserHonorsCategory;
export type GetMyHonorsTimestampParameter = (Integer) | (string);
export type GetMyHonorsCommentParameter = string;
export type GetMyHonorsParams = {
    "cat"?: UserHonorsCategory | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyHonorsResponse = (UserHonorsResponse) | (UserHonorsDetailedResponse);
export type GetMyIconsTimestampParameter = (Integer) | (string);
export type GetMyIconsCommentParameter = string;
export type GetMyIconsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyIconsResponse = UserIconsResponse;
export type GetMyInventoryCatParameter = TornInventoryItemType;
export type GetMyInventoryOffsetParameter = Integer;
export type GetMyInventoryLimitParameter = Integer;
export type GetMyInventoryTimestampParameter = (Integer) | (string);
export type GetMyInventoryCommentParameter = string;
export type GetMyInventoryParams = {
    "cat": TornInventoryItemType;
    "offset"?: Integer | null;
    "limit"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyInventoryResponse = UserInventoryResponse;
export type GetMyItemMarketListingsOffsetParameter = Integer;
export type GetMyItemMarketListingsTimestampParameter = (Integer) | (string);
export type GetMyItemMarketListingsCommentParameter = string;
export type GetMyItemMarketListingsParams = {
    "offset"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyItemMarketListingsResponse = UserItemMarketResponse;
export type GetMyItemModsInformationTimestampParameter = (Integer) | (string);
export type GetMyItemModsInformationCommentParameter = string;
export type GetMyItemModsInformationParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyItemModsInformationResponse = UserItemModsResponse;
export type GetMyJobTimestampParameter = (Integer) | (string);
export type GetMyJobCommentParameter = string;
export type GetMyJobParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyJobResponse = UserJobResponse;
export type GetMyJobPointsTimestampParameter = (Integer) | (string);
export type GetMyJobPointsCommentParameter = string;
export type GetMyJobPointsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyJobPointsResponse = UserJobPointsResponse;
export type GetMyJobRanksTimestampParameter = (Integer) | (string);
export type GetMyJobRanksCommentParameter = string;
export type GetMyJobRanksParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyJobRanksResponse = UserJobRanksResponse;
export type GetMyContactsListCatParameter = UserListEnum;
export type GetMyContactsListStriptagsParameter = "true" | "false" | (string & {});
export type GetMyContactsListLimitParameter = Integer;
export type GetMyContactsListOffsetParameter = Integer;
export type GetMyContactsListSortParameter = "DESC" | "ASC" | (string & {});
export type GetMyContactsListTimestampParameter = (Integer) | (string);
export type GetMyContactsListCommentParameter = string;
export type GetMyContactsListParams = {
    "cat": UserListEnum;
    "striptags"?: "true" | "false" | (string & {}) | null;
    "limit"?: Integer | null;
    "offset"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyContactsListResponse = UserListResponse;
export type GetMyLogsLogParameter = Array<LogId>;
export type GetMyLogsCatParameter = LogCategoryId;
export type GetMyLogsTargetParameter = UserId;
export type GetMyLogsLimitParameter = Integer;
export type GetMyLogsToParameter = Integer;
export type GetMyLogsFromParameter = Integer;
export type GetMyLogsTimestampParameter = (Integer) | (string);
export type GetMyLogsNanostampParameter = string;
export type GetMyLogsCommentParameter = string;
export type GetMyLogsParams = {
    "log"?: Array<LogId> | null;
    "cat"?: LogCategoryId | null;
    "target"?: UserId | null;
    "limit"?: Integer | null;
    "to"?: Integer | null;
    "from"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "nanostamp"?: string | null;
    "comment"?: string | null;
};
export type GetMyLogsResponse = UserLogsResponse;
export type GetUserLookupTimestampParameter = (Integer) | (string);
export type GetUserLookupCommentParameter = string;
export type GetUserLookupParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetUserLookupResponse = UserLookupResponse;
export type GetMyMedalsCatParameter = UserMedalsCategory;
export type GetMyMedalsTimestampParameter = (Integer) | (string);
export type GetMyMedalsCommentParameter = string;
export type GetMyMedalsParams = {
    "cat"?: UserMedalsCategory | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyMedalsResponse = (UserMedalsResponse) | (UserMedalsDetailedResponse);
export type GetMyMeritsTimestampParameter = (Integer) | (string);
export type GetMyMeritsCommentParameter = string;
export type GetMyMeritsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyMeritsResponse = UserMeritsResponse;
export type GetMyMessagesLimitParameter = Integer;
export type GetMyMessagesFromParameter = Integer;
export type GetMyMessagesToParameter = Integer;
export type GetMyMessagesSortParameter = "DESC" | "ASC" | (string & {});
export type GetMyMessagesTimestampParameter = (Integer) | (string);
export type GetMyMessagesCommentParameter = string;
export type GetMyMessagesParams = {
    "limit"?: Integer | null;
    "from"?: Integer | null;
    "to"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyMessagesResponse = UserMessagesResponse;
export type GetMyMissionsTimestampParameter = (Integer) | (string);
export type GetMyMissionsCommentParameter = string;
export type GetMyMissionsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyMissionsResponse = UserMissionsResponse;
export type GetMyMoneyTimestampParameter = (Integer) | (string);
export type GetMyMoneyCommentParameter = string;
export type GetMyMoneyParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyMoneyResponse = UserMoneyResponse;
export type GetMyNetworthTimestampParameter = (Integer) | (string);
export type GetMyNetworthCommentParameter = string;
export type GetMyNetworthParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyNetworthResponse = UserNetworthResponse;
export type GetMyNewEventsStriptagsParameter = "true" | "false" | (string & {});
export type GetMyNewEventsTimestampParameter = (Integer) | (string);
export type GetMyNewEventsCommentParameter = string;
export type GetMyNewEventsParams = {
    "striptags"?: "true" | "false" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyNewEventsResponse = UserNewEventsResponse;
export type GetMyNewMessagesTimestampParameter = (Integer) | (string);
export type GetMyNewMessagesCommentParameter = string;
export type GetMyNewMessagesParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyNewMessagesResponse = UserNewMessagesResponse;
export type GetMyNotificationsTimestampParameter = (Integer) | (string);
export type GetMyNotificationsCommentParameter = string;
export type GetMyNotificationsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyNotificationsResponse = UserNotificationsResponse;
export type GetMyOrganizedCrimeTimestampParameter = (Integer) | (string);
export type GetMyOrganizedCrimeCommentParameter = string;
export type GetMyOrganizedCrimeParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyOrganizedCrimeResponse = UserOrganizedCrimeResponse;
export type GetMyAvailableOrganizedCrimesTimestampParameter = (Integer) | (string);
export type GetMyAvailableOrganizedCrimesCommentParameter = string;
export type GetMyAvailableOrganizedCrimesParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyAvailableOrganizedCrimesResponse = UserOrganizedCrimesResponse;
export type GetMyPerksTimestampParameter = (Integer) | (string);
export type GetMyPerksCommentParameter = string;
export type GetMyPerksParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyPerksResponse = UserPerksResponse;
export type GetMyPersonalStatsCatParameter = PersonalStatsCategoryEnum;
export type GetMyPersonalStatsStatParameter = Array<PersonalStatsStatName>;
export type GetMyPersonalStatsTimestampParameter = Integer;
export type GetMyPersonalStatsCommentParameter = string;
export type GetMyPersonalStatsParams = {
    "cat"?: PersonalStatsCategoryEnum | null;
    "stat"?: Array<PersonalStatsStatName> | null;
    "timestamp"?: Integer | null;
    "comment"?: string | null;
};
export type GetMyPersonalStatsResponse = UserPersonalStatsResponse;
export type GetMyPlayerListsCatParameter = UserPlayerListsCategoryEnum;
export type GetMyPlayerListsStriptagsParameter = "true" | "false" | (string & {});
export type GetMyPlayerListsLimitParameter = Integer;
export type GetMyPlayerListsOffsetParameter = Integer;
export type GetMyPlayerListsSortParameter = "DESC" | "ASC" | (string & {});
export type GetMyPlayerListsTimestampParameter = (Integer) | (string);
export type GetMyPlayerListsCommentParameter = string;
export type GetMyPlayerListsParams = {
    "cat": UserPlayerListsCategoryEnum;
    "striptags"?: "true" | "false" | (string & {}) | null;
    "limit"?: Integer | null;
    "offset"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyPlayerListsResponse = UserPlayerListsResponse;
export type GetMyProfileStriptagsParameter = "true" | "false" | (string & {});
export type GetMyProfileTimestampParameter = (Integer) | (string);
export type GetMyProfileCommentParameter = string;
export type GetMyProfileParams = {
    "striptags"?: "true" | "false" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyProfileResponse = UserProfileResponse;
export type GetMyPropertiesFiltersParameter = "ownedByUser" | "ownedBySpouse" | (string & {});
export type GetMyPropertiesOffsetParameter = Integer;
export type GetMyPropertiesLimitParameter = Integer;
export type GetMyPropertiesTimestampParameter = (Integer) | (string);
export type GetMyPropertiesCommentParameter = string;
export type GetMyPropertiesParams = {
    "filters"?: "ownedByUser" | "ownedBySpouse" | (string & {}) | null;
    "offset"?: Integer | null;
    "limit"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyPropertiesResponse = UserPropertiesResponse;
export type GetMyPropertyTimestampParameter = (Integer) | (string);
export type GetMyPropertyCommentParameter = string;
export type GetMyPropertyParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyPropertyResponse = UserPropertyResponse;
export type GetMyRacesLimitParameter = Integer;
export type GetMyRacesSortParameter = "DESC" | "ASC" | (string & {});
export type GetMyRacesFromParameter = Integer;
export type GetMyRacesToParameter = Integer;
export type GetMyRacesCatParameter = RacingRaceTypeEnum;
export type GetMyRacesTimestampParameter = (Integer) | (string);
export type GetMyRacesCommentParameter = string;
export type GetMyRacesParams = {
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "from"?: Integer | null;
    "to"?: Integer | null;
    "cat"?: RacingRaceTypeEnum | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyRacesResponse = UserRacesResponse;
export type GetMyRacingRecordsTimestampParameter = (Integer) | (string);
export type GetMyRacingRecordsCommentParameter = string;
export type GetMyRacingRecordsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyRacingRecordsResponse = UserRacingRecordsResponse;
export type GetMyReferralsStriptagsParameter = "true" | "false" | (string & {});
export type GetMyReferralsLimitParameter = Integer;
export type GetMyReferralsOffsetParameter = Integer;
export type GetMyReferralsTimestampParameter = (Integer) | (string);
export type GetMyReferralsCommentParameter = string;
export type GetMyReferralsParams = {
    "striptags"?: "true" | "false" | (string & {}) | null;
    "limit"?: Integer | null;
    "offset"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyReferralsResponse = UserReferralsResponse;
export type GetMyRefillsTimestampParameter = (Integer) | (string);
export type GetMyRefillsCommentParameter = string;
export type GetMyRefillsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyRefillsResponse = UserRefillsResponse;
export type GetMyReportsCatParameter = ReportTypeEnum;
export type GetMyReportsTargetParameter = UserId;
export type GetMyReportsLimitParameter = Integer;
export type GetMyReportsOffsetParameter = Integer;
export type GetMyReportsSortParameter = "DESC" | "ASC" | (string & {});
export type GetMyReportsTimestampParameter = (Integer) | (string);
export type GetMyReportsCommentParameter = string;
export type GetMyReportsParams = {
    "cat"?: ReportTypeEnum | null;
    "target"?: UserId | null;
    "limit"?: Integer | null;
    "offset"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyReportsResponse = ReportsResponse;
export type GetMyRevivesFiltersParameter = Array<ApiFiltersAttacksRevivesEnum>;
export type GetMyRevivesSortbyParameter = "timestamp" | "id" | (string & {});
export type GetMyRevivesLimitParameter = Integer;
export type GetMyRevivesSortParameter = "DESC" | "ASC" | (string & {});
export type GetMyRevivesToParameter = Integer;
export type GetMyRevivesFromParameter = Integer;
export type GetMyRevivesStriptagsParameter = "true" | "false" | (string & {});
export type GetMyRevivesTimestampParameter = (Integer) | (string);
export type GetMyRevivesCommentParameter = string;
export type GetMyRevivesParams = {
    "filters"?: Array<ApiFiltersAttacksRevivesEnum> | null;
    "sortby"?: "timestamp" | "id" | (string & {}) | null;
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "to"?: Integer | null;
    "from"?: Integer | null;
    "striptags"?: "true" | "false" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyRevivesResponse = RevivesResponse;
export type GetMyRevivesSimplifiedFiltersParameter = Array<ApiFiltersAttacksRevivesEnum>;
export type GetMyRevivesSimplifiedSortbyParameter = "timestamp" | "id" | (string & {});
export type GetMyRevivesSimplifiedLimitParameter = Integer;
export type GetMyRevivesSimplifiedSortParameter = "DESC" | "ASC" | (string & {});
export type GetMyRevivesSimplifiedToParameter = Integer;
export type GetMyRevivesSimplifiedFromParameter = Integer;
export type GetMyRevivesSimplifiedStriptagsParameter = "true" | "false" | (string & {});
export type GetMyRevivesSimplifiedTimestampParameter = (Integer) | (string);
export type GetMyRevivesSimplifiedCommentParameter = string;
export type GetMyRevivesSimplifiedParams = {
    "filters"?: Array<ApiFiltersAttacksRevivesEnum> | null;
    "sortby"?: "timestamp" | "id" | (string & {}) | null;
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "to"?: Integer | null;
    "from"?: Integer | null;
    "striptags"?: "true" | "false" | (string & {}) | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyRevivesSimplifiedResponse = RevivesFullResponse;
export type GetUsersSearchNameParameter = string;
export type GetUsersSearchFiltersParameter = Array<("married" | "notMarried" | "traveling" | "notTraveling" | "inFaction" | "notInFaction" | "inCompany" | "notInCompany" | "inHospital" | "notInHospital" | "inJail" | "notInJail" | "inFederalJail" | "notInFederalJail" | "isOkay" | "notIsOkay" | "male" | "female" | "enby" | "lastActionNow" | "lastActionRecent" | "lastActionHourAgo" | "lastActionDayAgo" | "lastActionWeekAgo" | "lastActionMonthAgo" | "lastActionYearAgo" | (string & {})) | (string) | (string)>;
export type GetUsersSearchOffsetParameter = Integer;
export type GetUsersSearchSortParameter = "DESC" | "ASC" | (string & {});
export type GetUsersSearchCursorParameter = string;
export type GetUsersSearchTimestampParameter = (Integer) | (string);
export type GetUsersSearchCommentParameter = string;
export type GetUsersSearchParams = {
    "name"?: string | null;
    "filters"?: Array<("married" | "notMarried" | "traveling" | "notTraveling" | "inFaction" | "notInFaction" | "inCompany" | "notInCompany" | "inHospital" | "notInHospital" | "inJail" | "notInJail" | "inFederalJail" | "notInFederalJail" | "isOkay" | "notIsOkay" | "male" | "female" | "enby" | "lastActionNow" | "lastActionRecent" | "lastActionHourAgo" | "lastActionDayAgo" | "lastActionWeekAgo" | "lastActionMonthAgo" | "lastActionYearAgo" | (string & {})) | (string) | (string)> | null;
    "offset"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "cursor"?: string | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetUsersSearchResponse = UserSearchResponse;
export type GetMySkillsTimestampParameter = (Integer) | (string);
export type GetMySkillsCommentParameter = string;
export type GetMySkillsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMySkillsResponse = UserSkillsResponse;
export type GetUsersSnapshotTimestampParameter = (Integer) | (string);
export type GetUsersSnapshotCommentParameter = string;
export type GetUsersSnapshotParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetUsersSnapshotResponse = string;
export type GetMyStocksTimestampParameter = (Integer) | (string);
export type GetMyStocksCommentParameter = string;
export type GetMyStocksParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyStocksResponse = UserStocksResponse;
export type GetUserTimestampTimestampParameter = (Integer) | (string);
export type GetUserTimestampCommentParameter = string;
export type GetUserTimestampParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetUserTimestampResponse = TimestampResponse;
export type GetMyTradesCatParameter = TradeCategoryEnum;
export type GetMyTradesLimitParameter = Integer;
export type GetMyTradesSortParameter = "DESC" | "ASC" | (string & {});
export type GetMyTradesToParameter = Integer;
export type GetMyTradesFromParameter = Integer;
export type GetMyTradesTimestampParameter = (Integer) | (string);
export type GetMyTradesCommentParameter = string;
export type GetMyTradesParams = {
    "cat"?: TradeCategoryEnum | null;
    "limit"?: Integer | null;
    "sort"?: "DESC" | "ASC" | (string & {}) | null;
    "to"?: Integer | null;
    "from"?: Integer | null;
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyTradesResponse = UserTradesResponse;
export type GetMyTravelInformationTimestampParameter = (Integer) | (string);
export type GetMyTravelInformationCommentParameter = string;
export type GetMyTravelInformationParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyTravelInformationResponse = UserTravelResponse;
export type GetMyTravelInventoryTimestampParameter = (Integer) | (string);
export type GetMyTravelInventoryCommentParameter = string;
export type GetMyTravelInventoryParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyTravelInventoryResponse = UserTravelInventoryResponse;
export type GetMyVirusCodingInformationTimestampParameter = (Integer) | (string);
export type GetMyVirusCodingInformationCommentParameter = string;
export type GetMyVirusCodingInformationParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyVirusCodingInformationResponse = UserVirusResponse;
export type GetMyWeaponExpTimestampParameter = (Integer) | (string);
export type GetMyWeaponExpCommentParameter = string;
export type GetMyWeaponExpParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyWeaponExpResponse = UserWeaponExpResponse;
export type GetMyWorkstatsTimestampParameter = (Integer) | (string);
export type GetMyWorkstatsCommentParameter = string;
export type GetMyWorkstatsParams = {
    "timestamp"?: (Integer) | (string) | null;
    "comment"?: string | null;
};
export type GetMyWorkstatsResponse = UserWorkStatsResponse;
export type AttackLogResponseAttacklog = {
    "log": Array<AttackLog>;
    "summary": Array<AttackLogSummary>;
};
export type AttackModifiers = {
    "fair_fight": number;
    "war": number;
    "retaliation": number;
    "group": number;
    "overseas": number;
    "chain": number;
    "warlord": number;
};
export type AuctionHouseListingItem = (AuctionHouseStackableItem) | (TornItemDetails);
export type BazaarResponseBazaar = (BazaarWeekly) | (BazaarSpecialized);
export type CompanyEmployeesResponseEmployeesItem = (CompanyEmployee) | (CompanyEmployeeExtended) | (CompanyEmployeeFull);
export type CompanyProfileResponseMixedProfile = (CompanyProfile) | (CompanyProfileExtended);
export type CompanySelectionNameVariant1 = "applications" | "companies" | "employees" | "incomechart" | "news" | "profile" | "stock" | "lookup" | "timestamp" | (string & {});
export type ErrorAccessLevelTooLowCode = 16 | (number & {});
export type ErrorApiDisabledCode = 9 | (number & {});
export type ErrorApiKeyPausedCode = 18 | (number & {});
export type ErrorBackendErrorCode = 17 | (number & {});
export type ErrorCategorySelectionUnavailableForInteractionLogsCode = 29 | (number & {});
export type ErrorCityStatsCronFailedCode = 31 | (number & {});
export type ErrorClosedTemporarilyCode = 24 | (number & {});
export type ErrorDailyReadLimitReachedCode = 14 | (number & {});
export type ErrorEndpointClosedUntilAttackingPeriodCode = 32 | (number & {});
export type ErrorFileDoesNotExistCode = 30 | (number & {});
export type ErrorIncorrectCategoryCode = 21 | (number & {});
export type ErrorIncorrectIdCode = 6 | (number & {});
export type ErrorIncorrectIdEntityRelationCode = 7 | (number & {});
export type ErrorIncorrectKeyCode = 2 | (number & {});
export type ErrorIncorrectLogIdCode = 28 | (number & {});
export type ErrorInvalidStatRequestedCode = 25 | (number & {});
export type ErrorIpBlockedCode = 8 | (number & {});
export type ErrorKeyChangeCooldownCode = 11 | (number & {});
export type ErrorKeyEmptyCode = 1 | (number & {});
export type ErrorKeyOwnerInFederalJailCode = 10 | (number & {});
export type ErrorKeyReadErrorCode = 12 | (number & {});
export type ErrorKeyTemporaryDisabledCode = 13 | (number & {});
export type ErrorLogUnavailableCode = 15 | (number & {});
export type ErrorMustMigrateToCrimesV2Code = 19 | (number & {});
export type ErrorMustMigrateToOrganizedCrimesV2Code = 27 | (number & {});
export type ErrorNoCompetitionAvailableCode = 33 | (number & {});
export type ErrorOnlyAvailableInApiV1Code = 22 | (number & {});
export type ErrorOnlyAvailableInApiV2Code = 23 | (number & {});
export type ErrorOnlyCategoryOrStatsAllowedCode = 26 | (number & {});
export type ErrorRaceNotFinishedCode = 20 | (number & {});
export type ErrorTooManyRequestsCode = 5 | (number & {});
export type ErrorUnknownCode = 0 | (number & {});
export type ErrorWrongFieldsCode = 4 | (number & {});
export type ErrorWrongTypeCode = 3 | (number & {});
export type FactionApplicationUser = {
    "id": UserId;
    "name": string;
    "level": Integer;
    "stats": ({
        "strength": Integer;
        "speed": Integer;
        "dexterity": Integer;
        "defense": Integer;
    }) | (null);
};
export type FactionApplicationUserStats = {
    "strength": Integer;
    "speed": Integer;
    "dexterity": Integer;
    "defense": Integer;
};
export type FactionBalanceFaction = {
    "money": Integer;
    "points": Integer;
    "scope": Integer;
};
export type FactionBalanceMembersItem = {
    "id": UserId;
    "username": string;
    "money": Integer;
    "points": Integer;
};
export type FactionChainWarfareFaction = {
    "id": FactionId;
    "name": string;
};
export type FactionCrimeSlotItemRequirement = {
    "id": ItemId; /** Shows if the item is reusable or consumed during the crime. Important note: There may be alternative paths which won't consume the item, even if the item is non-reusable. */
    "is_reusable": boolean; /** Shows if user has the required item. */
    "is_available": boolean;
};
export type FactionInventoryItemLoaned = {
    "id": UserId;
    "name": string;
};
export type FactionOcHistoryEntryDetails = (FactionOcHistoryRoleDetails) | (FactionOcHistoryRoleChangeDetails) | (FactionOcHistorySpawnDetails) | (FactionOcHistoryItem) | (FactionOcHistoryPunishmentDetails) | (FactionOcHistoryInjuryDetails) | (FactionOcHistoryPayoutDetails) | (FactionOcHistoryPayoutReceivedDetails);
export type FactionRankedWarDetailsFactionsItem = {
    "id": FactionId;
    "name": string;
    "score": Integer;
    "chain": Integer;
};
export type FactionRankedWarModeVariant1 = "Tug of War" | (string & {});
export type FactionRankedWarReportResponseRankedwarreport = {
    "id": RankedWarId; /** Timestamp the war started at. */
    "start": Integer; /** Timestamp the war ended at. */
    "end": Integer;
    "winner": FactionId;
    "forfeit": boolean;
    "template": FactionRankedWarTemplate;
    "factions": Array<{
        "id": FactionId;
        "name": string;
        "score": Integer;
        "attacks": Integer;
        "rank": {
            "before": string;
            "after": string;
        };
        "rewards": {
            "respect": Integer;
            "points": Integer;
            "items": Array<{
                "id": ItemId;
                "name": string;
                "quantity": Integer;
            }>;
        };
        "members": Array<{
            "id": UserId;
            "name": string;
            "level": Integer;
            "attacks": Integer;
            "score": number;
        }>;
    }>;
};
export type FactionRankedWarReportResponseRankedwarreportFactionsItem = {
    "id": FactionId;
    "name": string;
    "score": Integer;
    "attacks": Integer;
    "rank": {
        "before": string;
        "after": string;
    };
    "rewards": {
        "respect": Integer;
        "points": Integer;
        "items": Array<{
            "id": ItemId;
            "name": string;
            "quantity": Integer;
        }>;
    };
    "members": Array<{
        "id": UserId;
        "name": string;
        "level": Integer;
        "attacks": Integer;
        "score": number;
    }>;
};
export type FactionRankedWarReportResponseRankedwarreportFactionsItemMembersItem = {
    "id": UserId;
    "name": string;
    "level": Integer;
    "attacks": Integer;
    "score": number;
};
export type FactionRankedWarReportResponseRankedwarreportFactionsItemRank = {
    "before": string;
    "after": string;
};
export type FactionRankedWarReportResponseRankedwarreportFactionsItemRewards = {
    "respect": Integer;
    "points": Integer;
    "items": Array<{
        "id": ItemId;
        "name": string;
        "quantity": Integer;
    }>;
};
export type FactionRankedWarReportResponseRankedwarreportFactionsItemRewardsItemsItem = {
    "id": ItemId;
    "name": string;
    "quantity": Integer;
};
export type FactionRankedWarRuleVariant1 = "Day War" | "50% Reduced score requirement" | "Frying Pans" | (string & {});
export type FactionSelectionNameVariant1 = "applications" | "attacks" | "attacksfull" | "balance" | "basic" | "chain" | "chainreport" | "chains" | "contributors" | "crime" | "crimeexp" | "crimes" | "dirtybombs" | "headlines" | "hof" | "inventory" | "members" | "news" | "ochistory" | "positions" | "rackets" | "raidreport" | "raids" | "rankedwarreport" | "rankedwars" | "reports" | "revives" | "revivesfull" | "stats" | "territory" | "territoryownership" | "territorywarreport" | "territorywars" | "upgrades" | "warfare" | "warfarechains" | "warfareraids" | "warfareranked" | "warfareterritory" | "wars" | "lookup" | "timestamp" | (string & {});
export type FactionUpgradesCore = {
    "upgrades"?: Array<FactionUpgradeDetails> | null;
};
export type FactionWarfareResponseWarfare = (Array<FactionRankedWarDetails>) | (Array<FactionTerritoryWarfare>) | (Array<FactionChainWarfare>) | (Array<FactionRaidWarfare>) | (Array<FactionWarfareDirtyBomb>);
export type ForumCategoriesResponseCategoriesItem = {
    "id": ForumId;
    "title": string;
    "acronym": string;
    "threads": Integer;
};
export type ForumSelectionNameVariant1 = "categories" | "posts" | "search" | "thread" | "threads" | "lookup" | "timestamp" | (string & {});
export type GetCompaniesSearchFiltersParameterItem = ("recruiting" | "notRecruiting" | (string & {})) | (string);
export type GetCompaniesSearchFiltersParameterItemVariant1 = "recruiting" | "notRecruiting" | (string & {});
export type GetCompanyGenericResponseEmployees = (Array<(CompanyEmployee) | (CompanyEmployeeExtended) | (CompanyEmployeeFull)>) | (Array<CompanyEmployee>);
export type GetCompanyGenericResponseEmployeesVariant2Item = (CompanyEmployee) | (CompanyEmployeeExtended) | (CompanyEmployeeFull);
export type GetCompanyGenericResponseProfile = (CompanyProfile) | (CompanyProfileExtended);
export type GetFactionGenericCatParameterVariant1 = "all" | "current" | (string & {});
export type GetFactionGenericCatParameterVariant2 = "all" | "recruiting" | "planning" | "failure" | "successful" | "expired" | "available" | "completed" | (string & {});
export type GetFactionGenericResponseAttacks = (Array<Attack>) | (Array<AttackSimplified>);
export type GetFactionGenericResponseMetadata = {
    "links": RequestLinks; /** Nanosecond paging cursor. Send it back (without `to`) as the next request's `nanostamp` to continue from the exact position; also bypasses the limitation when 100 or more entries share the same second. */
    "nanostamp"?: string | null;
    "total"?: Integer | null;
};
export type GetFactionGenericResponseRankedwarreport = {
    "id": RankedWarId; /** Timestamp the war started at. */
    "start": Integer; /** Timestamp the war ended at. */
    "end": Integer;
    "winner": FactionId;
    "forfeit": boolean;
    "template": FactionRankedWarTemplate;
    "factions": Array<{
        "id": FactionId;
        "name": string;
        "score": Integer;
        "attacks": Integer;
        "rank": {
            "before": string;
            "after": string;
        };
        "rewards": {
            "respect": Integer;
            "points": Integer;
            "items": Array<{
                "id": ItemId;
                "name": string;
                "quantity": Integer;
            }>;
        };
        "members": Array<{
            "id": UserId;
            "name": string;
            "level": Integer;
            "attacks": Integer;
            "score": number;
        }>;
    }>;
};
export type GetFactionGenericResponseRankedwarreportFactionsItem = {
    "id": FactionId;
    "name": string;
    "score": Integer;
    "attacks": Integer;
    "rank": {
        "before": string;
        "after": string;
    };
    "rewards": {
        "respect": Integer;
        "points": Integer;
        "items": Array<{
            "id": ItemId;
            "name": string;
            "quantity": Integer;
        }>;
    };
    "members": Array<{
        "id": UserId;
        "name": string;
        "level": Integer;
        "attacks": Integer;
        "score": number;
    }>;
};
export type GetFactionGenericResponseRankedwarreportFactionsItemMembersItem = {
    "id": UserId;
    "name": string;
    "level": Integer;
    "attacks": Integer;
    "score": number;
};
export type GetFactionGenericResponseRankedwarreportFactionsItemRank = {
    "before": string;
    "after": string;
};
export type GetFactionGenericResponseRankedwarreportFactionsItemRewards = {
    "respect": Integer;
    "points": Integer;
    "items": Array<{
        "id": ItemId;
        "name": string;
        "quantity": Integer;
    }>;
};
export type GetFactionGenericResponseRankedwarreportFactionsItemRewardsItemsItem = {
    "id": ItemId;
    "name": string;
    "quantity": Integer;
};
export type GetFactionGenericResponseRevives = (Array<Revive>) | (Array<ReviveSimplified>);
export type GetFactionGenericResponseWarfare = (Array<FactionRankedWarDetails>) | (Array<FactionTerritoryWarfare>) | (Array<FactionChainWarfare>) | (Array<FactionRaidWarfare>) | (Array<FactionWarfareDirtyBomb>);
export type GetFactionSearchFiltersParameterItem = ("destroyed" | "notDestroyed" | "recruiting" | "notRecruiting" | (string & {})) | (string);
export type GetFactionSearchFiltersParameterItemVariant1 = "destroyed" | "notDestroyed" | "recruiting" | "notRecruiting" | (string & {});
export type GetForumGenericResponseCategoriesItem = {
    "id": ForumId;
    "title": string;
    "acronym": string;
    "threads": Integer;
};
export type GetForumGenericResponseMetadata = {
    "links": RequestLinks;
    "total"?: Integer | null;
};
export type GetKeyGenericResponseInfo = {
    "selections": {
        "company": Array<string>;
        "faction": Array<FactionSelectionName>;
        "market": Array<MarketSelectionName>;
        "property": Array<string>;
        "torn": Array<TornSelectionName>;
        "user": Array<UserSelectionName>;
        "racing": Array<RacingSelectionName>;
        "forum": Array<ForumSelectionName>;
        "key": Array<KeySelectionName>;
    };
    "user": {
        "faction_id": (FactionId) | (null); /** Null only if the user is not in a company. */
        "company_id": (CompanyId) | (null);
        "id": UserId;
    };
    "access": {
        "level": Integer;
        "type": ApiKeyAccessTypeEnum;
        "sensitive_data": boolean;
        "legacy_permissions": boolean;
        "faction": boolean;
        "company": boolean;
        "log": {
            "custom_permissions": boolean;
            "available": Array<KeyInfoAvailableLog>;
        };
    };
};
export type GetKeyGenericResponseInfoAccess = {
    "level": Integer;
    "type": ApiKeyAccessTypeEnum;
    "sensitive_data": boolean;
    "legacy_permissions": boolean;
    "faction": boolean;
    "company": boolean;
    "log": {
        "custom_permissions": boolean;
        "available": Array<KeyInfoAvailableLog>;
    };
};
export type GetKeyGenericResponseInfoAccessLog = {
    "custom_permissions": boolean;
    "available": Array<KeyInfoAvailableLog>;
};
export type GetKeyGenericResponseInfoSelections = {
    "company": Array<string>;
    "faction": Array<FactionSelectionName>;
    "market": Array<MarketSelectionName>;
    "property": Array<string>;
    "torn": Array<TornSelectionName>;
    "user": Array<UserSelectionName>;
    "racing": Array<RacingSelectionName>;
    "forum": Array<ForumSelectionName>;
    "key": Array<KeySelectionName>;
};
export type GetKeyGenericResponseInfoUser = {
    "faction_id": (FactionId) | (null); /** Null only if the user is not in a company. */
    "company_id": (CompanyId) | (null);
    "id": UserId;
};
export type GetKeyGenericResponseLogItem = {
    "timestamp": Integer;
    "type": string;
    "selections": string;
    "id": (Integer) | (string) | (null);
    "comment"?: (string) | (null) | null;
    "ip": string;
    "parameters"?: Array<{
        "name": KeyLogParameterNameEnum;
        "value": (string) | (Integer);
    }> | null;
    "is_cached"?: boolean | null;
};
export type GetKeyGenericResponseLogItemId = (Integer) | (string);
export type GetKeyGenericResponseLogItemParametersItem = {
    "name": KeyLogParameterNameEnum;
    "value": (string) | (Integer);
};
export type GetKeyGenericResponseLogItemParametersItemValue = (string) | (Integer);
export type GetMarketGenericResponseBazaar = (BazaarWeekly) | (BazaarSpecialized);
export type GetMarketGenericResponseMetadata = {
    "links": RequestLinks;
    "total"?: Integer | null;
};
export type GetMarketGenericResponsePointsmarketItem = {
    "id": Integer;
    "quantity": Integer;
    "cost": Integer;
    "total_cost": Integer;
};
export type GetTornGenericResponseAttacklog = {
    "log": Array<AttackLog>;
    "summary": Array<AttackLogSummary>;
};
export type GetTornGenericResponseCalendar = {
    "competitions": Array<TornCalendarActivity>;
    "events": Array<TornCalendarActivity>;
};
export type GetTornGenericResponseItemdetails = (Array<TornItemStats>) | ((Array<TornItemDetails>) | (TornItemDetailsDeprecated));
export type GetTornGenericResponseItemdetailsVariant2 = (Array<TornItemDetails>) | (TornItemDetailsDeprecated);
export type GetTornGenericResponseMetadata = {
    "links": RequestLinks;
    "total"?: Integer | null;
};
export type GetTornGenericResponsePropertiesItem = {
    "id": PropertyTypeId;
    "name": string;
    "cost": Integer;
    "happy": Integer;
    "upkeep": Integer;
    "modifications": Array<PropertyModificationEnum>;
    "staff": Array<PropertyStaffEnum>;
};
export type GetTornGenericResponseRockpaperscissorsItem = {
    "type": "rock" | "paper" | "scissors" | (string & {});
    "count": Integer;
};
export type GetTornGenericResponseRockpaperscissorsItemType = "rock" | "paper" | "scissors" | (string & {});
export type GetTornGenericResponseStats = {
    "users": {
        "total": Integer;
        "male": Integer;
        "female": Integer;
        "enby": Integer;
        "married": Integer;
    };
    "items": {
        "found_in_city": Integer;
        "found_in_dump": Integer;
        "trashed": Integer;
        "total": Integer;
    };
    "trading": {
        "sold_on_market": Integer;
        "sold_in_bazaar": Integer;
        "sold_points": Integer;
        "bazaar_profit": Integer;
        "auctions": Integer;
        "trades": Integer;
        "items_sent": Integer;
    };
    "currency": {
        "money_on_hand": Integer;
        "money_on_hand_average": Integer;
        "money_in_bank": Integer;
        "points_total": Integer;
        "points_players": Integer;
        "points_factions": Integer;
        "points_market": Integer;
        "points_used": Integer;
        "points_bought": Integer;
        "points_average_cost": Integer;
    };
    "attacking": {
        "attacks_won": Integer;
        "attacks_lost": Integer;
        "attacks_stalemated": Integer;
        "attacks_stealthed": Integer;
        "escapes": Integer;
        "hits": Integer;
        "misses": Integer;
        "critical_hits": Integer;
        "rounds_fired": Integer;
        "money_mugged": Integer;
        "respect_gained": Integer;
        "wars_ranked": Integer;
        "wars_territory": Integer;
        "wars_raid": Integer;
    };
    "jobs": {
        "army": Integer;
        "grocer": Integer;
        "casino": Integer;
        "education": Integer;
        "medical": Integer;
        "law": Integer;
        "company": Integer;
        "unemployed": Integer;
    };
    "jail": {
        "jailings": Integer;
        "busts": Integer;
        "busts_failed": Integer;
        "bails": Integer;
        "bails_spent": Integer;
    };
    "hospital": {
        "trips": Integer;
        "medical_items_used": Integer;
        "revives": Integer;
    };
    "drugs": {
        "total_used": Integer;
        "overdoses": Integer;
        "cannabis": Integer;
        "ecstasy": Integer;
        "ketamine": Integer;
        "lsd": Integer;
        "opium": Integer;
        "shrooms": Integer;
        "speed": Integer;
        "pcp": Integer;
        "xanax": Integer;
        "vicodin": Integer;
    };
    "traveling": {
        "items_bought_abroad": Integer;
        "total_trips": Integer;
        "argentina": Integer;
        "mexico": Integer;
        "united_arab_emirates": Integer;
        "hawaii": Integer;
        "japan": Integer;
        "united_kingdom": Integer;
        "south_africa": Integer;
        "switzerland": Integer;
        "china": Integer;
        "cayman_islands": Integer;
        "canada": Integer;
    };
    "bounties": {
        "placed": Integer;
        "money_spent": Integer;
    };
    "crimes": {
        "total": Integer;
        "today": Integer;
        "jail_sentences": Integer;
    };
    "communication": {
        "messages": Integer;
        "total_messages": Integer; /** Replaced with 'mails_friends' field. Will be removed on 1st of January 2027. */
        "friends"?: Integer | null;
        "mails_friends"?: Integer | null; /** Replaced with 'mails_coworkers' field. Will be removed on 1st of January 2027. */
        "coworkers"?: Integer | null;
        "mails_coworkers"?: Integer | null; /** Replaced with 'mails_spouses' field. Will be removed on 1st of January 2027. */
        "spouses"?: Integer | null;
        "mails_spouses"?: Integer | null;
        "mails_faction": Integer;
        "mails_total": Integer;
        "chats": Integer;
        "articles": Integer;
        "article_views": Integer;
        "article_reads": Integer;
        "classified_ads_placed": Integer;
        "personals_placed": Integer;
        "events": Integer;
        "total_events": Integer;
        "forum_posts": Integer;
        "forum_threads": Integer;
        "forum_likes": Integer;
        "forum_dislikes": Integer;
    };
    "other": {
        "logins": Integer;
        "years_played": Integer;
        "merits_bought": Integer;
        "energy_refills": Integer;
        "company_trains": Integer;
        "stat_enhancers_used": Integer;
        "gym_trains": Integer;
        "users_daily": Integer;
    };
};
export type GetTornGenericResponseStatsAttacking = {
    "attacks_won": Integer;
    "attacks_lost": Integer;
    "attacks_stalemated": Integer;
    "attacks_stealthed": Integer;
    "escapes": Integer;
    "hits": Integer;
    "misses": Integer;
    "critical_hits": Integer;
    "rounds_fired": Integer;
    "money_mugged": Integer;
    "respect_gained": Integer;
    "wars_ranked": Integer;
    "wars_territory": Integer;
    "wars_raid": Integer;
};
export type GetTornGenericResponseStatsBounties = {
    "placed": Integer;
    "money_spent": Integer;
};
export type GetTornGenericResponseStatsCommunication = {
    "messages": Integer;
    "total_messages": Integer; /** Replaced with 'mails_friends' field. Will be removed on 1st of January 2027. */
    "friends"?: Integer | null;
    "mails_friends"?: Integer | null; /** Replaced with 'mails_coworkers' field. Will be removed on 1st of January 2027. */
    "coworkers"?: Integer | null;
    "mails_coworkers"?: Integer | null; /** Replaced with 'mails_spouses' field. Will be removed on 1st of January 2027. */
    "spouses"?: Integer | null;
    "mails_spouses"?: Integer | null;
    "mails_faction": Integer;
    "mails_total": Integer;
    "chats": Integer;
    "articles": Integer;
    "article_views": Integer;
    "article_reads": Integer;
    "classified_ads_placed": Integer;
    "personals_placed": Integer;
    "events": Integer;
    "total_events": Integer;
    "forum_posts": Integer;
    "forum_threads": Integer;
    "forum_likes": Integer;
    "forum_dislikes": Integer;
};
export type GetTornGenericResponseStatsCrimes = {
    "total": Integer;
    "today": Integer;
    "jail_sentences": Integer;
};
export type GetTornGenericResponseStatsCurrency = {
    "money_on_hand": Integer;
    "money_on_hand_average": Integer;
    "money_in_bank": Integer;
    "points_total": Integer;
    "points_players": Integer;
    "points_factions": Integer;
    "points_market": Integer;
    "points_used": Integer;
    "points_bought": Integer;
    "points_average_cost": Integer;
};
export type GetTornGenericResponseStatsDrugs = {
    "total_used": Integer;
    "overdoses": Integer;
    "cannabis": Integer;
    "ecstasy": Integer;
    "ketamine": Integer;
    "lsd": Integer;
    "opium": Integer;
    "shrooms": Integer;
    "speed": Integer;
    "pcp": Integer;
    "xanax": Integer;
    "vicodin": Integer;
};
export type GetTornGenericResponseStatsHospital = {
    "trips": Integer;
    "medical_items_used": Integer;
    "revives": Integer;
};
export type GetTornGenericResponseStatsItems = {
    "found_in_city": Integer;
    "found_in_dump": Integer;
    "trashed": Integer;
    "total": Integer;
};
export type GetTornGenericResponseStatsJail = {
    "jailings": Integer;
    "busts": Integer;
    "busts_failed": Integer;
    "bails": Integer;
    "bails_spent": Integer;
};
export type GetTornGenericResponseStatsJobs = {
    "army": Integer;
    "grocer": Integer;
    "casino": Integer;
    "education": Integer;
    "medical": Integer;
    "law": Integer;
    "company": Integer;
    "unemployed": Integer;
};
export type GetTornGenericResponseStatsOther = {
    "logins": Integer;
    "years_played": Integer;
    "merits_bought": Integer;
    "energy_refills": Integer;
    "company_trains": Integer;
    "stat_enhancers_used": Integer;
    "gym_trains": Integer;
    "users_daily": Integer;
};
export type GetTornGenericResponseStatsTrading = {
    "sold_on_market": Integer;
    "sold_in_bazaar": Integer;
    "sold_points": Integer;
    "bazaar_profit": Integer;
    "auctions": Integer;
    "trades": Integer;
    "items_sent": Integer;
};
export type GetTornGenericResponseStatsTraveling = {
    "items_bought_abroad": Integer;
    "total_trips": Integer;
    "argentina": Integer;
    "mexico": Integer;
    "united_arab_emirates": Integer;
    "hawaii": Integer;
    "japan": Integer;
    "united_kingdom": Integer;
    "south_africa": Integer;
    "switzerland": Integer;
    "china": Integer;
    "cayman_islands": Integer;
    "canada": Integer;
};
export type GetTornGenericResponseStatsUsers = {
    "total": Integer;
    "male": Integer;
    "female": Integer;
    "enby": Integer;
    "married": Integer;
};
export type GetTornGenericResponseStocks = (TornStockDetailed) | (Array<TornStock>);
export type GetUserGenericResponseAttacks = (Array<Attack>) | (Array<AttackSimplified>);
export type GetUserGenericResponseBattlestats = {
    "strength": UserBattleStatDetail;
    "defense": UserBattleStatDetail;
    "speed": UserBattleStatDetail;
    "dexterity": UserBattleStatDetail;
    "total": Integer;
};
export type GetUserGenericResponseCasino = {
    "tokens": Integer;
    "streak": Integer;
};
export type GetUserGenericResponseCompetition = (UserCompetitionHalloween) | (UserCompetitionEasterEggs) | (UserCompetitionRps) | (UserCompetitionElimination);
export type GetUserGenericResponseCooldowns = {
    "drug": Integer;
    "medical": Integer;
    "booster": Integer;
};
export type GetUserGenericResponseCriminalrecord = (UserCriminalRecordV2) | (UserCriminalRecordV1);
export type GetUserGenericResponseDiscord = {
    "discord_id": DiscordId;
    "user_id": UserId;
};
export type GetUserGenericResponseGym = {
    "id": GymId;
    "name": string;
    "unlocked_gyms": Array<UserUnlockedGym>;
};
export type GetUserGenericResponseHonors = (Array<UserHonor>) | (Array<UserHonorDetailed>);
export type GetUserGenericResponseIcons = (Array<UserIconPrivate>) | (Array<UserIconPublic>);
export type GetUserGenericResponseJob = (UserJob) | (UserCompany);
export type GetUserGenericResponseJobpoints = {
    "jobs": {
        "army": Integer;
        "casino": Integer;
        "education": Integer;
        "grocer": Integer;
        "law": Integer;
        "medical": Integer;
    };
    "companies": Array<UserCompanyPoints>;
};
export type GetUserGenericResponseJobpointsJobs = {
    "army": Integer;
    "casino": Integer;
    "education": Integer;
    "grocer": Integer;
    "law": Integer;
    "medical": Integer;
};
export type GetUserGenericResponseMedals = (Array<UserMedal>) | (Array<UserMedalDetailed>);
export type GetUserGenericResponseMetadata = {
    "links": RequestLinks;
    "total"?: Integer | null;
};
export type GetUserGenericResponseMissions = {
    "credits": Integer;
    "givers": Array<{
        "id": UserId;
        "name": string;
        "contracts": Array<{
            "title": string;
            "difficulty": MissionDifficultyEnum;
            "status": MissionStatusEnum;
            "created_at": Integer; /** Null if the status is 'Available'. */
            "started_at": (Integer) | (null); /** Null if the status is not 'Accepted'. */
            "expires_at": (Integer) | (null); /** Null if the status is not 'Failed' or 'Completed'. */
            "completed_at": (Integer) | (null); /** Null if the status is not 'Completed'. */
            "rewards": ({
                "money": Integer;
                "credits": Integer;
            }) | (null);
        }>;
    }>;
    "rewards": Array<{
        "type": (MissionRewardUpgrade) | (string); /** The response depends on the 'type' value. */
        "details": (MissionRewardDetailsAmmo) | (MissionRewardDetailsUpgrade) | (MissionRewardDetailsItem);
        "amount": Integer;
        "cost": Integer;
        "expires_at": Integer;
    }>;
};
export type GetUserGenericResponseMissionsGiversItem = {
    "id": UserId;
    "name": string;
    "contracts": Array<{
        "title": string;
        "difficulty": MissionDifficultyEnum;
        "status": MissionStatusEnum;
        "created_at": Integer; /** Null if the status is 'Available'. */
        "started_at": (Integer) | (null); /** Null if the status is not 'Accepted'. */
        "expires_at": (Integer) | (null); /** Null if the status is not 'Failed' or 'Completed'. */
        "completed_at": (Integer) | (null); /** Null if the status is not 'Completed'. */
        "rewards": ({
            "money": Integer;
            "credits": Integer;
        }) | (null);
    }>;
};
export type GetUserGenericResponseMissionsGiversItemContractsItem = {
    "title": string;
    "difficulty": MissionDifficultyEnum;
    "status": MissionStatusEnum;
    "created_at": Integer; /** Null if the status is 'Available'. */
    "started_at": (Integer) | (null); /** Null if the status is not 'Accepted'. */
    "expires_at": (Integer) | (null); /** Null if the status is not 'Failed' or 'Completed'. */
    "completed_at": (Integer) | (null); /** Null if the status is not 'Completed'. */
    "rewards": ({
        "money": Integer;
        "credits": Integer;
    }) | (null);
};
export type GetUserGenericResponseMissionsGiversItemContractsItemRewards = {
    "money": Integer;
    "credits": Integer;
};
export type GetUserGenericResponseMissionsRewardsItem = {
    "type": (MissionRewardUpgrade) | (string); /** The response depends on the 'type' value. */
    "details": (MissionRewardDetailsAmmo) | (MissionRewardDetailsUpgrade) | (MissionRewardDetailsItem);
    "amount": Integer;
    "cost": Integer;
    "expires_at": Integer;
};
export type GetUserGenericResponseMissionsRewardsItemDetails = (MissionRewardDetailsAmmo) | (MissionRewardDetailsUpgrade) | (MissionRewardDetailsItem);
export type GetUserGenericResponseMissionsRewardsItemType = (MissionRewardUpgrade) | (string);
export type GetUserGenericResponseMoney = {
    "points": Integer;
    "wallet": Integer;
    "company": Integer;
    "vault": Integer;
    "cayman_bank": Integer;
    "city_bank": ({
        "amount": Integer;
        "profit": Integer; /** Initial duration in days. */
        "duration": Integer;
        "interest_rate": number;
        "until": Integer;
        "invested_at": Integer;
    }) | (null);
    "faction": ({
        "money": Integer;
        "points": Integer;
    }) | (null);
    "daily_networth": Integer;
};
export type GetUserGenericResponseMoneyCityBank = {
    "amount": Integer;
    "profit": Integer; /** Initial duration in days. */
    "duration": Integer;
    "interest_rate": number;
    "until": Integer;
    "invested_at": Integer;
};
export type GetUserGenericResponseMoneyFaction = {
    "money": Integer;
    "points": Integer;
};
export type GetUserGenericResponseNetworth = {
    "money": {
        "pending": Integer;
        "wallet": Integer;
        "vault": Integer;
        "bookie": Integer;
        "city_bank": Integer;
        "cayman_bank": Integer;
        "piggy_bank": Integer;
        "loans": Integer;
        "unpaid_fees": Integer;
    };
    "items": {
        "inventory": Integer;
        "display_case": Integer;
        "bazaar": Integer;
        "trades": Integer;
        "item_market": Integer;
        "auction_house": Integer;
        "enlisted_cars": Integer;
    };
    "assets": {
        "property": Integer;
        "stock_market": Integer;
        "company": Integer;
    };
    "points": Integer;
    "total": Integer;
    "timestamp": Integer;
};
export type GetUserGenericResponseNetworthAssets = {
    "property": Integer;
    "stock_market": Integer;
    "company": Integer;
};
export type GetUserGenericResponseNetworthItems = {
    "inventory": Integer;
    "display_case": Integer;
    "bazaar": Integer;
    "trades": Integer;
    "item_market": Integer;
    "auction_house": Integer;
    "enlisted_cars": Integer;
};
export type GetUserGenericResponseNetworthMoney = {
    "pending": Integer;
    "wallet": Integer;
    "vault": Integer;
    "bookie": Integer;
    "city_bank": Integer;
    "cayman_bank": Integer;
    "piggy_bank": Integer;
    "loans": Integer;
    "unpaid_fees": Integer;
};
export type GetUserGenericResponseNotifications = {
    "messages": Integer;
    "events": Integer;
    "awards": Integer;
    "competition": Integer;
};
export type GetUserGenericResponseOrganizedCrime = (FactionCrime) | (UserOrganizedCrimeError);
export type GetUserGenericResponsePerks = {
    "faction": Array<string>;
    "job": Array<string>;
    "property": Array<string>;
    "education": Array<string>;
    "enhancer": Array<string>;
    "book": Array<string>;
    "stock": Array<string>;
    "merit": Array<string>;
};
export type GetUserGenericResponseProfile = (UserBasic) | ({
    "id": UserId;
    "name": string;
    "level": Integer;
    "rank": (UserRankEnum) | (string);
    "title": (UserTitleEnum) | (string);
    "donator_status": (UserDonatorStatusEnum) | (null); /** Age in days. */
    "age": Integer;
    "signed_up": Integer;
    "faction_id": (FactionId) | (null);
    "honor_id": HonorId; /** This field is shown only for 'Limited' or 'Full' access keys and only for the key owner, otherwise, the status is 'Unknown'. */
    "revive_setting": ReviveSetting;
    "property": {
        "id": PropertyId;
        "name": string;
    };
    "image": (string) | (null);
    "gender": UserGenderEnum;
    "revivable": boolean;
    "role": UserRoleEnum;
    "status": UserStatus;
    "spouse": (ProfileSpouse) | (null);
    "awards": Integer;
    "friends": Integer;
    "enemies": Integer;
    "forum_posts": Integer;
    "karma": Integer;
    "last_action": UserLastAction;
    "life": {
        "current": Integer;
        "maximum": Integer;
    };
});
export type GetUserGenericResponseProfileVariant1 = {
    "id": UserId;
    "name": string;
    "level": Integer;
    "rank": (UserRankEnum) | (string);
    "title": (UserTitleEnum) | (string);
    "donator_status": (UserDonatorStatusEnum) | (null); /** Age in days. */
    "age": Integer;
    "signed_up": Integer;
    "faction_id": (FactionId) | (null);
    "honor_id": HonorId; /** This field is shown only for 'Limited' or 'Full' access keys and only for the key owner, otherwise, the status is 'Unknown'. */
    "revive_setting": ReviveSetting;
    "property": {
        "id": PropertyId;
        "name": string;
    };
    "image": (string) | (null);
    "gender": UserGenderEnum;
    "revivable": boolean;
    "role": UserRoleEnum;
    "status": UserStatus;
    "spouse": (ProfileSpouse) | (null);
    "awards": Integer;
    "friends": Integer;
    "enemies": Integer;
    "forum_posts": Integer;
    "karma": Integer;
    "last_action": UserLastAction;
    "life": {
        "current": Integer;
        "maximum": Integer;
    };
};
export type GetUserGenericResponseProfileVariant1Life = {
    "current": Integer;
    "maximum": Integer;
};
export type GetUserGenericResponseProfileVariant1Property = {
    "id": PropertyId;
    "name": string;
};
export type GetUserGenericResponseProfileVariant1Rank = (UserRankEnum) | (string);
export type GetUserGenericResponseProfileVariant1Title = (UserTitleEnum) | (string);
export type GetUserGenericResponsePropertiesItem = (UserPropertyBasicDetails) | (UserPropertyDetailsExtended) | (UserPropertyDetailsExtendedRented) | (UserPropertyDetailsExtendedForRent) | (UserPropertyDetailsExtendedForSale);
export type GetUserGenericResponseRacingrecordsItem = {
    "track": {
        "id": RaceTrackId;
        "name": string;
    };
    "records": Array<{
        "car_id": ItemId;
        "car_name": string;
        "lap_time": Integer;
    }>;
};
export type GetUserGenericResponseRacingrecordsItemRecordsItem = {
    "car_id": ItemId;
    "car_name": string;
    "lap_time": Integer;
};
export type GetUserGenericResponseRacingrecordsItemTrack = {
    "id": RaceTrackId;
    "name": string;
};
export type GetUserGenericResponseRefills = {
    "energy": boolean;
    "nerve": boolean;
    "token": boolean;
    "special_count": Integer;
};
export type GetUserGenericResponseRevives = (Array<Revive>) | (Array<ReviveSimplified>);
export type GetUserGenericResponseTravel = {
    "destination": CountryEnum; /** Null if the player has never flown before. */
    "method": (UserFlyMethodEnum) | (null); /** Null if the player has never flown before. */
    "departed_at": (Integer) | (null); /** Null if the player has never flown before. */
    "arrival_at": (Integer) | (null); /** Time left in seconds. */
    "time_left": Integer;
};
export type GetUserGenericResponseWorkstats = {
    "endurance": Integer;
    "intelligence": Integer;
    "manual_labor": Integer;
    "total": Integer;
};
export type GetUsersSearchFiltersParameterItem = ("married" | "notMarried" | "traveling" | "notTraveling" | "inFaction" | "notInFaction" | "inCompany" | "notInCompany" | "inHospital" | "notInHospital" | "inJail" | "notInJail" | "inFederalJail" | "notInFederalJail" | "isOkay" | "notIsOkay" | "male" | "female" | "enby" | "lastActionNow" | "lastActionRecent" | "lastActionHourAgo" | "lastActionDayAgo" | "lastActionWeekAgo" | "lastActionMonthAgo" | "lastActionYearAgo" | (string & {})) | (string) | (string);
export type GetUsersSearchFiltersParameterItemVariant1 = "married" | "notMarried" | "traveling" | "notTraveling" | "inFaction" | "notInFaction" | "inCompany" | "notInCompany" | "inHospital" | "notInHospital" | "inJail" | "notInJail" | "inFederalJail" | "notInFederalJail" | "isOkay" | "notIsOkay" | "male" | "female" | "enby" | "lastActionNow" | "lastActionRecent" | "lastActionHourAgo" | "lastActionDayAgo" | "lastActionWeekAgo" | "lastActionMonthAgo" | "lastActionYearAgo" | (string & {});
export type ItemMarketListingItemDetailsRarity = "yellow" | "orange" | "red" | (string & {});
export type ItemMarketListingsItem = (ItemMarketListingNonstackable) | (ItemMarketListingStackable);
export type KeyInfoResponseInfo = {
    "selections": {
        "company": Array<string>;
        "faction": Array<FactionSelectionName>;
        "market": Array<MarketSelectionName>;
        "property": Array<string>;
        "torn": Array<TornSelectionName>;
        "user": Array<UserSelectionName>;
        "racing": Array<RacingSelectionName>;
        "forum": Array<ForumSelectionName>;
        "key": Array<KeySelectionName>;
    };
    "user": {
        "faction_id": (FactionId) | (null); /** Null only if the user is not in a company. */
        "company_id": (CompanyId) | (null);
        "id": UserId;
    };
    "access": {
        "level": Integer;
        "type": ApiKeyAccessTypeEnum;
        "sensitive_data": boolean;
        "legacy_permissions": boolean;
        "faction": boolean;
        "company": boolean;
        "log": {
            "custom_permissions": boolean;
            "available": Array<KeyInfoAvailableLog>;
        };
    };
};
export type KeyInfoResponseInfoAccess = {
    "level": Integer;
    "type": ApiKeyAccessTypeEnum;
    "sensitive_data": boolean;
    "legacy_permissions": boolean;
    "faction": boolean;
    "company": boolean;
    "log": {
        "custom_permissions": boolean;
        "available": Array<KeyInfoAvailableLog>;
    };
};
export type KeyInfoResponseInfoAccessLog = {
    "custom_permissions": boolean;
    "available": Array<KeyInfoAvailableLog>;
};
export type KeyInfoResponseInfoSelections = {
    "company": Array<string>;
    "faction": Array<FactionSelectionName>;
    "market": Array<MarketSelectionName>;
    "property": Array<string>;
    "torn": Array<TornSelectionName>;
    "user": Array<UserSelectionName>;
    "racing": Array<RacingSelectionName>;
    "forum": Array<ForumSelectionName>;
    "key": Array<KeySelectionName>;
};
export type KeyInfoResponseInfoUser = {
    "faction_id": (FactionId) | (null); /** Null only if the user is not in a company. */
    "company_id": (CompanyId) | (null);
    "id": UserId;
};
export type KeyLogResponseLogItem = {
    "timestamp": Integer;
    "type": string;
    "selections": string;
    "id": (Integer) | (string) | (null);
    "comment"?: (string) | (null) | null;
    "ip": string;
    "parameters"?: Array<{
        "name": KeyLogParameterNameEnum;
        "value": (string) | (Integer);
    }> | null;
    "is_cached"?: boolean | null;
};
export type KeyLogResponseLogItemId = (Integer) | (string);
export type KeyLogResponseLogItemParametersItem = {
    "name": KeyLogParameterNameEnum;
    "value": (string) | (Integer);
};
export type KeyLogResponseLogItemParametersItemValue = (string) | (Integer);
export type KeySelectionNameVariant1 = "info" | "log" | (string & {});
export type MarketPropertyDetailsListingsItem = {
    "happy": Integer;
    "cost": Integer;
    "market_price": Integer;
    "upkeep": Integer;
    "modifications": Array<PropertyModificationEnum>;
};
export type MarketRentalDetailsListingsItem = {
    "happy": Integer;
    "cost": Integer;
    "cost_per_day": Integer;
    "rental_period": Integer;
    "market_price": Integer;
    "upkeep": Integer;
    "modifications": Array<PropertyModificationEnum>;
};
export type MarketSelectionNameVariant1 = "auctionhouse" | "auctionhouselisting" | "bazaar" | "itemhistory" | "itemmarket" | "pointshistory" | "pointsmarket" | "properties" | "rentals" | "lookup" | "timestamp" | (string & {});
export type PersonalStatsAttackingExtendedAttacking = {
    "attacks": {
        "won": Integer;
        "lost": Integer;
        "stalemate": Integer;
        "assist": Integer;
        "stealth": Integer;
    };
    "defends": {
        "won": Integer;
        "lost": Integer;
        "stalemate": Integer;
        "total": Integer;
    };
    "elo": Integer;
    "unarmored_wins": Integer;
    "highest_level_beaten": Integer;
    "escapes": {
        "player": Integer;
        "foes": Integer;
    };
    "killstreak": {
        "best": Integer;
        "current": Integer;
    };
    "hits": {
        "success": Integer;
        "miss": Integer;
        "critical": Integer;
        "one_hit_kills": Integer;
    };
    "damage": {
        "total": Integer;
        "best": Integer;
    };
    "networth": {
        "money_mugged": Integer;
        "largest_mug": Integer;
        "items_looted": Integer;
    };
    "ammunition": {
        "total": Integer;
        "special": Integer;
        "hollow_point": Integer;
        "tracer": Integer;
        "piercing": Integer;
        "incendiary": Integer;
    };
    "faction": {
        "respect": Integer;
        "retaliations": Integer;
        "ranked_war_hits": Integer;
        "raid_hits": Integer;
        "territory": {
            "wall_joins": Integer;
            "wall_clears": Integer;
            "wall_time": Integer;
        };
    };
};
export type PersonalStatsAttackingExtendedAttackingAmmunition = {
    "total": Integer;
    "special": Integer;
    "hollow_point": Integer;
    "tracer": Integer;
    "piercing": Integer;
    "incendiary": Integer;
};
export type PersonalStatsAttackingExtendedAttackingAttacks = {
    "won": Integer;
    "lost": Integer;
    "stalemate": Integer;
    "assist": Integer;
    "stealth": Integer;
};
export type PersonalStatsAttackingExtendedAttackingDamage = {
    "total": Integer;
    "best": Integer;
};
export type PersonalStatsAttackingExtendedAttackingDefends = {
    "won": Integer;
    "lost": Integer;
    "stalemate": Integer;
    "total": Integer;
};
export type PersonalStatsAttackingExtendedAttackingEscapes = {
    "player": Integer;
    "foes": Integer;
};
export type PersonalStatsAttackingExtendedAttackingFaction = {
    "respect": Integer;
    "retaliations": Integer;
    "ranked_war_hits": Integer;
    "raid_hits": Integer;
    "territory": {
        "wall_joins": Integer;
        "wall_clears": Integer;
        "wall_time": Integer;
    };
};
export type PersonalStatsAttackingExtendedAttackingFactionTerritory = {
    "wall_joins": Integer;
    "wall_clears": Integer;
    "wall_time": Integer;
};
export type PersonalStatsAttackingExtendedAttackingHits = {
    "success": Integer;
    "miss": Integer;
    "critical": Integer;
    "one_hit_kills": Integer;
};
export type PersonalStatsAttackingExtendedAttackingKillstreak = {
    "best": Integer;
    "current": Integer;
};
export type PersonalStatsAttackingExtendedAttackingNetworth = {
    "money_mugged": Integer;
    "largest_mug": Integer;
    "items_looted": Integer;
};
export type PersonalStatsAttackingPopularAttacking = {
    "attacks": {
        "won": Integer;
        "lost": Integer;
        "stalemate": Integer;
        "assist": Integer;
    };
    "defends": {
        "won": Integer;
        "lost": Integer;
        "stalemate": Integer;
    };
    "elo": Integer;
    "escapes": {
        "player": Integer;
        "foes": Integer;
    };
    "killstreak": {
        "best": Integer;
    };
    "hits": {
        "success": Integer;
        "miss": Integer;
        "critical": Integer;
        "one_hit_kills": Integer;
    };
    "damage": {
        "total": Integer;
        "best": Integer;
    };
    "networth": {
        "money_mugged": Integer;
        "largest_mug": Integer;
        "items_looted": Integer;
    };
    "ammunition": {
        "total": Integer;
        "special": Integer;
        "hollow_point": Integer;
        "tracer": Integer;
        "piercing": Integer;
        "incendiary": Integer;
    };
    "faction": {
        "respect": Integer;
        "ranked_war_hits": Integer;
    };
};
export type PersonalStatsAttackingPopularAttackingAmmunition = {
    "total": Integer;
    "special": Integer;
    "hollow_point": Integer;
    "tracer": Integer;
    "piercing": Integer;
    "incendiary": Integer;
};
export type PersonalStatsAttackingPopularAttackingAttacks = {
    "won": Integer;
    "lost": Integer;
    "stalemate": Integer;
    "assist": Integer;
};
export type PersonalStatsAttackingPopularAttackingDamage = {
    "total": Integer;
    "best": Integer;
};
export type PersonalStatsAttackingPopularAttackingDefends = {
    "won": Integer;
    "lost": Integer;
    "stalemate": Integer;
};
export type PersonalStatsAttackingPopularAttackingEscapes = {
    "player": Integer;
    "foes": Integer;
};
export type PersonalStatsAttackingPopularAttackingFaction = {
    "respect": Integer;
    "ranked_war_hits": Integer;
};
export type PersonalStatsAttackingPopularAttackingHits = {
    "success": Integer;
    "miss": Integer;
    "critical": Integer;
    "one_hit_kills": Integer;
};
export type PersonalStatsAttackingPopularAttackingKillstreak = {
    "best": Integer;
};
export type PersonalStatsAttackingPopularAttackingNetworth = {
    "money_mugged": Integer;
    "largest_mug": Integer;
    "items_looted": Integer;
};
export type PersonalStatsAttackingPublicAttacking = {
    "attacks": {
        "won": Integer;
        "lost": Integer;
        "stalemate": Integer;
        "assist": Integer;
        "stealth": Integer;
    };
    "defends": {
        "won": Integer;
        "lost": Integer;
        "stalemate": Integer;
        "total": Integer;
    };
    "elo": Integer;
    "unarmored_wins": Integer;
    "highest_level_beaten": Integer;
    "escapes": {
        "player": Integer;
        "foes": Integer;
    };
    "killstreak": {
        "best": Integer;
    };
    "hits": {
        "success": Integer;
        "miss": Integer;
        "critical": Integer;
        "one_hit_kills": Integer;
    };
    "damage": {
        "total": Integer;
        "best": Integer;
    };
    "networth": {
        "money_mugged": Integer;
        "largest_mug": Integer;
        "items_looted": Integer;
    };
    "ammunition": {
        "total": Integer;
        "special": Integer;
        "hollow_point": Integer;
        "tracer": Integer;
        "piercing": Integer;
        "incendiary": Integer;
    };
    "faction": {
        "respect": Integer;
        "retaliations": Integer;
        "ranked_war_hits": Integer;
        "raid_hits": Integer;
        "territory": {
            "wall_joins": Integer;
            "wall_clears": Integer;
            "wall_time": Integer;
        };
    };
};
export type PersonalStatsAttackingPublicAttackingAmmunition = {
    "total": Integer;
    "special": Integer;
    "hollow_point": Integer;
    "tracer": Integer;
    "piercing": Integer;
    "incendiary": Integer;
};
export type PersonalStatsAttackingPublicAttackingAttacks = {
    "won": Integer;
    "lost": Integer;
    "stalemate": Integer;
    "assist": Integer;
    "stealth": Integer;
};
export type PersonalStatsAttackingPublicAttackingDamage = {
    "total": Integer;
    "best": Integer;
};
export type PersonalStatsAttackingPublicAttackingDefends = {
    "won": Integer;
    "lost": Integer;
    "stalemate": Integer;
    "total": Integer;
};
export type PersonalStatsAttackingPublicAttackingEscapes = {
    "player": Integer;
    "foes": Integer;
};
export type PersonalStatsAttackingPublicAttackingFaction = {
    "respect": Integer;
    "retaliations": Integer;
    "ranked_war_hits": Integer;
    "raid_hits": Integer;
    "territory": {
        "wall_joins": Integer;
        "wall_clears": Integer;
        "wall_time": Integer;
    };
};
export type PersonalStatsAttackingPublicAttackingFactionTerritory = {
    "wall_joins": Integer;
    "wall_clears": Integer;
    "wall_time": Integer;
};
export type PersonalStatsAttackingPublicAttackingHits = {
    "success": Integer;
    "miss": Integer;
    "critical": Integer;
    "one_hit_kills": Integer;
};
export type PersonalStatsAttackingPublicAttackingKillstreak = {
    "best": Integer;
};
export type PersonalStatsAttackingPublicAttackingNetworth = {
    "money_mugged": Integer;
    "largest_mug": Integer;
    "items_looted": Integer;
};
export type PersonalStatsBattleStatsBattleStats = {
    "strength": Integer;
    "defense": Integer;
    "speed": Integer;
    "dexterity": Integer;
    "total": Integer;
};
export type PersonalStatsBountiesBounties = {
    "placed": {
        "amount": Integer;
        "value": Integer;
    };
    "collected": {
        "amount": Integer;
        "value": Integer;
    };
    "received": {
        "amount": Integer;
        "value": Integer;
    };
};
export type PersonalStatsBountiesBountiesCollected = {
    "amount": Integer;
    "value": Integer;
};
export type PersonalStatsBountiesBountiesPlaced = {
    "amount": Integer;
    "value": Integer;
};
export type PersonalStatsBountiesBountiesReceived = {
    "amount": Integer;
    "value": Integer;
};
export type PersonalStatsCommunicationCommunication = {
    "mails_sent": {
        "total": Integer;
        "friends": Integer;
        "faction": Integer;
        "colleagues": Integer;
        "spouse": Integer;
    };
    "classified_ads": Integer;
    "personals": Integer;
};
export type PersonalStatsCommunicationCommunicationMailsSent = {
    "total": Integer;
    "friends": Integer;
    "faction": Integer;
    "colleagues": Integer;
    "spouse": Integer;
};
export type PersonalStatsCrimesCrimes = (PersonalStatsCrimesV1) | (PersonalStatsCrimesV2);
export type PersonalStatsCrimesPopularCrimes = {
    "total": Integer;
    "version": string;
};
export type PersonalStatsCrimesV2Offenses = {
    "vandalism": Integer;
    "fraud": Integer;
    "theft": Integer;
    "counterfeiting": Integer;
    "illicit_services": Integer;
    "cybercrime": Integer;
    "extortion": Integer;
    "illegal_production": Integer;
    "organized_crimes": Integer;
    "total": Integer;
};
export type PersonalStatsCrimesV2Skills = {
    "search_for_cash": Integer;
    "bootlegging": Integer;
    "graffiti": Integer;
    "shoplifting": Integer;
    "pickpocketing": Integer;
    "card_skimming": Integer;
    "burglary": Integer;
    "hustling": Integer;
    "disposal": Integer;
    "cracking": Integer;
    "forgery": Integer;
    "scamming": Integer;
    "arson": Integer;
};
export type PersonalStatsDrugsDrugs = {
    "cannabis": Integer;
    "ecstasy": Integer;
    "ketamine": Integer;
    "lsd": Integer;
    "opium": Integer;
    "pcp": Integer;
    "shrooms": Integer;
    "speed": Integer;
    "vicodin": Integer;
    "xanax": Integer;
    "total": Integer;
    "overdoses": Integer;
    "rehabilitations": {
        "amount": Integer;
        "fees": Integer;
    };
};
export type PersonalStatsDrugsDrugsRehabilitations = {
    "amount": Integer;
    "fees": Integer;
};
export type PersonalStatsFinishingHitsFinishingHits = {
    "heavy_artillery": Integer;
    "machine_guns": Integer;
    "rifles": Integer;
    "sub_machine_guns": Integer;
    "shotguns": Integer;
    "pistols": Integer;
    "temporary": Integer;
    "piercing": Integer;
    "slashing": Integer;
    "clubbing": Integer;
    "mechanical": Integer;
    "hand_to_hand": Integer;
};
export type PersonalStatsHospitalHospital = {
    "times_hospitalized": Integer;
    "medical_items_used": Integer;
    "blood_withdrawn": Integer;
    "reviving": {
        "skill": Integer;
        "revives": Integer;
        "revives_received": Integer;
    };
};
export type PersonalStatsHospitalHospitalReviving = {
    "skill": Integer;
    "revives": Integer;
    "revives_received": Integer;
};
export type PersonalStatsHospitalPopularHospital = {
    "medical_items_used": Integer;
    "reviving": {
        "skill": Integer;
        "revives": Integer;
    };
};
export type PersonalStatsHospitalPopularHospitalReviving = {
    "skill": Integer;
    "revives": Integer;
};
export type PersonalStatsInvestmentsInvestments = {
    "bank": {
        "total": Integer;
        "profit": Integer;
        "current": Integer;
        "time_remaining": Integer;
    };
    "stocks": {
        "profits": Integer;
        "losses": Integer;
        "fees": Integer;
        "net_profits": Integer;
        "payouts": Integer;
    };
};
export type PersonalStatsInvestmentsInvestmentsBank = {
    "total": Integer;
    "profit": Integer;
    "current": Integer;
    "time_remaining": Integer;
};
export type PersonalStatsInvestmentsInvestmentsStocks = {
    "profits": Integer;
    "losses": Integer;
    "fees": Integer;
    "net_profits": Integer;
    "payouts": Integer;
};
export type PersonalStatsItemsItems = {
    "found": {
        "city": Integer;
        "dump": Integer;
        "easter_eggs": Integer;
    };
    "trashed": Integer;
    "used": {
        "books": Integer;
        "boosters": Integer;
        "consumables": Integer;
        "candy": Integer;
        "alcohol": Integer;
        "energy_drinks": Integer;
        "stat_enhancers": Integer;
        "easter_eggs": Integer;
    };
    "viruses_coded": Integer;
};
export type PersonalStatsItemsItemsFound = {
    "city": Integer;
    "dump": Integer;
    "easter_eggs": Integer;
};
export type PersonalStatsItemsItemsUsed = {
    "books": Integer;
    "boosters": Integer;
    "consumables": Integer;
    "candy": Integer;
    "alcohol": Integer;
    "energy_drinks": Integer;
    "stat_enhancers": Integer;
    "easter_eggs": Integer;
};
export type PersonalStatsItemsPopularItems = {
    "found": {
        "dump": Integer;
    };
    "used": {
        "books": Integer;
        "boosters": Integer;
        "consumables": Integer;
        "candy": Integer;
        "alcohol": Integer;
        "energy_drinks": Integer;
        "stat_enhancers": Integer;
        "easter_eggs": Integer;
    };
};
export type PersonalStatsItemsPopularItemsFound = {
    "dump": Integer;
};
export type PersonalStatsItemsPopularItemsUsed = {
    "books": Integer;
    "boosters": Integer;
    "consumables": Integer;
    "candy": Integer;
    "alcohol": Integer;
    "energy_drinks": Integer;
    "stat_enhancers": Integer;
    "easter_eggs": Integer;
};
export type PersonalStatsJailJail = {
    "times_jailed": Integer;
    "busts": {
        "success": Integer;
        "fails": Integer;
    };
    "bails": {
        "amount": Integer;
        "fees": Integer;
    };
};
export type PersonalStatsJailJailBails = {
    "amount": Integer;
    "fees": Integer;
};
export type PersonalStatsJailJailBusts = {
    "success": Integer;
    "fails": Integer;
};
export type PersonalStatsJobsExtendedJobs = {
    "job_points_used": Integer;
    "trains_received": Integer;
    "stats": {
        "manual": Integer;
        "intelligence": Integer;
        "endurance": Integer;
        "total": Integer;
    };
};
export type PersonalStatsJobsExtendedJobsStats = {
    "manual": Integer;
    "intelligence": Integer;
    "endurance": Integer;
    "total": Integer;
};
export type PersonalStatsJobsPublicJobs = {
    "job_points_used": Integer;
    "trains_received": Integer;
};
export type PersonalStatsMissionsMissions = {
    "missions": Integer;
    "contracts": {
        "total": Integer;
        "duke": Integer;
    };
    "credits": Integer;
};
export type PersonalStatsMissionsMissionsContracts = {
    "total": Integer;
    "duke": Integer;
};
export type PersonalStatsNetworthExtendedNetworth = {
    "total": Integer;
    "wallet": Integer;
    "vaults": Integer;
    "bank": Integer;
    "overseas_bank": Integer;
    "points": Integer;
    "inventory": Integer;
    "display_case": Integer;
    "bazaar": Integer;
    "item_market": Integer;
    "property": Integer;
    "stock_market": Integer;
    "auction_house": Integer;
    "bookie": Integer;
    "company": Integer;
    "enlisted_cars": Integer;
    "piggy_bank": Integer;
    "pending": Integer;
    "loans": Integer;
    "unpaid_fees": Integer;
};
export type PersonalStatsNetworthPublicNetworth = {
    "total": Integer;
};
export type PersonalStatsOtherOther = {
    "activity": {
        "time": Integer;
        "streak": {
            "best": Integer;
            "current": Integer;
        };
    };
    "awards": Integer;
    "merits_bought": Integer;
    "refills": {
        "energy": Integer;
        "nerve": Integer;
        "token": Integer;
    };
    "donator_days": Integer;
    "ranked_war_wins": Integer;
};
export type PersonalStatsOtherOtherActivity = {
    "time": Integer;
    "streak": {
        "best": Integer;
        "current": Integer;
    };
};
export type PersonalStatsOtherOtherActivityStreak = {
    "best": Integer;
    "current": Integer;
};
export type PersonalStatsOtherOtherRefills = {
    "energy": Integer;
    "nerve": Integer;
    "token": Integer;
};
export type PersonalStatsOtherPopularOther = {
    "activity": {
        "time": Integer;
        "streak": {
            "best": Integer;
            "current": Integer;
        };
    };
    "awards": Integer;
    "merits_bought": Integer;
    "refills": {
        "energy": Integer;
        "nerve": Integer;
    };
    "donator_days": Integer;
    "ranked_war_wins": Integer;
};
export type PersonalStatsOtherPopularOtherActivity = {
    "time": Integer;
    "streak": {
        "best": Integer;
        "current": Integer;
    };
};
export type PersonalStatsOtherPopularOtherActivityStreak = {
    "best": Integer;
    "current": Integer;
};
export type PersonalStatsOtherPopularOtherRefills = {
    "energy": Integer;
    "nerve": Integer;
};
export type PersonalStatsRacingRacing = {
    "skill": Integer;
    "points": Integer;
    "races": {
        "entered": Integer;
        "won": Integer;
    };
};
export type PersonalStatsRacingRacingRaces = {
    "entered": Integer;
    "won": Integer;
};
export type PersonalStatsTradingTrading = {
    "items": {
        "bought": {
            "market": Integer;
            "shops": Integer;
        };
        "auctions": {
            "won": Integer;
            "sold": Integer;
        };
        "sent": Integer;
    };
    "trades": Integer;
    "points": {
        "bought": Integer;
        "sold": Integer;
    };
    "bazaar": {
        "customers": Integer;
        "sales": Integer;
        "profit": Integer;
    };
    "item_market"?: {
        "customers": Integer;
        "sales": Integer;
        "revenue": Integer;
        "fees": Integer;
    } | null;
};
export type PersonalStatsTradingTradingBazaar = {
    "customers": Integer;
    "sales": Integer;
    "profit": Integer;
};
export type PersonalStatsTradingTradingItemMarket = {
    "customers": Integer;
    "sales": Integer;
    "revenue": Integer;
    "fees": Integer;
};
export type PersonalStatsTradingTradingItems = {
    "bought": {
        "market": Integer;
        "shops": Integer;
    };
    "auctions": {
        "won": Integer;
        "sold": Integer;
    };
    "sent": Integer;
};
export type PersonalStatsTradingTradingItemsAuctions = {
    "won": Integer;
    "sold": Integer;
};
export type PersonalStatsTradingTradingItemsBought = {
    "market": Integer;
    "shops": Integer;
};
export type PersonalStatsTradingTradingPoints = {
    "bought": Integer;
    "sold": Integer;
};
export type PersonalStatsTravelPopularTravel = {
    "total": Integer;
    "time_spent": Integer;
};
export type PersonalStatsTravelTravel = {
    "total": Integer;
    "time_spent": Integer;
    "items_bought": Integer;
    "hunting": {
        "skill": Integer;
    };
    "attacks_won": Integer;
    "defends_lost": Integer;
    "argentina": Integer;
    "canada": Integer;
    "cayman_islands": Integer;
    "china": Integer;
    "hawaii": Integer;
    "japan": Integer;
    "mexico": Integer;
    "united_arab_emirates": Integer;
    "united_kingdom": Integer;
    "south_africa": Integer;
    "switzerland": Integer;
};
export type PersonalStatsTravelTravelHunting = {
    "skill": Integer;
};
export type PointsMarketResponsePointsmarketItem = {
    "id": Integer;
    "quantity": Integer;
    "cost": Integer;
    "total_cost": Integer;
};
export type PropertySelectionNameVariant1 = "property" | "lookup" | "timestamp" | (string & {});
export type RaceCarUpgradeCost = {
    "points": Integer;
    "cash": Integer;
};
export type RaceCarUpgradeEffects = {
    "top_speed": Integer;
    "acceleration": Integer;
    "braking": Integer;
    "handling": Integer;
    "safety": Integer;
    "dirt": Integer;
    "tarmac": Integer;
};
export type RaceParticipants = {
    "minimum": Integer;
    "maximum": Integer;
    "current": Integer;
};
export type RaceRequirements = {
    "car_class": (RaceClassEnum) | (null);
    "driver_class": (RaceClassEnum) | (null);
    "car_item_id": (ItemId) | (null);
    "requires_stock_car": boolean;
    "requires_password": boolean;
    "join_fee": Integer;
};
export type RaceSchedule = {
    "join_from": Integer;
    "join_until": Integer;
    "start": Integer;
    "end": (Integer) | (null);
};
export type RacingRaceDetailsParticipants = {
    "minimum": Integer;
    "maximum": Integer;
    "current": Integer;
};
export type RacingRaceDetailsRequirements = {
    "car_class": (RaceClassEnum) | (null);
    "driver_class": (RaceClassEnum) | (null);
    "car_item_id": (ItemId) | (null);
    "requires_stock_car": boolean;
    "requires_password": boolean;
    "join_fee": Integer;
};
export type RacingRaceDetailsSchedule = {
    "join_from": Integer;
    "join_until": Integer;
    "start": Integer;
    "end": (Integer) | (null);
};
export type RacingSelectionNameVariant1 = "cars" | "carupgrades" | "race" | "races" | "records" | "tracks" | "lookup" | "timestamp" | (string & {});
export type ReportAnonymousBountiesBountiesItem = {
    "text": string;
    "bounty": Integer;
    "user": ({
        "id": UserId;
        "name": string;
    }) | (null);
};
export type ReportAnonymousBountiesBountiesItemUser = {
    "id": UserId;
    "name": string;
};
export type ReportCompanyFinancialsWages = {
    "highest": Integer;
    "lowest": Integer;
    "average": Integer;
};
export type ReportReport2 = (ReportMoney) | (ReportStats) | (ReportMostWanted) | (ReportHistory) | (ReportFriendOrFoe) | (ReportCompanyFinancials) | (ReportTrueLevel) | (ReportStockAnalysis) | (ReportAnonymousBounties) | (ReportInvestment);
export type ReportReportReport = (ReportMoney) | (ReportStats) | (ReportMostWanted) | (ReportHistory) | (ReportFriendOrFoe) | (ReportCompanyFinancials) | (ReportTrueLevel) | (ReportStockAnalysis) | (ReportAnonymousBounties) | (ReportInvestment);
export type ReportStockAnalysisItemsItem = {
    "country": CountryEnum;
    "item": {
        "id": ItemId;
        "name": string;
        "stock": Integer;
        "price": Integer;
        "value": Integer;
        "due": (Integer) | (null);
    };
    "trip_duration": Integer;
    "hourly_profit": Integer;
    "restock_timestamp": (Integer) | (null);
};
export type ReportStockAnalysisItemsItemItem = {
    "id": ItemId;
    "name": string;
    "stock": Integer;
    "price": Integer;
    "value": Integer;
    "due": (Integer) | (null);
};
export type ReviveReviver = {
    "id": UserId;
    "name": string;
    "faction": ({
        "id": FactionId;
        "name": string;
    }) | (null); /** Entries before 16/06/2025 will have this field set as null. */
    "skill": (number) | (null);
};
export type ReviveReviverFaction = {
    "id": FactionId;
    "name": string;
};
export type ReviveSimplifiedReviver = {
    "id": UserId;
    "faction_id": (FactionId) | (null);
};
export type ReviveSimplifiedTarget = {
    "id": UserId;
    "faction_id": (FactionId) | (null);
    "hospital_reason": string;
    "early_discharge": boolean;
    "last_action": Integer;
    "online_status": string;
};
export type ReviveTarget = {
    "id": UserId;
    "name": string;
    "faction": ({
        "id": FactionId;
        "name": string;
    }) | (null);
    "hospital_reason": string;
    "early_discharge": boolean;
    "last_action": Integer;
    "online_status": string;
};
export type ReviveTargetFaction = {
    "id": FactionId;
    "name": string;
};
export type TornCalendarResponseCalendar = {
    "competitions": Array<TornCalendarActivity>;
    "events": Array<TornCalendarActivity>;
};
export type TornCityShopItemStock = {
    "current": Integer;
    "default": Integer;
};
export type TornCityStatsResponseStats = {
    "users": {
        "total": Integer;
        "male": Integer;
        "female": Integer;
        "enby": Integer;
        "married": Integer;
    };
    "items": {
        "found_in_city": Integer;
        "found_in_dump": Integer;
        "trashed": Integer;
        "total": Integer;
    };
    "trading": {
        "sold_on_market": Integer;
        "sold_in_bazaar": Integer;
        "sold_points": Integer;
        "bazaar_profit": Integer;
        "auctions": Integer;
        "trades": Integer;
        "items_sent": Integer;
    };
    "currency": {
        "money_on_hand": Integer;
        "money_on_hand_average": Integer;
        "money_in_bank": Integer;
        "points_total": Integer;
        "points_players": Integer;
        "points_factions": Integer;
        "points_market": Integer;
        "points_used": Integer;
        "points_bought": Integer;
        "points_average_cost": Integer;
    };
    "attacking": {
        "attacks_won": Integer;
        "attacks_lost": Integer;
        "attacks_stalemated": Integer;
        "attacks_stealthed": Integer;
        "escapes": Integer;
        "hits": Integer;
        "misses": Integer;
        "critical_hits": Integer;
        "rounds_fired": Integer;
        "money_mugged": Integer;
        "respect_gained": Integer;
        "wars_ranked": Integer;
        "wars_territory": Integer;
        "wars_raid": Integer;
    };
    "jobs": {
        "army": Integer;
        "grocer": Integer;
        "casino": Integer;
        "education": Integer;
        "medical": Integer;
        "law": Integer;
        "company": Integer;
        "unemployed": Integer;
    };
    "jail": {
        "jailings": Integer;
        "busts": Integer;
        "busts_failed": Integer;
        "bails": Integer;
        "bails_spent": Integer;
    };
    "hospital": {
        "trips": Integer;
        "medical_items_used": Integer;
        "revives": Integer;
    };
    "drugs": {
        "total_used": Integer;
        "overdoses": Integer;
        "cannabis": Integer;
        "ecstasy": Integer;
        "ketamine": Integer;
        "lsd": Integer;
        "opium": Integer;
        "shrooms": Integer;
        "speed": Integer;
        "pcp": Integer;
        "xanax": Integer;
        "vicodin": Integer;
    };
    "traveling": {
        "items_bought_abroad": Integer;
        "total_trips": Integer;
        "argentina": Integer;
        "mexico": Integer;
        "united_arab_emirates": Integer;
        "hawaii": Integer;
        "japan": Integer;
        "united_kingdom": Integer;
        "south_africa": Integer;
        "switzerland": Integer;
        "china": Integer;
        "cayman_islands": Integer;
        "canada": Integer;
    };
    "bounties": {
        "placed": Integer;
        "money_spent": Integer;
    };
    "crimes": {
        "total": Integer;
        "today": Integer;
        "jail_sentences": Integer;
    };
    "communication": {
        "messages": Integer;
        "total_messages": Integer; /** Replaced with 'mails_friends' field. Will be removed on 1st of January 2027. */
        "friends"?: Integer | null;
        "mails_friends"?: Integer | null; /** Replaced with 'mails_coworkers' field. Will be removed on 1st of January 2027. */
        "coworkers"?: Integer | null;
        "mails_coworkers"?: Integer | null; /** Replaced with 'mails_spouses' field. Will be removed on 1st of January 2027. */
        "spouses"?: Integer | null;
        "mails_spouses"?: Integer | null;
        "mails_faction": Integer;
        "mails_total": Integer;
        "chats": Integer;
        "articles": Integer;
        "article_views": Integer;
        "article_reads": Integer;
        "classified_ads_placed": Integer;
        "personals_placed": Integer;
        "events": Integer;
        "total_events": Integer;
        "forum_posts": Integer;
        "forum_threads": Integer;
        "forum_likes": Integer;
        "forum_dislikes": Integer;
    };
    "other": {
        "logins": Integer;
        "years_played": Integer;
        "merits_bought": Integer;
        "energy_refills": Integer;
        "company_trains": Integer;
        "stat_enhancers_used": Integer;
        "gym_trains": Integer;
        "users_daily": Integer;
    };
};
export type TornCityStatsResponseStatsAttacking = {
    "attacks_won": Integer;
    "attacks_lost": Integer;
    "attacks_stalemated": Integer;
    "attacks_stealthed": Integer;
    "escapes": Integer;
    "hits": Integer;
    "misses": Integer;
    "critical_hits": Integer;
    "rounds_fired": Integer;
    "money_mugged": Integer;
    "respect_gained": Integer;
    "wars_ranked": Integer;
    "wars_territory": Integer;
    "wars_raid": Integer;
};
export type TornCityStatsResponseStatsBounties = {
    "placed": Integer;
    "money_spent": Integer;
};
export type TornCityStatsResponseStatsCommunication = {
    "messages": Integer;
    "total_messages": Integer; /** Replaced with 'mails_friends' field. Will be removed on 1st of January 2027. */
    "friends"?: Integer | null;
    "mails_friends"?: Integer | null; /** Replaced with 'mails_coworkers' field. Will be removed on 1st of January 2027. */
    "coworkers"?: Integer | null;
    "mails_coworkers"?: Integer | null; /** Replaced with 'mails_spouses' field. Will be removed on 1st of January 2027. */
    "spouses"?: Integer | null;
    "mails_spouses"?: Integer | null;
    "mails_faction": Integer;
    "mails_total": Integer;
    "chats": Integer;
    "articles": Integer;
    "article_views": Integer;
    "article_reads": Integer;
    "classified_ads_placed": Integer;
    "personals_placed": Integer;
    "events": Integer;
    "total_events": Integer;
    "forum_posts": Integer;
    "forum_threads": Integer;
    "forum_likes": Integer;
    "forum_dislikes": Integer;
};
export type TornCityStatsResponseStatsCrimes = {
    "total": Integer;
    "today": Integer;
    "jail_sentences": Integer;
};
export type TornCityStatsResponseStatsCurrency = {
    "money_on_hand": Integer;
    "money_on_hand_average": Integer;
    "money_in_bank": Integer;
    "points_total": Integer;
    "points_players": Integer;
    "points_factions": Integer;
    "points_market": Integer;
    "points_used": Integer;
    "points_bought": Integer;
    "points_average_cost": Integer;
};
export type TornCityStatsResponseStatsDrugs = {
    "total_used": Integer;
    "overdoses": Integer;
    "cannabis": Integer;
    "ecstasy": Integer;
    "ketamine": Integer;
    "lsd": Integer;
    "opium": Integer;
    "shrooms": Integer;
    "speed": Integer;
    "pcp": Integer;
    "xanax": Integer;
    "vicodin": Integer;
};
export type TornCityStatsResponseStatsHospital = {
    "trips": Integer;
    "medical_items_used": Integer;
    "revives": Integer;
};
export type TornCityStatsResponseStatsItems = {
    "found_in_city": Integer;
    "found_in_dump": Integer;
    "trashed": Integer;
    "total": Integer;
};
export type TornCityStatsResponseStatsJail = {
    "jailings": Integer;
    "busts": Integer;
    "busts_failed": Integer;
    "bails": Integer;
    "bails_spent": Integer;
};
export type TornCityStatsResponseStatsJobs = {
    "army": Integer;
    "grocer": Integer;
    "casino": Integer;
    "education": Integer;
    "medical": Integer;
    "law": Integer;
    "company": Integer;
    "unemployed": Integer;
};
export type TornCityStatsResponseStatsOther = {
    "logins": Integer;
    "years_played": Integer;
    "merits_bought": Integer;
    "energy_refills": Integer;
    "company_trains": Integer;
    "stat_enhancers_used": Integer;
    "gym_trains": Integer;
    "users_daily": Integer;
};
export type TornCityStatsResponseStatsTrading = {
    "sold_on_market": Integer;
    "sold_in_bazaar": Integer;
    "sold_points": Integer;
    "bazaar_profit": Integer;
    "auctions": Integer;
    "trades": Integer;
    "items_sent": Integer;
};
export type TornCityStatsResponseStatsTraveling = {
    "items_bought_abroad": Integer;
    "total_trips": Integer;
    "argentina": Integer;
    "mexico": Integer;
    "united_arab_emirates": Integer;
    "hawaii": Integer;
    "japan": Integer;
    "united_kingdom": Integer;
    "south_africa": Integer;
    "switzerland": Integer;
    "china": Integer;
    "cayman_islands": Integer;
    "canada": Integer;
};
export type TornCityStatsResponseStatsUsers = {
    "total": Integer;
    "male": Integer;
    "female": Integer;
    "enby": Integer;
    "married": Integer;
};
export type TornCompanyPositionWorkingStats = {
    "required": {
        "intelligence": Integer;
        "manual_labor": Integer;
        "endurance": Integer;
    };
    "daily_gains": {
        "intelligence": Integer;
        "manual_labor": Integer;
        "endurance": Integer;
    };
};
export type TornCompanyPositionWorkingStatsDailyGains = {
    "intelligence": Integer;
    "manual_labor": Integer;
    "endurance": Integer;
};
export type TornCompanyPositionWorkingStatsRequired = {
    "intelligence": Integer;
    "manual_labor": Integer;
    "endurance": Integer;
};
export type TornEducationRewardsWorkingStats = {
    "manual_labor": (Integer) | (null);
    "intelligence": (Integer) | (null);
    "endurance": (Integer) | (null);
};
export type TornEliminationTeamCaptains = {
    "captain": (TornEliminationTeamCaptain) | (null);
    "vice_captains": Array<TornEliminationTeamCaptain>;
};
export type TornFactionTreeBranchUpgradesItem = {
    "name": string;
    "level": Integer;
    "ability": string;
    "cost": Integer;
    "challenge": ({
        "description": string;
        "amount_required": Integer;
        "stat": FactionStatEnum;
    }) | (null);
};
export type TornFactionTreeBranchUpgradesItemChallenge = {
    "description": string;
    "amount_required": Integer;
    "stat": FactionStatEnum;
};
export type TornHeadlineImportance = "normal" | "urgent" | (string & {});
export type TornHofBasicValue = (Integer) | (string) | (number);
export type TornHofWithOffensesValue = (Integer) | (string) | (number);
export type TornHonorType = {
    "id": Integer;
    "title": HonorTypeEnum;
};
export type TornItemDetails2 = (TornItemWeaponDetails) | (TornItemArmorDetails);
export type TornItemDetailsDeprecatedRarity = "yellow" | "orange" | "red" | (string & {});
export type TornItemDetailsRarity = "yellow" | "orange" | "red" | (string & {});
export type TornItemDetailsResponseItemdetails = (Array<TornItemDetails>) | (TornItemDetailsDeprecated);
export type TornItemValue = {
    "vendor"?: ({
        "country": string;
        "name": string;
    }) | (null) | null;
    "shops": Array<TornItemShop>; /** This field is replaced with shops array and will be removed on 1st of January 2027. */
    "buy_price"?: (Integer) | (null) | null; /** This field is replaced with shops array and will be removed on 1st of January 2027. */
    "sell_price"?: (Integer) | (null) | null;
    "market_price": Integer;
};
export type TornItemValueVendor = {
    "country": string;
    "name": string;
};
export type TornItemWeaponDetailsAmmo = {
    "id": AmmoId;
    "name": string;
    "magazine_rounds": Integer;
    "rate_of_fire": {
        "minimum": Integer;
        "maximum": Integer;
    };
};
export type TornItemWeaponDetailsAmmoRateOfFire = {
    "minimum": Integer;
    "maximum": Integer;
};
export type TornMedalType = {
    "id": string;
    "title": MedalTypeEnum;
};
export type TornPokerTableBlinds = {
    "big": Integer;
    "small": Integer;
};
export type TornPokerTablePlayers = {
    "current": Integer;
    "maximum": Integer;
};
export type TornPropertiesPropertiesItem = {
    "id": PropertyTypeId;
    "name": string;
    "cost": Integer;
    "happy": Integer;
    "upkeep": Integer;
    "modifications": Array<PropertyModificationEnum>;
    "staff": Array<PropertyStaffEnum>;
};
export type TornRockPaperScissorsResponseRockpaperscissorsItem = {
    "type": "rock" | "paper" | "scissors" | (string & {});
    "count": Integer;
};
export type TornRockPaperScissorsResponseRockpaperscissorsItemType = "rock" | "paper" | "scissors" | (string & {});
export type TornSelectionNameVariant1 = "attacklog" | "bank" | "bounties" | "calendar" | "cards" | "cityshops" | "companies" | "crimes" | "education" | "elimination" | "eliminationteam" | "factionhof" | "factiontree" | "gyms" | "halloween" | "headlines" | "hof" | "honors" | "itemammo" | "itembonuses" | "itemdetails" | "itemmods" | "items" | "itemstats" | "logcategories" | "logtypes" | "medals" | "merits" | "museum" | "organizedcrimes" | "pokertables" | "properties" | "rankedwartemplates" | "rockpaperscissors" | "searchforcash" | "shoplifting" | "stats" | "stocks" | "subcrimes" | "territory" | "lookup" | "timestamp" | "competition" | "organisedcrimes" | (string & {});
export type TornStockBonus = {
    "passive": boolean;
    "frequency": Integer;
    "requirement": Integer;
    "description": string;
};
export type TornStockDetailedBonus = {
    "passive": boolean;
    "frequency": Integer;
    "requirement": Integer;
    "description": string;
};
export type TornStockDetailedChart = {
    "performance": {
        "last_hour": TornStockPerformance;
        "last_day": TornStockPerformance;
        "last_week": TornStockPerformance;
        "last_month": TornStockPerformance;
        "last_year": TornStockPerformance;
        "all_time": TornStockPerformance;
    };
    "history": Array<TornStockHistory>;
};
export type TornStockDetailedChartPerformance = {
    "last_hour": TornStockPerformance;
    "last_day": TornStockPerformance;
    "last_week": TornStockPerformance;
    "last_month": TornStockPerformance;
    "last_year": TornStockPerformance;
    "all_time": TornStockPerformance;
};
export type TornStockDetailedImages = {
    "logo": string;
    "full": string;
};
export type TornStockDetailedMarket = {
    "price": number;
    "cap": Integer;
    "shares": Integer;
    "investors": Integer;
};
export type TornStockImages = {
    "logo": string;
    "full": string;
};
export type TornStockMarket = {
    "price": number;
    "cap": Integer;
    "shares": Integer;
    "investors": Integer;
};
export type TradeItemCompanyDetails = {
    "id": CompanyId;
    "name": string;
    "value": Integer;
};
export type TradeItemCompanyType = "Company" | (string & {});
export type TradeItemFactionDetails = {
    "id": FactionId;
    "name": string;
    "respect": Integer;
};
export type TradeItemFactionType = "Faction" | (string & {});
export type TradeItemItemDetails = {
    "id": ItemId;
    "uid": (ItemUid) | (null);
    "amount": Integer;
};
export type TradeItemItemType = "Item" | (string & {});
export type TradeItemMoneyDetails = {
    "amount": Integer;
};
export type TradeItemMoneyType = "Money" | (string & {});
export type TradeItemNapDetails = {
    "days": Integer;
    "factions": Array<UserFactionBasic>;
};
export type TradeItemNapType = "NAP" | (string & {});
export type TradeItemPropertyDetails = {
    "id": PropertyId;
    "happiness": Integer;
};
export type TradeItemPropertyType = "Property" | (string & {});
export type UserArmouryItemDetailsRarity = "yellow" | "orange" | "red" | (string & {});
export type UserAuctionHouseListingItem = (AuctionHouseStackableItem) | (TornItemDetails);
export type UserBattleStatsResponseBattlestats = {
    "strength": UserBattleStatDetail;
    "defense": UserBattleStatDetail;
    "speed": UserBattleStatDetail;
    "dexterity": UserBattleStatDetail;
    "total": Integer;
};
export type UserBloodTypeType = "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-" | (string & {});
export type UserCasinoResponseCasino = {
    "tokens": Integer;
    "streak": Integer;
};
export type UserCompanyPointsCompany = {
    "id": CompanyTypeId;
    "name": string;
};
export type UserCompanyType = "company" | (string & {});
export type UserCompetitionEasterEggsName = "Easter Egg Hunt" | (string & {});
export type UserCompetitionEliminationName = "Elimination" | (string & {});
export type UserCompetitionHalloweenBasket = {
    "id": ItemId;
    "name": string;
};
export type UserCompetitionHalloweenName = "Halloween" | (string & {});
export type UserCompetitionResponseCompetition = (UserCompetitionHalloween) | (UserCompetitionEasterEggs) | (UserCompetitionRps) | (UserCompetitionElimination);
export type UserCompetitionRpsHp = {
    "current": Integer;
    "maximum": Integer;
};
export type UserCompetitionRpsName = "Rock, Paper, Scissors" | (string & {});
export type UserCooldownsResponseCooldowns = {
    "drug": Integer;
    "medical": Integer;
    "booster": Integer;
};
export type UserCrimeDetailsBootleggingDvdSales = {
    "action": Integer;
    "comedy": Integer;
    "drama": Integer;
    "fantasy": Integer;
    "horror": Integer;
    "romance": Integer;
    "thriller": Integer;
    "sci_fi": Integer;
    "total": Integer;
    "earnings": Integer;
};
export type UserCrimeDetailsBootleggingOnlineStore = {
    "earnings": Integer;
    "visits": Integer;
    "customers": Integer;
    "sales": Integer;
};
export type UserCrimeDetailsCardSkimmingCardDetails = {
    "recoverable": Integer;
    "recovered": Integer;
    "sold": Integer;
    "lost": Integer;
    "areas": Array<{
        "id": Integer;
        "amount": Integer;
    }>;
};
export type UserCrimeDetailsCardSkimmingCardDetailsAreasItem = {
    "id": Integer;
    "amount": Integer;
};
export type UserCrimeDetailsCardSkimmingSkimmers = {
    "active": Integer;
    "most_lucrative": Integer;
    "oldest_recovered": Integer;
    "lost": Integer;
};
export type UserCrimeDetailsScammingConcerns = {
    "attempts": Integer;
    "resolved": Integer;
};
export type UserCrimeDetailsScammingEmails = {
    "scraper": Integer;
    "phisher": Integer;
};
export type UserCrimeDetailsScammingPayouts = {
    "low": Integer;
    "medium": Integer;
    "high": Integer;
};
export type UserCrimeDetailsScammingZones = {
    "red": Integer;
    "neutral": Integer;
    "concern": Integer;
    "sensitivity": Integer;
    "temptation": Integer;
    "hesitation": Integer;
    "low_reward": Integer;
    "medium_reward": Integer;
    "high_reward": Integer;
};
export type UserCrimeMiscellaneous = (UserCrimeDetailsBootlegging) | (UserCrimeDetailsGraffiti) | (UserCrimeDetailsShoplifting) | (UserCrimeDetailsCardSkimming) | (UserCrimeDetailsHustling) | (UserCrimeDetailsCracking) | (UserCrimeDetailsScamming);
export type UserCriminalRecordResponseCriminalrecord = (UserCriminalRecordV2) | (UserCriminalRecordV1);
export type UserCriminalRecordV1Version = "v1" | (string & {});
export type UserCriminalRecordV2Version = "v2" | (string & {});
export type UserDiscordResponseDiscord = {
    "discord_id": DiscordId;
    "user_id": UserId;
};
export type UserEquipmentRarity = "yellow" | "orange" | "red" | (string & {});
export type UserGymResponseGym = {
    "id": GymId;
    "name": string;
    "unlocked_gyms": Array<UserUnlockedGym>;
};
export type UserHalloweenTreats = {
    "total": Integer;
    "current": Integer;
};
export type UserIconsResponseIcons = (Array<UserIconPrivate>) | (Array<UserIconPublic>);
export type UserItemMarkeListingItemDetailsRarity = "yellow" | "orange" | "red" | (string & {});
export type UserJobPointsResponseJobpoints = {
    "jobs": {
        "army": Integer;
        "casino": Integer;
        "education": Integer;
        "grocer": Integer;
        "law": Integer;
        "medical": Integer;
    };
    "companies": Array<UserCompanyPoints>;
};
export type UserJobPointsResponseJobpointsJobs = {
    "army": Integer;
    "casino": Integer;
    "education": Integer;
    "grocer": Integer;
    "law": Integer;
    "medical": Integer;
};
export type UserJobPosition = (JobPositionArmyEnum) | (JobPositionGrocerEnum) | (JobPositionCasinoEnum) | (JobPositionMedicalEnum) | (JobPositionLawEnum) | (JobPositionEducationEnum);
export type UserJobResponseJob = (UserJob) | (UserCompany);
export type UserJobType = "job" | (string & {});
export type UserLogDetails = {
    "id": LogId;
    "title": string;
    "category": string;
};
export type UserMissionsResponseMissions = {
    "credits": Integer;
    "givers": Array<{
        "id": UserId;
        "name": string;
        "contracts": Array<{
            "title": string;
            "difficulty": MissionDifficultyEnum;
            "status": MissionStatusEnum;
            "created_at": Integer; /** Null if the status is 'Available'. */
            "started_at": (Integer) | (null); /** Null if the status is not 'Accepted'. */
            "expires_at": (Integer) | (null); /** Null if the status is not 'Failed' or 'Completed'. */
            "completed_at": (Integer) | (null); /** Null if the status is not 'Completed'. */
            "rewards": ({
                "money": Integer;
                "credits": Integer;
            }) | (null);
        }>;
    }>;
    "rewards": Array<{
        "type": (MissionRewardUpgrade) | (string); /** The response depends on the 'type' value. */
        "details": (MissionRewardDetailsAmmo) | (MissionRewardDetailsUpgrade) | (MissionRewardDetailsItem);
        "amount": Integer;
        "cost": Integer;
        "expires_at": Integer;
    }>;
};
export type UserMissionsResponseMissionsGiversItem = {
    "id": UserId;
    "name": string;
    "contracts": Array<{
        "title": string;
        "difficulty": MissionDifficultyEnum;
        "status": MissionStatusEnum;
        "created_at": Integer; /** Null if the status is 'Available'. */
        "started_at": (Integer) | (null); /** Null if the status is not 'Accepted'. */
        "expires_at": (Integer) | (null); /** Null if the status is not 'Failed' or 'Completed'. */
        "completed_at": (Integer) | (null); /** Null if the status is not 'Completed'. */
        "rewards": ({
            "money": Integer;
            "credits": Integer;
        }) | (null);
    }>;
};
export type UserMissionsResponseMissionsGiversItemContractsItem = {
    "title": string;
    "difficulty": MissionDifficultyEnum;
    "status": MissionStatusEnum;
    "created_at": Integer; /** Null if the status is 'Available'. */
    "started_at": (Integer) | (null); /** Null if the status is not 'Accepted'. */
    "expires_at": (Integer) | (null); /** Null if the status is not 'Failed' or 'Completed'. */
    "completed_at": (Integer) | (null); /** Null if the status is not 'Completed'. */
    "rewards": ({
        "money": Integer;
        "credits": Integer;
    }) | (null);
};
export type UserMissionsResponseMissionsGiversItemContractsItemRewards = {
    "money": Integer;
    "credits": Integer;
};
export type UserMissionsResponseMissionsRewardsItem = {
    "type": (MissionRewardUpgrade) | (string); /** The response depends on the 'type' value. */
    "details": (MissionRewardDetailsAmmo) | (MissionRewardDetailsUpgrade) | (MissionRewardDetailsItem);
    "amount": Integer;
    "cost": Integer;
    "expires_at": Integer;
};
export type UserMissionsResponseMissionsRewardsItemDetails = (MissionRewardDetailsAmmo) | (MissionRewardDetailsUpgrade) | (MissionRewardDetailsItem);
export type UserMissionsResponseMissionsRewardsItemType = (MissionRewardUpgrade) | (string);
export type UserMoneyResponseMoney = {
    "points": Integer;
    "wallet": Integer;
    "company": Integer;
    "vault": Integer;
    "cayman_bank": Integer;
    "city_bank": ({
        "amount": Integer;
        "profit": Integer; /** Initial duration in days. */
        "duration": Integer;
        "interest_rate": number;
        "until": Integer;
        "invested_at": Integer;
    }) | (null);
    "faction": ({
        "money": Integer;
        "points": Integer;
    }) | (null);
    "daily_networth": Integer;
};
export type UserMoneyResponseMoneyCityBank = {
    "amount": Integer;
    "profit": Integer; /** Initial duration in days. */
    "duration": Integer;
    "interest_rate": number;
    "until": Integer;
    "invested_at": Integer;
};
export type UserMoneyResponseMoneyFaction = {
    "money": Integer;
    "points": Integer;
};
export type UserNetworthResponseNetworth = {
    "money": {
        "pending": Integer;
        "wallet": Integer;
        "vault": Integer;
        "bookie": Integer;
        "city_bank": Integer;
        "cayman_bank": Integer;
        "piggy_bank": Integer;
        "loans": Integer;
        "unpaid_fees": Integer;
    };
    "items": {
        "inventory": Integer;
        "display_case": Integer;
        "bazaar": Integer;
        "trades": Integer;
        "item_market": Integer;
        "auction_house": Integer;
        "enlisted_cars": Integer;
    };
    "assets": {
        "property": Integer;
        "stock_market": Integer;
        "company": Integer;
    };
    "points": Integer;
    "total": Integer;
    "timestamp": Integer;
};
export type UserNetworthResponseNetworthAssets = {
    "property": Integer;
    "stock_market": Integer;
    "company": Integer;
};
export type UserNetworthResponseNetworthItems = {
    "inventory": Integer;
    "display_case": Integer;
    "bazaar": Integer;
    "trades": Integer;
    "item_market": Integer;
    "auction_house": Integer;
    "enlisted_cars": Integer;
};
export type UserNetworthResponseNetworthMoney = {
    "pending": Integer;
    "wallet": Integer;
    "vault": Integer;
    "bookie": Integer;
    "city_bank": Integer;
    "cayman_bank": Integer;
    "piggy_bank": Integer;
    "loans": Integer;
    "unpaid_fees": Integer;
};
export type UserNotificationsResponseNotifications = {
    "messages": Integer;
    "events": Integer;
    "awards": Integer;
    "competition": Integer;
};
export type UserOrganizedCrimeErrorCode = 27 | (number & {});
export type UserOrganizedCrimeResponseOrganizedCrime = (FactionCrime) | (UserOrganizedCrimeError);
export type UserPerksResponsePerks = {
    "faction": Array<string>;
    "job": Array<string>;
    "property": Array<string>;
    "education": Array<string>;
    "enhancer": Array<string>;
    "book": Array<string>;
    "stock": Array<string>;
    "merit": Array<string>;
};
export type UserPersonalStatsCategoryPersonalstats = (PersonalStatsAttackingPublic) | (PersonalStatsJobsPublic) | (PersonalStatsTrading) | (PersonalStatsJail) | (PersonalStatsHospital) | (PersonalStatsFinishingHits) | (PersonalStatsCommunication) | (PersonalStatsCrimes) | (PersonalStatsBounties) | (PersonalStatsItems) | (PersonalStatsTravel) | (PersonalStatsDrugs) | (PersonalStatsMissions) | (PersonalStatsRacing) | (PersonalStatsNetworthPublic) | (PersonalStatsOther);
export type UserPersonalStatsFullPersonalstats = {
    "attacking": {
        "attacks": {
            "won": Integer;
            "lost": Integer;
            "stalemate": Integer;
            "assist": Integer;
            "stealth": Integer;
        };
        "defends": {
            "won": Integer;
            "lost": Integer;
            "stalemate": Integer;
            "total": Integer;
        };
        "elo": Integer;
        "unarmored_wins": Integer;
        "highest_level_beaten": Integer;
        "escapes": {
            "player": Integer;
            "foes": Integer;
        };
        "killstreak": {
            "best": Integer;
            "current": Integer;
        };
        "hits": {
            "success": Integer;
            "miss": Integer;
            "critical": Integer;
            "one_hit_kills": Integer;
        };
        "damage": {
            "total": Integer;
            "best": Integer;
        };
        "networth": {
            "money_mugged": Integer;
            "largest_mug": Integer;
            "items_looted": Integer;
        };
        "ammunition": {
            "total": Integer;
            "special": Integer;
            "hollow_point": Integer;
            "tracer": Integer;
            "piercing": Integer;
            "incendiary": Integer;
        };
        "faction": {
            "respect": Integer;
            "retaliations": Integer;
            "ranked_war_hits": Integer;
            "raid_hits": Integer;
            "territory": {
                "wall_joins": Integer;
                "wall_clears": Integer;
                "wall_time": Integer;
            };
        };
    };
    "battle_stats": {
        "strength": Integer;
        "defense": Integer;
        "speed": Integer;
        "dexterity": Integer;
        "total": Integer;
    };
    "jobs": {
        "job_points_used": Integer;
        "trains_received": Integer;
        "stats": {
            "manual": Integer;
            "intelligence": Integer;
            "endurance": Integer;
            "total": Integer;
        };
    };
    "trading": {
        "items": {
            "bought": {
                "market": Integer;
                "shops": Integer;
            };
            "auctions": {
                "won": Integer;
                "sold": Integer;
            };
            "sent": Integer;
        };
        "trades": Integer;
        "points": {
            "bought": Integer;
            "sold": Integer;
        };
        "bazaar": {
            "customers": Integer;
            "sales": Integer;
            "profit": Integer;
        };
        "item_market"?: {
            "customers": Integer;
            "sales": Integer;
            "revenue": Integer;
            "fees": Integer;
        } | null;
    };
    "jail": {
        "times_jailed": Integer;
        "busts": {
            "success": Integer;
            "fails": Integer;
        };
        "bails": {
            "amount": Integer;
            "fees": Integer;
        };
    };
    "hospital": {
        "times_hospitalized": Integer;
        "medical_items_used": Integer;
        "blood_withdrawn": Integer;
        "reviving": {
            "skill": Integer;
            "revives": Integer;
            "revives_received": Integer;
        };
    };
    "finishing_hits": {
        "heavy_artillery": Integer;
        "machine_guns": Integer;
        "rifles": Integer;
        "sub_machine_guns": Integer;
        "shotguns": Integer;
        "pistols": Integer;
        "temporary": Integer;
        "piercing": Integer;
        "slashing": Integer;
        "clubbing": Integer;
        "mechanical": Integer;
        "hand_to_hand": Integer;
    };
    "communication": {
        "mails_sent": {
            "total": Integer;
            "friends": Integer;
            "faction": Integer;
            "colleagues": Integer;
            "spouse": Integer;
        };
        "classified_ads": Integer;
        "personals": Integer;
    };
    "crimes": (PersonalStatsCrimesV1) | (PersonalStatsCrimesV2);
    "bounties": {
        "placed": {
            "amount": Integer;
            "value": Integer;
        };
        "collected": {
            "amount": Integer;
            "value": Integer;
        };
        "received": {
            "amount": Integer;
            "value": Integer;
        };
    };
    "investments": {
        "bank": {
            "total": Integer;
            "profit": Integer;
            "current": Integer;
            "time_remaining": Integer;
        };
        "stocks": {
            "profits": Integer;
            "losses": Integer;
            "fees": Integer;
            "net_profits": Integer;
            "payouts": Integer;
        };
    };
    "items": {
        "found": {
            "city": Integer;
            "dump": Integer;
            "easter_eggs": Integer;
        };
        "trashed": Integer;
        "used": {
            "books": Integer;
            "boosters": Integer;
            "consumables": Integer;
            "candy": Integer;
            "alcohol": Integer;
            "energy_drinks": Integer;
            "stat_enhancers": Integer;
            "easter_eggs": Integer;
        };
        "viruses_coded": Integer;
    };
    "travel": {
        "total": Integer;
        "time_spent": Integer;
        "items_bought": Integer;
        "hunting": {
            "skill": Integer;
        };
        "attacks_won": Integer;
        "defends_lost": Integer;
        "argentina": Integer;
        "canada": Integer;
        "cayman_islands": Integer;
        "china": Integer;
        "hawaii": Integer;
        "japan": Integer;
        "mexico": Integer;
        "united_arab_emirates": Integer;
        "united_kingdom": Integer;
        "south_africa": Integer;
        "switzerland": Integer;
    };
    "drugs": {
        "cannabis": Integer;
        "ecstasy": Integer;
        "ketamine": Integer;
        "lsd": Integer;
        "opium": Integer;
        "pcp": Integer;
        "shrooms": Integer;
        "speed": Integer;
        "vicodin": Integer;
        "xanax": Integer;
        "total": Integer;
        "overdoses": Integer;
        "rehabilitations": {
            "amount": Integer;
            "fees": Integer;
        };
    };
    "missions": {
        "missions": Integer;
        "contracts": {
            "total": Integer;
            "duke": Integer;
        };
        "credits": Integer;
    };
    "racing": {
        "skill": Integer;
        "points": Integer;
        "races": {
            "entered": Integer;
            "won": Integer;
        };
    };
    "networth": {
        "total": Integer;
        "wallet": Integer;
        "vaults": Integer;
        "bank": Integer;
        "overseas_bank": Integer;
        "points": Integer;
        "inventory": Integer;
        "display_case": Integer;
        "bazaar": Integer;
        "item_market": Integer;
        "property": Integer;
        "stock_market": Integer;
        "auction_house": Integer;
        "bookie": Integer;
        "company": Integer;
        "enlisted_cars": Integer;
        "piggy_bank": Integer;
        "pending": Integer;
        "loans": Integer;
        "unpaid_fees": Integer;
    };
    "other": {
        "activity": {
            "time": Integer;
            "streak": {
                "best": Integer;
                "current": Integer;
            };
        };
        "awards": Integer;
        "merits_bought": Integer;
        "refills": {
            "energy": Integer;
            "nerve": Integer;
            "token": Integer;
        };
        "donator_days": Integer;
        "ranked_war_wins": Integer;
    };
};
export type UserPersonalStatsFullPersonalstatsAttacking = {
    "attacks": {
        "won": Integer;
        "lost": Integer;
        "stalemate": Integer;
        "assist": Integer;
        "stealth": Integer;
    };
    "defends": {
        "won": Integer;
        "lost": Integer;
        "stalemate": Integer;
        "total": Integer;
    };
    "elo": Integer;
    "unarmored_wins": Integer;
    "highest_level_beaten": Integer;
    "escapes": {
        "player": Integer;
        "foes": Integer;
    };
    "killstreak": {
        "best": Integer;
        "current": Integer;
    };
    "hits": {
        "success": Integer;
        "miss": Integer;
        "critical": Integer;
        "one_hit_kills": Integer;
    };
    "damage": {
        "total": Integer;
        "best": Integer;
    };
    "networth": {
        "money_mugged": Integer;
        "largest_mug": Integer;
        "items_looted": Integer;
    };
    "ammunition": {
        "total": Integer;
        "special": Integer;
        "hollow_point": Integer;
        "tracer": Integer;
        "piercing": Integer;
        "incendiary": Integer;
    };
    "faction": {
        "respect": Integer;
        "retaliations": Integer;
        "ranked_war_hits": Integer;
        "raid_hits": Integer;
        "territory": {
            "wall_joins": Integer;
            "wall_clears": Integer;
            "wall_time": Integer;
        };
    };
};
export type UserPersonalStatsFullPersonalstatsAttackingAmmunition = {
    "total": Integer;
    "special": Integer;
    "hollow_point": Integer;
    "tracer": Integer;
    "piercing": Integer;
    "incendiary": Integer;
};
export type UserPersonalStatsFullPersonalstatsAttackingAttacks = {
    "won": Integer;
    "lost": Integer;
    "stalemate": Integer;
    "assist": Integer;
    "stealth": Integer;
};
export type UserPersonalStatsFullPersonalstatsAttackingDamage = {
    "total": Integer;
    "best": Integer;
};
export type UserPersonalStatsFullPersonalstatsAttackingDefends = {
    "won": Integer;
    "lost": Integer;
    "stalemate": Integer;
    "total": Integer;
};
export type UserPersonalStatsFullPersonalstatsAttackingEscapes = {
    "player": Integer;
    "foes": Integer;
};
export type UserPersonalStatsFullPersonalstatsAttackingFaction = {
    "respect": Integer;
    "retaliations": Integer;
    "ranked_war_hits": Integer;
    "raid_hits": Integer;
    "territory": {
        "wall_joins": Integer;
        "wall_clears": Integer;
        "wall_time": Integer;
    };
};
export type UserPersonalStatsFullPersonalstatsAttackingFactionTerritory = {
    "wall_joins": Integer;
    "wall_clears": Integer;
    "wall_time": Integer;
};
export type UserPersonalStatsFullPersonalstatsAttackingHits = {
    "success": Integer;
    "miss": Integer;
    "critical": Integer;
    "one_hit_kills": Integer;
};
export type UserPersonalStatsFullPersonalstatsAttackingKillstreak = {
    "best": Integer;
    "current": Integer;
};
export type UserPersonalStatsFullPersonalstatsAttackingNetworth = {
    "money_mugged": Integer;
    "largest_mug": Integer;
    "items_looted": Integer;
};
export type UserPersonalStatsFullPersonalstatsBattleStats = {
    "strength": Integer;
    "defense": Integer;
    "speed": Integer;
    "dexterity": Integer;
    "total": Integer;
};
export type UserPersonalStatsFullPersonalstatsBounties = {
    "placed": {
        "amount": Integer;
        "value": Integer;
    };
    "collected": {
        "amount": Integer;
        "value": Integer;
    };
    "received": {
        "amount": Integer;
        "value": Integer;
    };
};
export type UserPersonalStatsFullPersonalstatsBountiesCollected = {
    "amount": Integer;
    "value": Integer;
};
export type UserPersonalStatsFullPersonalstatsBountiesPlaced = {
    "amount": Integer;
    "value": Integer;
};
export type UserPersonalStatsFullPersonalstatsBountiesReceived = {
    "amount": Integer;
    "value": Integer;
};
export type UserPersonalStatsFullPersonalstatsCommunication = {
    "mails_sent": {
        "total": Integer;
        "friends": Integer;
        "faction": Integer;
        "colleagues": Integer;
        "spouse": Integer;
    };
    "classified_ads": Integer;
    "personals": Integer;
};
export type UserPersonalStatsFullPersonalstatsCommunicationMailsSent = {
    "total": Integer;
    "friends": Integer;
    "faction": Integer;
    "colleagues": Integer;
    "spouse": Integer;
};
export type UserPersonalStatsFullPersonalstatsCrimes = (PersonalStatsCrimesV1) | (PersonalStatsCrimesV2);
export type UserPersonalStatsFullPersonalstatsDrugs = {
    "cannabis": Integer;
    "ecstasy": Integer;
    "ketamine": Integer;
    "lsd": Integer;
    "opium": Integer;
    "pcp": Integer;
    "shrooms": Integer;
    "speed": Integer;
    "vicodin": Integer;
    "xanax": Integer;
    "total": Integer;
    "overdoses": Integer;
    "rehabilitations": {
        "amount": Integer;
        "fees": Integer;
    };
};
export type UserPersonalStatsFullPersonalstatsDrugsRehabilitations = {
    "amount": Integer;
    "fees": Integer;
};
export type UserPersonalStatsFullPersonalstatsFinishingHits = {
    "heavy_artillery": Integer;
    "machine_guns": Integer;
    "rifles": Integer;
    "sub_machine_guns": Integer;
    "shotguns": Integer;
    "pistols": Integer;
    "temporary": Integer;
    "piercing": Integer;
    "slashing": Integer;
    "clubbing": Integer;
    "mechanical": Integer;
    "hand_to_hand": Integer;
};
export type UserPersonalStatsFullPersonalstatsHospital = {
    "times_hospitalized": Integer;
    "medical_items_used": Integer;
    "blood_withdrawn": Integer;
    "reviving": {
        "skill": Integer;
        "revives": Integer;
        "revives_received": Integer;
    };
};
export type UserPersonalStatsFullPersonalstatsHospitalReviving = {
    "skill": Integer;
    "revives": Integer;
    "revives_received": Integer;
};
export type UserPersonalStatsFullPersonalstatsInvestments = {
    "bank": {
        "total": Integer;
        "profit": Integer;
        "current": Integer;
        "time_remaining": Integer;
    };
    "stocks": {
        "profits": Integer;
        "losses": Integer;
        "fees": Integer;
        "net_profits": Integer;
        "payouts": Integer;
    };
};
export type UserPersonalStatsFullPersonalstatsInvestmentsBank = {
    "total": Integer;
    "profit": Integer;
    "current": Integer;
    "time_remaining": Integer;
};
export type UserPersonalStatsFullPersonalstatsInvestmentsStocks = {
    "profits": Integer;
    "losses": Integer;
    "fees": Integer;
    "net_profits": Integer;
    "payouts": Integer;
};
export type UserPersonalStatsFullPersonalstatsItems = {
    "found": {
        "city": Integer;
        "dump": Integer;
        "easter_eggs": Integer;
    };
    "trashed": Integer;
    "used": {
        "books": Integer;
        "boosters": Integer;
        "consumables": Integer;
        "candy": Integer;
        "alcohol": Integer;
        "energy_drinks": Integer;
        "stat_enhancers": Integer;
        "easter_eggs": Integer;
    };
    "viruses_coded": Integer;
};
export type UserPersonalStatsFullPersonalstatsItemsFound = {
    "city": Integer;
    "dump": Integer;
    "easter_eggs": Integer;
};
export type UserPersonalStatsFullPersonalstatsItemsUsed = {
    "books": Integer;
    "boosters": Integer;
    "consumables": Integer;
    "candy": Integer;
    "alcohol": Integer;
    "energy_drinks": Integer;
    "stat_enhancers": Integer;
    "easter_eggs": Integer;
};
export type UserPersonalStatsFullPersonalstatsJail = {
    "times_jailed": Integer;
    "busts": {
        "success": Integer;
        "fails": Integer;
    };
    "bails": {
        "amount": Integer;
        "fees": Integer;
    };
};
export type UserPersonalStatsFullPersonalstatsJailBails = {
    "amount": Integer;
    "fees": Integer;
};
export type UserPersonalStatsFullPersonalstatsJailBusts = {
    "success": Integer;
    "fails": Integer;
};
export type UserPersonalStatsFullPersonalstatsJobs = {
    "job_points_used": Integer;
    "trains_received": Integer;
    "stats": {
        "manual": Integer;
        "intelligence": Integer;
        "endurance": Integer;
        "total": Integer;
    };
};
export type UserPersonalStatsFullPersonalstatsJobsStats = {
    "manual": Integer;
    "intelligence": Integer;
    "endurance": Integer;
    "total": Integer;
};
export type UserPersonalStatsFullPersonalstatsMissions = {
    "missions": Integer;
    "contracts": {
        "total": Integer;
        "duke": Integer;
    };
    "credits": Integer;
};
export type UserPersonalStatsFullPersonalstatsMissionsContracts = {
    "total": Integer;
    "duke": Integer;
};
export type UserPersonalStatsFullPersonalstatsNetworth = {
    "total": Integer;
    "wallet": Integer;
    "vaults": Integer;
    "bank": Integer;
    "overseas_bank": Integer;
    "points": Integer;
    "inventory": Integer;
    "display_case": Integer;
    "bazaar": Integer;
    "item_market": Integer;
    "property": Integer;
    "stock_market": Integer;
    "auction_house": Integer;
    "bookie": Integer;
    "company": Integer;
    "enlisted_cars": Integer;
    "piggy_bank": Integer;
    "pending": Integer;
    "loans": Integer;
    "unpaid_fees": Integer;
};
export type UserPersonalStatsFullPersonalstatsOther = {
    "activity": {
        "time": Integer;
        "streak": {
            "best": Integer;
            "current": Integer;
        };
    };
    "awards": Integer;
    "merits_bought": Integer;
    "refills": {
        "energy": Integer;
        "nerve": Integer;
        "token": Integer;
    };
    "donator_days": Integer;
    "ranked_war_wins": Integer;
};
export type UserPersonalStatsFullPersonalstatsOtherActivity = {
    "time": Integer;
    "streak": {
        "best": Integer;
        "current": Integer;
    };
};
export type UserPersonalStatsFullPersonalstatsOtherActivityStreak = {
    "best": Integer;
    "current": Integer;
};
export type UserPersonalStatsFullPersonalstatsOtherRefills = {
    "energy": Integer;
    "nerve": Integer;
    "token": Integer;
};
export type UserPersonalStatsFullPersonalstatsRacing = {
    "skill": Integer;
    "points": Integer;
    "races": {
        "entered": Integer;
        "won": Integer;
    };
};
export type UserPersonalStatsFullPersonalstatsRacingRaces = {
    "entered": Integer;
    "won": Integer;
};
export type UserPersonalStatsFullPersonalstatsTrading = {
    "items": {
        "bought": {
            "market": Integer;
            "shops": Integer;
        };
        "auctions": {
            "won": Integer;
            "sold": Integer;
        };
        "sent": Integer;
    };
    "trades": Integer;
    "points": {
        "bought": Integer;
        "sold": Integer;
    };
    "bazaar": {
        "customers": Integer;
        "sales": Integer;
        "profit": Integer;
    };
    "item_market"?: {
        "customers": Integer;
        "sales": Integer;
        "revenue": Integer;
        "fees": Integer;
    } | null;
};
export type UserPersonalStatsFullPersonalstatsTradingBazaar = {
    "customers": Integer;
    "sales": Integer;
    "profit": Integer;
};
export type UserPersonalStatsFullPersonalstatsTradingItemMarket = {
    "customers": Integer;
    "sales": Integer;
    "revenue": Integer;
    "fees": Integer;
};
export type UserPersonalStatsFullPersonalstatsTradingItems = {
    "bought": {
        "market": Integer;
        "shops": Integer;
    };
    "auctions": {
        "won": Integer;
        "sold": Integer;
    };
    "sent": Integer;
};
export type UserPersonalStatsFullPersonalstatsTradingItemsAuctions = {
    "won": Integer;
    "sold": Integer;
};
export type UserPersonalStatsFullPersonalstatsTradingItemsBought = {
    "market": Integer;
    "shops": Integer;
};
export type UserPersonalStatsFullPersonalstatsTradingPoints = {
    "bought": Integer;
    "sold": Integer;
};
export type UserPersonalStatsFullPersonalstatsTravel = {
    "total": Integer;
    "time_spent": Integer;
    "items_bought": Integer;
    "hunting": {
        "skill": Integer;
    };
    "attacks_won": Integer;
    "defends_lost": Integer;
    "argentina": Integer;
    "canada": Integer;
    "cayman_islands": Integer;
    "china": Integer;
    "hawaii": Integer;
    "japan": Integer;
    "mexico": Integer;
    "united_arab_emirates": Integer;
    "united_kingdom": Integer;
    "south_africa": Integer;
    "switzerland": Integer;
};
export type UserPersonalStatsFullPersonalstatsTravelHunting = {
    "skill": Integer;
};
export type UserPersonalStatsFullPublicPersonalstats = {
    "attacking": {
        "attacks": {
            "won": Integer;
            "lost": Integer;
            "stalemate": Integer;
            "assist": Integer;
            "stealth": Integer;
        };
        "defends": {
            "won": Integer;
            "lost": Integer;
            "stalemate": Integer;
            "total": Integer;
        };
        "elo": Integer;
        "unarmored_wins": Integer;
        "highest_level_beaten": Integer;
        "escapes": {
            "player": Integer;
            "foes": Integer;
        };
        "killstreak": {
            "best": Integer;
        };
        "hits": {
            "success": Integer;
            "miss": Integer;
            "critical": Integer;
            "one_hit_kills": Integer;
        };
        "damage": {
            "total": Integer;
            "best": Integer;
        };
        "networth": {
            "money_mugged": Integer;
            "largest_mug": Integer;
            "items_looted": Integer;
        };
        "ammunition": {
            "total": Integer;
            "special": Integer;
            "hollow_point": Integer;
            "tracer": Integer;
            "piercing": Integer;
            "incendiary": Integer;
        };
        "faction": {
            "respect": Integer;
            "retaliations": Integer;
            "ranked_war_hits": Integer;
            "raid_hits": Integer;
            "territory": {
                "wall_joins": Integer;
                "wall_clears": Integer;
                "wall_time": Integer;
            };
        };
    };
    "jobs": {
        "job_points_used": Integer;
        "trains_received": Integer;
    };
    "trading": {
        "items": {
            "bought": {
                "market": Integer;
                "shops": Integer;
            };
            "auctions": {
                "won": Integer;
                "sold": Integer;
            };
            "sent": Integer;
        };
        "trades": Integer;
        "points": {
            "bought": Integer;
            "sold": Integer;
        };
        "bazaar": {
            "customers": Integer;
            "sales": Integer;
            "profit": Integer;
        };
        "item_market"?: {
            "customers": Integer;
            "sales": Integer;
            "revenue": Integer;
            "fees": Integer;
        } | null;
    };
    "jail": {
        "times_jailed": Integer;
        "busts": {
            "success": Integer;
            "fails": Integer;
        };
        "bails": {
            "amount": Integer;
            "fees": Integer;
        };
    };
    "hospital": {
        "times_hospitalized": Integer;
        "medical_items_used": Integer;
        "blood_withdrawn": Integer;
        "reviving": {
            "skill": Integer;
            "revives": Integer;
            "revives_received": Integer;
        };
    };
    "finishing_hits": {
        "heavy_artillery": Integer;
        "machine_guns": Integer;
        "rifles": Integer;
        "sub_machine_guns": Integer;
        "shotguns": Integer;
        "pistols": Integer;
        "temporary": Integer;
        "piercing": Integer;
        "slashing": Integer;
        "clubbing": Integer;
        "mechanical": Integer;
        "hand_to_hand": Integer;
    };
    "communication": {
        "mails_sent": {
            "total": Integer;
            "friends": Integer;
            "faction": Integer;
            "colleagues": Integer;
            "spouse": Integer;
        };
        "classified_ads": Integer;
        "personals": Integer;
    };
    "crimes": (PersonalStatsCrimesV1) | (PersonalStatsCrimesV2);
    "bounties": {
        "placed": {
            "amount": Integer;
            "value": Integer;
        };
        "collected": {
            "amount": Integer;
            "value": Integer;
        };
        "received": {
            "amount": Integer;
            "value": Integer;
        };
    };
    "items": {
        "found": {
            "city": Integer;
            "dump": Integer;
            "easter_eggs": Integer;
        };
        "trashed": Integer;
        "used": {
            "books": Integer;
            "boosters": Integer;
            "consumables": Integer;
            "candy": Integer;
            "alcohol": Integer;
            "energy_drinks": Integer;
            "stat_enhancers": Integer;
            "easter_eggs": Integer;
        };
        "viruses_coded": Integer;
    };
    "travel": {
        "total": Integer;
        "time_spent": Integer;
        "items_bought": Integer;
        "hunting": {
            "skill": Integer;
        };
        "attacks_won": Integer;
        "defends_lost": Integer;
        "argentina": Integer;
        "canada": Integer;
        "cayman_islands": Integer;
        "china": Integer;
        "hawaii": Integer;
        "japan": Integer;
        "mexico": Integer;
        "united_arab_emirates": Integer;
        "united_kingdom": Integer;
        "south_africa": Integer;
        "switzerland": Integer;
    };
    "drugs": {
        "cannabis": Integer;
        "ecstasy": Integer;
        "ketamine": Integer;
        "lsd": Integer;
        "opium": Integer;
        "pcp": Integer;
        "shrooms": Integer;
        "speed": Integer;
        "vicodin": Integer;
        "xanax": Integer;
        "total": Integer;
        "overdoses": Integer;
        "rehabilitations": {
            "amount": Integer;
            "fees": Integer;
        };
    };
    "missions": {
        "missions": Integer;
        "contracts": {
            "total": Integer;
            "duke": Integer;
        };
        "credits": Integer;
    };
    "racing": {
        "skill": Integer;
        "points": Integer;
        "races": {
            "entered": Integer;
            "won": Integer;
        };
    };
    "networth": {
        "total": Integer;
    };
    "other": {
        "activity": {
            "time": Integer;
            "streak": {
                "best": Integer;
                "current": Integer;
            };
        };
        "awards": Integer;
        "merits_bought": Integer;
        "refills": {
            "energy": Integer;
            "nerve": Integer;
            "token": Integer;
        };
        "donator_days": Integer;
        "ranked_war_wins": Integer;
    };
};
export type UserPersonalStatsFullPublicPersonalstatsAttacking = {
    "attacks": {
        "won": Integer;
        "lost": Integer;
        "stalemate": Integer;
        "assist": Integer;
        "stealth": Integer;
    };
    "defends": {
        "won": Integer;
        "lost": Integer;
        "stalemate": Integer;
        "total": Integer;
    };
    "elo": Integer;
    "unarmored_wins": Integer;
    "highest_level_beaten": Integer;
    "escapes": {
        "player": Integer;
        "foes": Integer;
    };
    "killstreak": {
        "best": Integer;
    };
    "hits": {
        "success": Integer;
        "miss": Integer;
        "critical": Integer;
        "one_hit_kills": Integer;
    };
    "damage": {
        "total": Integer;
        "best": Integer;
    };
    "networth": {
        "money_mugged": Integer;
        "largest_mug": Integer;
        "items_looted": Integer;
    };
    "ammunition": {
        "total": Integer;
        "special": Integer;
        "hollow_point": Integer;
        "tracer": Integer;
        "piercing": Integer;
        "incendiary": Integer;
    };
    "faction": {
        "respect": Integer;
        "retaliations": Integer;
        "ranked_war_hits": Integer;
        "raid_hits": Integer;
        "territory": {
            "wall_joins": Integer;
            "wall_clears": Integer;
            "wall_time": Integer;
        };
    };
};
export type UserPersonalStatsFullPublicPersonalstatsAttackingAmmunition = {
    "total": Integer;
    "special": Integer;
    "hollow_point": Integer;
    "tracer": Integer;
    "piercing": Integer;
    "incendiary": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsAttackingAttacks = {
    "won": Integer;
    "lost": Integer;
    "stalemate": Integer;
    "assist": Integer;
    "stealth": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsAttackingDamage = {
    "total": Integer;
    "best": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsAttackingDefends = {
    "won": Integer;
    "lost": Integer;
    "stalemate": Integer;
    "total": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsAttackingEscapes = {
    "player": Integer;
    "foes": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsAttackingFaction = {
    "respect": Integer;
    "retaliations": Integer;
    "ranked_war_hits": Integer;
    "raid_hits": Integer;
    "territory": {
        "wall_joins": Integer;
        "wall_clears": Integer;
        "wall_time": Integer;
    };
};
export type UserPersonalStatsFullPublicPersonalstatsAttackingFactionTerritory = {
    "wall_joins": Integer;
    "wall_clears": Integer;
    "wall_time": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsAttackingHits = {
    "success": Integer;
    "miss": Integer;
    "critical": Integer;
    "one_hit_kills": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsAttackingKillstreak = {
    "best": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsAttackingNetworth = {
    "money_mugged": Integer;
    "largest_mug": Integer;
    "items_looted": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsBounties = {
    "placed": {
        "amount": Integer;
        "value": Integer;
    };
    "collected": {
        "amount": Integer;
        "value": Integer;
    };
    "received": {
        "amount": Integer;
        "value": Integer;
    };
};
export type UserPersonalStatsFullPublicPersonalstatsBountiesCollected = {
    "amount": Integer;
    "value": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsBountiesPlaced = {
    "amount": Integer;
    "value": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsBountiesReceived = {
    "amount": Integer;
    "value": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsCommunication = {
    "mails_sent": {
        "total": Integer;
        "friends": Integer;
        "faction": Integer;
        "colleagues": Integer;
        "spouse": Integer;
    };
    "classified_ads": Integer;
    "personals": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsCommunicationMailsSent = {
    "total": Integer;
    "friends": Integer;
    "faction": Integer;
    "colleagues": Integer;
    "spouse": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsCrimes = (PersonalStatsCrimesV1) | (PersonalStatsCrimesV2);
export type UserPersonalStatsFullPublicPersonalstatsDrugs = {
    "cannabis": Integer;
    "ecstasy": Integer;
    "ketamine": Integer;
    "lsd": Integer;
    "opium": Integer;
    "pcp": Integer;
    "shrooms": Integer;
    "speed": Integer;
    "vicodin": Integer;
    "xanax": Integer;
    "total": Integer;
    "overdoses": Integer;
    "rehabilitations": {
        "amount": Integer;
        "fees": Integer;
    };
};
export type UserPersonalStatsFullPublicPersonalstatsDrugsRehabilitations = {
    "amount": Integer;
    "fees": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsFinishingHits = {
    "heavy_artillery": Integer;
    "machine_guns": Integer;
    "rifles": Integer;
    "sub_machine_guns": Integer;
    "shotguns": Integer;
    "pistols": Integer;
    "temporary": Integer;
    "piercing": Integer;
    "slashing": Integer;
    "clubbing": Integer;
    "mechanical": Integer;
    "hand_to_hand": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsHospital = {
    "times_hospitalized": Integer;
    "medical_items_used": Integer;
    "blood_withdrawn": Integer;
    "reviving": {
        "skill": Integer;
        "revives": Integer;
        "revives_received": Integer;
    };
};
export type UserPersonalStatsFullPublicPersonalstatsHospitalReviving = {
    "skill": Integer;
    "revives": Integer;
    "revives_received": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsItems = {
    "found": {
        "city": Integer;
        "dump": Integer;
        "easter_eggs": Integer;
    };
    "trashed": Integer;
    "used": {
        "books": Integer;
        "boosters": Integer;
        "consumables": Integer;
        "candy": Integer;
        "alcohol": Integer;
        "energy_drinks": Integer;
        "stat_enhancers": Integer;
        "easter_eggs": Integer;
    };
    "viruses_coded": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsItemsFound = {
    "city": Integer;
    "dump": Integer;
    "easter_eggs": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsItemsUsed = {
    "books": Integer;
    "boosters": Integer;
    "consumables": Integer;
    "candy": Integer;
    "alcohol": Integer;
    "energy_drinks": Integer;
    "stat_enhancers": Integer;
    "easter_eggs": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsJail = {
    "times_jailed": Integer;
    "busts": {
        "success": Integer;
        "fails": Integer;
    };
    "bails": {
        "amount": Integer;
        "fees": Integer;
    };
};
export type UserPersonalStatsFullPublicPersonalstatsJailBails = {
    "amount": Integer;
    "fees": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsJailBusts = {
    "success": Integer;
    "fails": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsJobs = {
    "job_points_used": Integer;
    "trains_received": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsMissions = {
    "missions": Integer;
    "contracts": {
        "total": Integer;
        "duke": Integer;
    };
    "credits": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsMissionsContracts = {
    "total": Integer;
    "duke": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsNetworth = {
    "total": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsOther = {
    "activity": {
        "time": Integer;
        "streak": {
            "best": Integer;
            "current": Integer;
        };
    };
    "awards": Integer;
    "merits_bought": Integer;
    "refills": {
        "energy": Integer;
        "nerve": Integer;
        "token": Integer;
    };
    "donator_days": Integer;
    "ranked_war_wins": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsOtherActivity = {
    "time": Integer;
    "streak": {
        "best": Integer;
        "current": Integer;
    };
};
export type UserPersonalStatsFullPublicPersonalstatsOtherActivityStreak = {
    "best": Integer;
    "current": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsOtherRefills = {
    "energy": Integer;
    "nerve": Integer;
    "token": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsRacing = {
    "skill": Integer;
    "points": Integer;
    "races": {
        "entered": Integer;
        "won": Integer;
    };
};
export type UserPersonalStatsFullPublicPersonalstatsRacingRaces = {
    "entered": Integer;
    "won": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsTrading = {
    "items": {
        "bought": {
            "market": Integer;
            "shops": Integer;
        };
        "auctions": {
            "won": Integer;
            "sold": Integer;
        };
        "sent": Integer;
    };
    "trades": Integer;
    "points": {
        "bought": Integer;
        "sold": Integer;
    };
    "bazaar": {
        "customers": Integer;
        "sales": Integer;
        "profit": Integer;
    };
    "item_market"?: {
        "customers": Integer;
        "sales": Integer;
        "revenue": Integer;
        "fees": Integer;
    } | null;
};
export type UserPersonalStatsFullPublicPersonalstatsTradingBazaar = {
    "customers": Integer;
    "sales": Integer;
    "profit": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsTradingItemMarket = {
    "customers": Integer;
    "sales": Integer;
    "revenue": Integer;
    "fees": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsTradingItems = {
    "bought": {
        "market": Integer;
        "shops": Integer;
    };
    "auctions": {
        "won": Integer;
        "sold": Integer;
    };
    "sent": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsTradingItemsAuctions = {
    "won": Integer;
    "sold": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsTradingItemsBought = {
    "market": Integer;
    "shops": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsTradingPoints = {
    "bought": Integer;
    "sold": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsTravel = {
    "total": Integer;
    "time_spent": Integer;
    "items_bought": Integer;
    "hunting": {
        "skill": Integer;
    };
    "attacks_won": Integer;
    "defends_lost": Integer;
    "argentina": Integer;
    "canada": Integer;
    "cayman_islands": Integer;
    "china": Integer;
    "hawaii": Integer;
    "japan": Integer;
    "mexico": Integer;
    "united_arab_emirates": Integer;
    "united_kingdom": Integer;
    "south_africa": Integer;
    "switzerland": Integer;
};
export type UserPersonalStatsFullPublicPersonalstatsTravelHunting = {
    "skill": Integer;
};
export type UserPersonalStatsPopularPersonalstats = {
    "attacking": {
        "attacks": {
            "won": Integer;
            "lost": Integer;
            "stalemate": Integer;
            "assist": Integer;
        };
        "defends": {
            "won": Integer;
            "lost": Integer;
            "stalemate": Integer;
        };
        "elo": Integer;
        "escapes": {
            "player": Integer;
            "foes": Integer;
        };
        "killstreak": {
            "best": Integer;
        };
        "hits": {
            "success": Integer;
            "miss": Integer;
            "critical": Integer;
            "one_hit_kills": Integer;
        };
        "damage": {
            "total": Integer;
            "best": Integer;
        };
        "networth": {
            "money_mugged": Integer;
            "largest_mug": Integer;
            "items_looted": Integer;
        };
        "ammunition": {
            "total": Integer;
            "special": Integer;
            "hollow_point": Integer;
            "tracer": Integer;
            "piercing": Integer;
            "incendiary": Integer;
        };
        "faction": {
            "respect": Integer;
            "ranked_war_hits": Integer;
        };
    };
    "jobs": {
        "job_points_used": Integer;
        "trains_received": Integer;
    };
    "hospital": {
        "medical_items_used": Integer;
        "reviving": {
            "skill": Integer;
            "revives": Integer;
        };
    };
    "crimes": {
        "total": Integer;
        "version": string;
    };
    "items": {
        "found": {
            "dump": Integer;
        };
        "used": {
            "books": Integer;
            "boosters": Integer;
            "consumables": Integer;
            "candy": Integer;
            "alcohol": Integer;
            "energy_drinks": Integer;
            "stat_enhancers": Integer;
            "easter_eggs": Integer;
        };
    };
    "travel": {
        "total": Integer;
        "time_spent": Integer;
    };
    "drugs": {
        "cannabis": Integer;
        "ecstasy": Integer;
        "ketamine": Integer;
        "lsd": Integer;
        "opium": Integer;
        "pcp": Integer;
        "shrooms": Integer;
        "speed": Integer;
        "vicodin": Integer;
        "xanax": Integer;
        "total": Integer;
        "overdoses": Integer;
        "rehabilitations": {
            "amount": Integer;
            "fees": Integer;
        };
    };
    "networth": {
        "total": Integer;
    };
    "other": {
        "activity": {
            "time": Integer;
            "streak": {
                "best": Integer;
                "current": Integer;
            };
        };
        "awards": Integer;
        "merits_bought": Integer;
        "refills": {
            "energy": Integer;
            "nerve": Integer;
        };
        "donator_days": Integer;
        "ranked_war_wins": Integer;
    };
};
export type UserPersonalStatsPopularPersonalstatsAttacking = {
    "attacks": {
        "won": Integer;
        "lost": Integer;
        "stalemate": Integer;
        "assist": Integer;
    };
    "defends": {
        "won": Integer;
        "lost": Integer;
        "stalemate": Integer;
    };
    "elo": Integer;
    "escapes": {
        "player": Integer;
        "foes": Integer;
    };
    "killstreak": {
        "best": Integer;
    };
    "hits": {
        "success": Integer;
        "miss": Integer;
        "critical": Integer;
        "one_hit_kills": Integer;
    };
    "damage": {
        "total": Integer;
        "best": Integer;
    };
    "networth": {
        "money_mugged": Integer;
        "largest_mug": Integer;
        "items_looted": Integer;
    };
    "ammunition": {
        "total": Integer;
        "special": Integer;
        "hollow_point": Integer;
        "tracer": Integer;
        "piercing": Integer;
        "incendiary": Integer;
    };
    "faction": {
        "respect": Integer;
        "ranked_war_hits": Integer;
    };
};
export type UserPersonalStatsPopularPersonalstatsAttackingAmmunition = {
    "total": Integer;
    "special": Integer;
    "hollow_point": Integer;
    "tracer": Integer;
    "piercing": Integer;
    "incendiary": Integer;
};
export type UserPersonalStatsPopularPersonalstatsAttackingAttacks = {
    "won": Integer;
    "lost": Integer;
    "stalemate": Integer;
    "assist": Integer;
};
export type UserPersonalStatsPopularPersonalstatsAttackingDamage = {
    "total": Integer;
    "best": Integer;
};
export type UserPersonalStatsPopularPersonalstatsAttackingDefends = {
    "won": Integer;
    "lost": Integer;
    "stalemate": Integer;
};
export type UserPersonalStatsPopularPersonalstatsAttackingEscapes = {
    "player": Integer;
    "foes": Integer;
};
export type UserPersonalStatsPopularPersonalstatsAttackingFaction = {
    "respect": Integer;
    "ranked_war_hits": Integer;
};
export type UserPersonalStatsPopularPersonalstatsAttackingHits = {
    "success": Integer;
    "miss": Integer;
    "critical": Integer;
    "one_hit_kills": Integer;
};
export type UserPersonalStatsPopularPersonalstatsAttackingKillstreak = {
    "best": Integer;
};
export type UserPersonalStatsPopularPersonalstatsAttackingNetworth = {
    "money_mugged": Integer;
    "largest_mug": Integer;
    "items_looted": Integer;
};
export type UserPersonalStatsPopularPersonalstatsCrimes = {
    "total": Integer;
    "version": string;
};
export type UserPersonalStatsPopularPersonalstatsDrugs = {
    "cannabis": Integer;
    "ecstasy": Integer;
    "ketamine": Integer;
    "lsd": Integer;
    "opium": Integer;
    "pcp": Integer;
    "shrooms": Integer;
    "speed": Integer;
    "vicodin": Integer;
    "xanax": Integer;
    "total": Integer;
    "overdoses": Integer;
    "rehabilitations": {
        "amount": Integer;
        "fees": Integer;
    };
};
export type UserPersonalStatsPopularPersonalstatsDrugsRehabilitations = {
    "amount": Integer;
    "fees": Integer;
};
export type UserPersonalStatsPopularPersonalstatsHospital = {
    "medical_items_used": Integer;
    "reviving": {
        "skill": Integer;
        "revives": Integer;
    };
};
export type UserPersonalStatsPopularPersonalstatsHospitalReviving = {
    "skill": Integer;
    "revives": Integer;
};
export type UserPersonalStatsPopularPersonalstatsItems = {
    "found": {
        "dump": Integer;
    };
    "used": {
        "books": Integer;
        "boosters": Integer;
        "consumables": Integer;
        "candy": Integer;
        "alcohol": Integer;
        "energy_drinks": Integer;
        "stat_enhancers": Integer;
        "easter_eggs": Integer;
    };
};
export type UserPersonalStatsPopularPersonalstatsItemsFound = {
    "dump": Integer;
};
export type UserPersonalStatsPopularPersonalstatsItemsUsed = {
    "books": Integer;
    "boosters": Integer;
    "consumables": Integer;
    "candy": Integer;
    "alcohol": Integer;
    "energy_drinks": Integer;
    "stat_enhancers": Integer;
    "easter_eggs": Integer;
};
export type UserPersonalStatsPopularPersonalstatsJobs = {
    "job_points_used": Integer;
    "trains_received": Integer;
};
export type UserPersonalStatsPopularPersonalstatsNetworth = {
    "total": Integer;
};
export type UserPersonalStatsPopularPersonalstatsOther = {
    "activity": {
        "time": Integer;
        "streak": {
            "best": Integer;
            "current": Integer;
        };
    };
    "awards": Integer;
    "merits_bought": Integer;
    "refills": {
        "energy": Integer;
        "nerve": Integer;
    };
    "donator_days": Integer;
    "ranked_war_wins": Integer;
};
export type UserPersonalStatsPopularPersonalstatsOtherActivity = {
    "time": Integer;
    "streak": {
        "best": Integer;
        "current": Integer;
    };
};
export type UserPersonalStatsPopularPersonalstatsOtherActivityStreak = {
    "best": Integer;
    "current": Integer;
};
export type UserPersonalStatsPopularPersonalstatsOtherRefills = {
    "energy": Integer;
    "nerve": Integer;
};
export type UserPersonalStatsPopularPersonalstatsTravel = {
    "total": Integer;
    "time_spent": Integer;
};
export type UserProfileResponseProfile = {
    "id": UserId;
    "name": string;
    "level": Integer;
    "rank": (UserRankEnum) | (string);
    "title": (UserTitleEnum) | (string);
    "donator_status": (UserDonatorStatusEnum) | (null); /** Age in days. */
    "age": Integer;
    "signed_up": Integer;
    "faction_id": (FactionId) | (null);
    "honor_id": HonorId; /** This field is shown only for 'Limited' or 'Full' access keys and only for the key owner, otherwise, the status is 'Unknown'. */
    "revive_setting": ReviveSetting;
    "property": {
        "id": PropertyId;
        "name": string;
    };
    "image": (string) | (null);
    "gender": UserGenderEnum;
    "revivable": boolean;
    "role": UserRoleEnum;
    "status": UserStatus;
    "spouse": (ProfileSpouse) | (null);
    "awards": Integer;
    "friends": Integer;
    "enemies": Integer;
    "forum_posts": Integer;
    "karma": Integer;
    "last_action": UserLastAction;
    "life": {
        "current": Integer;
        "maximum": Integer;
    };
};
export type UserProfileResponseProfileLife = {
    "current": Integer;
    "maximum": Integer;
};
export type UserProfileResponseProfileProperty = {
    "id": PropertyId;
    "name": string;
};
export type UserProfileResponseProfileRank = (UserRankEnum) | (string);
export type UserProfileResponseProfileTitle = (UserTitleEnum) | (string);
export type UserPropertiesResponsePropertiesItem = (UserPropertyBasicDetails) | (UserPropertyDetailsExtended) | (UserPropertyDetailsExtendedRented) | (UserPropertyDetailsExtendedForRent) | (UserPropertyDetailsExtendedForSale);
export type UserPropertyBasicDetailsStaffItem = {
    "type": PropertyStaffEnum;
    "amount": Integer;
};
export type UserPropertyBasicDetailsUpkeep = {
    "property": Integer;
    "staff": Integer;
};
export type UserPropertyDetailsExtendedForRentStaffItem = {
    "type": PropertyStaffEnum;
    "amount": Integer;
};
export type UserPropertyDetailsExtendedForRentStatus = "for_rent" | (string & {});
export type UserPropertyDetailsExtendedForRentUpkeep = {
    "property": Integer;
    "staff": Integer;
};
export type UserPropertyDetailsExtendedForSaleStaffItem = {
    "type": PropertyStaffEnum;
    "amount": Integer;
};
export type UserPropertyDetailsExtendedForSaleStatus = "for_sale" | (string & {});
export type UserPropertyDetailsExtendedForSaleUpkeep = {
    "property": Integer;
    "staff": Integer;
};
export type UserPropertyDetailsExtendedRentedLeaseExtension = {
    "cost": Integer;
    "period": Integer;
    "created_at": Integer;
};
export type UserPropertyDetailsExtendedRentedStaffItem = {
    "type": PropertyStaffEnum;
    "amount": Integer;
};
export type UserPropertyDetailsExtendedRentedStatus = "rented" | (string & {});
export type UserPropertyDetailsExtendedRentedUpkeep = {
    "property": Integer;
    "staff": Integer;
};
export type UserPropertyDetailsExtendedStaffItem = {
    "type": PropertyStaffEnum;
    "amount": Integer;
};
export type UserPropertyDetailsExtendedStatus = "none" | "in_use" | "for_sale" | "rented" | "for_rent" | (string & {});
export type UserPropertyDetailsExtendedUpkeep = {
    "property": Integer;
    "staff": Integer;
};
export type UserPropertyDetailsExtendedWithRentStaffItem = {
    "type": PropertyStaffEnum;
    "amount": Integer;
};
export type UserPropertyDetailsExtendedWithRentUpkeep = {
    "property": Integer;
    "staff": Integer;
};
export type UserPropertyDetailsStaffItem = {
    "type": PropertyStaffEnum;
    "amount": Integer;
};
export type UserPropertyDetailsUpkeep = {
    "property": Integer;
    "staff": Integer;
};
export type UserRaceDetailsParticipants = {
    "minimum": Integer;
    "maximum": Integer;
    "current": Integer;
};
export type UserRaceDetailsRequirements = {
    "car_class": (RaceClassEnum) | (null);
    "driver_class": (RaceClassEnum) | (null);
    "car_item_id": (ItemId) | (null);
    "requires_stock_car": boolean;
    "requires_password": boolean;
    "join_fee": Integer;
};
export type UserRaceDetailsSchedule = {
    "join_from": Integer;
    "join_until": Integer;
    "start": Integer;
    "end": (Integer) | (null);
};
export type UserRacingRecordsResponseRacingrecordsItem = {
    "track": {
        "id": RaceTrackId;
        "name": string;
    };
    "records": Array<{
        "car_id": ItemId;
        "car_name": string;
        "lap_time": Integer;
    }>;
};
export type UserRacingRecordsResponseRacingrecordsItemRecordsItem = {
    "car_id": ItemId;
    "car_name": string;
    "lap_time": Integer;
};
export type UserRacingRecordsResponseRacingrecordsItemTrack = {
    "id": RaceTrackId;
    "name": string;
};
export type UserRefillsResponseRefills = {
    "energy": boolean;
    "nerve": boolean;
    "token": boolean;
    "special_count": Integer;
};
export type UserSelectionNameVariant1 = "ammo" | "attacks" | "attacksfull" | "auctionhouse" | "bars" | "basic" | "battlestats" | "bazaar" | "bloodtype" | "bounties" | "calendar" | "casino" | "competition" | "cooldowns" | "crimes" | "criminalrecord" | "discord" | "display" | "education" | "enlistedcars" | "equipment" | "events" | "faction" | "forumfeed" | "forumfriends" | "forumposts" | "forumsubscribedthreads" | "forumthreads" | "gym" | "halloween" | "hof" | "honors" | "icons" | "inventory" | "itemmarket" | "itemmods" | "job" | "jobpoints" | "jobranks" | "list" | "log" | "medals" | "merits" | "messages" | "missions" | "money" | "networth" | "newevents" | "newmessages" | "notifications" | "organizedcrime" | "organizedcrimes" | "perks" | "personalstats" | "playerlists" | "profile" | "properties" | "property" | "races" | "racingrecords" | "referrals" | "refills" | "reports" | "revives" | "revivesfull" | "skills" | "stocks" | "trade" | "trades" | "travel" | "travelinventory" | "virus" | "weaponexp" | "workstats" | "lookup" | "timestamp" | (string & {});
export type UserSkillDetailSlug = (UserSkillSlugEnum) | (string);
export type UserStatusState = (UserStatusStateEnum) | (string);
export type UserStockBonus = {
    "available": boolean;
    "increment": Integer;
    "progress": Integer;
    "frequency": Integer;
};
export type UserTravelResponseTravel = {
    "destination": CountryEnum; /** Null if the player has never flown before. */
    "method": (UserFlyMethodEnum) | (null); /** Null if the player has never flown before. */
    "departed_at": (Integer) | (null); /** Null if the player has never flown before. */
    "arrival_at": (Integer) | (null); /** Time left in seconds. */
    "time_left": Integer;
};
export type UserVirusItem = {
    "id": ItemId;
    "name": string;
};
export type UserWorkStatsResponseWorkstats = {
    "endurance": Integer;
    "intelligence": Integer;
    "manual_labor": Integer;
    "total": Integer;
};
