import type { UserReferralsResponse } from "../generated/models.ts";
import type { UserPlayerListsResponse } from "../generated/models.ts";
import type { UserBloodTypeResponse } from "../generated/models.ts";
import type { UserAuctionHouseResponse, UserBazaarResponse, UserCriminalRecordResponse, UserDisplayResponse, UserHalloweenResponse, UserHonorsCategory, UserHonorsDetailedResponse, UserMedalsCategory, UserMedalsDetailedResponse, UserTravelInventoryResponse } from "../generated/models.ts";
import type { AttacksFullResponse, AttacksResponse, ReportsResponse, RevivesFullResponse, RevivesResponse, TimestampResponse, UserAmmoResponse, UserBarsResponse, UserBasicResponse, UserBattleStatsResponse, UserBountiesResponse, UserCalendarResponse, UserCasinoResponse, UserCompetitionResponse, UserCooldownsResponse, UserCrimesResponse, UserDiscordResponse, UserEducationResponse, UserEnlistedCarsResponse, UserEquipmentResponse, UserEventsResponse, UserFactionResponse, UserForumFeedResponse, UserForumFriendsResponse, UserForumPostsResponse, UserForumSubscribedThreadsResponse, UserForumThreadsResponse, UserHofResponse, UserHonorsResponse, UserIconsResponse, UserInventoryResponse, UserItemMarketResponse, UserItemModsResponse, UserJobPointsResponse, UserJobRanksResponse, UserJobResponse, UserListResponse, UserLogsResponse, UserLookupResponse, UserMedalsResponse, UserMeritsResponse, UserMessagesResponse, UserMissionsResponse, UserMoneyResponse, UserNewEventsResponse, UserNewMessagesResponse, UserNotificationsResponse, UserOrganizedCrimeResponse, UserPersonalStatsResponse, UserProfileResponse, UserPropertiesResponse, UserPropertyResponse, UserRacesResponse, UserRacingRecordsResponse, UserRefillsResponse, UserSkillsResponse, UserStocksResponse, UserTradeResponse, UserTradesResponse, UserTravelResponse, UserWeaponExpResponse, UserWorkStatsResponse } from "../generated/models.ts";
import type { TornClient } from "../client.ts";
import type { HttpTransport } from "../transport.ts";
import { ResourceApi, RawSelectionBundle, type OptionsOrId } from "./runtime.ts";
import { ValidationError } from "../errors.ts";
import { UserOptions } from "./options.ts";
import type { UserAmmoBundle, UserAttacksBundle, UserAttacksFullBundle, UserBarsBundle, UserBasicBundle, UserBattleStatsBundle, UserBountiesBundle, UserCalendarBundle, UserCasinoBundle, UserCompetitionBundle, UserCooldownsBundle, UserCrimesBundle, UserDiscordBundle, UserEducationBundle, UserEnlistedCarsBundle, UserEquipmentBundle, UserEventsBundle, UserFactionBundle, UserForumFeedBundle, UserForumFriendsBundle, UserForumPostsBundle, UserForumSubscribedThreadsBundle, UserForumThreadsBundle, UserHofBundle, UserHonorsBundle, UserIconsBundle, UserInventoryBundle, UserItemMarketBundle, UserItemModsBundle, UserJobBundle, UserJobPointsBundle, UserJobRanksBundle, UserListBundle, UserLogBundle, UserLookupBundle, UserMedalsBundle, UserMeritsBundle, UserMessagesBundle, UserMissionsBundle, UserMoneyBundle, UserNewEventsBundle, UserNewMessagesBundle, UserNotificationsBundle, UserOrganizedCrimeBundle, UserPersonalStatsBundle, UserProfileBundle, UserPropertiesBundle, UserPropertyBundle, UserRacesBundle, UserRacingRecordsBundle, UserRefillsBundle, UserReportsBundle, UserRevivesBundle, UserRevivesFullBundle, UserSkillsBundle, UserStocksBundle, UserTimestampBundle, UserTradeBundle, UserTradesBundle, UserTravelBundle, UserWeaponExpBundle, UserWorkStatsBundle } from "../models/manual.ts";
import type { UserGymResponse, UserNetworthResponse, UserOrganizedCrimesResponse, UserPerksResponse, UserSearchResponse, UserVirusResponse } from "../generated/models.ts";
export { UserOptions } from "./options.ts";

export class UserApi extends ResourceApi<UserOptions, "user"> {
  static readonly SUPPORTED_SELECTIONS = ["revivesFull", "search", "virus", "organizedcrimes", "snapshot", "ammo", "attacks", "attacksfull", "bars", "basic", "battlestats", "bazaar", "bounties", "calendar", "casino", "competition", "cooldowns", "crimes", "criminalrecord", "discord", "display", "education", "enlistedcars", "equipment", "events", "faction", "forumfeed", "forumfriends", "forumposts", "forumsubscribedthreads", "forumthreads", "gym", "hof", "honors", "icons", "inventory", "itemmods", "itemmod", "itemmarket", "job", "jobpoints", "jobranks", "bloodtype", "playerlists", "referrals", "list", "log", "lookup", "medals", "merits", "messages", "missions", "money", "newevents", "networth", "newmessages", "notifications", "organizedcrime", "perks", "personalstats", "profile", "properties", "property", "races", "racingrecords", "refills", "reports", "revives", "revivesfull", "skills", "stocks", "timestamp", "trade", "trades", "travel", "weaponexp", "workstats", "halloween", "travelinventory", "auctionhouse"] as const;
  constructor(client: TornClient<HttpTransport>) { super(client, "user", UserApi.SUPPORTED_SELECTIONS, () => new UserOptions()); }
  /** Halloween basket data from API v2. Requires a Minimal access key. */
  async halloween(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserHalloweenResponse> {
    return this.executeTyped<UserHalloweenResponse>("halloween", options, "UserHalloweenResponse", false);
  }
  halloweenRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("halloween", options); }
  /** Items carried abroad, or the items that would be taken if departing now, from API v2. Requires a Limited access key. */
  async travelinventory(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserTravelInventoryResponse> {
    return this.executeTyped<UserTravelInventoryResponse>("travelinventory", options, "UserTravelInventoryResponse", false);
  }
  travelinventoryRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("travelinventory", options); }
  /** Your auction house listings (`cat` = all, ongoing or complete; paginated), from API v2. Requires a Limited access key. */
  async auctionhouse(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserAuctionHouseResponse> {
    return this.executeTyped<UserAuctionHouseResponse>("auctionhouse", options, "UserAuctionHouseResponse", false);
  }
  auctionhouseRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("auctionhouse", options); }
  /** Detailed honors (name, description, unlock state, progress) for one category other than `all`, from API v2 (`/user/honors?cat=`). Requires a Minimal access key. `honors()` keeps the basic `{id, timestamp}` list. */
  async honorsDetailed(category: UserHonorsCategory, options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserHonorsDetailedResponse> {
    return this.executeTyped<UserHonorsDetailedResponse>("honors", this.detailedCategory("honors", category, options), "UserHonorsDetailedResponse", false);
  }
  /** Detailed medals (name, description, unlock state, progress) for one category other than `all`, from API v2 (`/user/medals?cat=`). `medals()` keeps the basic `{id, timestamp}` list. */
  async medalsDetailed(category: UserMedalsCategory, options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserMedalsDetailedResponse> {
    return this.executeTyped<UserMedalsDetailedResponse>("medals", this.detailedCategory("medals", category, options), "UserMedalsDetailedResponse", false);
  }
  private detailedCategory(selection: "honors" | "medals", category: string, input: OptionsOrId<UserOptions>): UserOptions {
    // `cat=all` (or no `cat`) returns the basic shape; every other category returns the detailed one.
    if (!category || category === "all") throw new ValidationError(`resource 'user' selection '${selection}' detailed helper requires a category other than 'all'; use ${selection}() for the basic list`);
    // Copy so the caller's options object is not mutated.
    const options = new UserOptions(this.options(input));
    options.base.withCat(category);
    return options;
  }
  async search(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserSearchResponse> {
    return this.executeTyped<UserSearchResponse>("search", options, "UserSearchResponse", false);
  }
  async virus(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserVirusResponse> {
    return this.executeTyped<UserVirusResponse>("virus", options, "UserVirusResponse", false);
  }
  async organizedcrimes(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserOrganizedCrimesResponse> {
    return this.executeTyped<UserOrganizedCrimesResponse>("organizedcrimes", options, "UserOrganizedCrimesResponse", false);
  }
  async snapshot(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<string> {
    return this.executeText("snapshot", options);
  }
  /** Same as itemmods(): Torn still routes the singular `itemmod` selection to the item mods endpoint. */
  async itemmod(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserItemModsResponse> {
    return this.itemmods(options);
  }
  async profile(options: UserOptions | string | number | bigint = new UserOptions()): Promise<UserProfileResponse> {
    if (typeof options === "string" || typeof options === "number" || typeof options === "bigint") options = new UserOptions().withId(options);
    return this.executeTyped<UserProfileResponse>("profile", options, "UserProfileResponse", false);
  }
  async basic(options: UserOptions | string | number | bigint = new UserOptions()): Promise<UserBasicResponse> {
    if (typeof options === "string" || typeof options === "number" || typeof options === "bigint") options = new UserOptions().withId(options);
    return this.executeTyped<UserBasicResponse>("basic", options, "UserBasicResponse", false);
  }
  async discord(options: UserOptions | string | number | bigint = new UserOptions()): Promise<UserDiscordResponse> {
    if (typeof options === "string" || typeof options === "number" || typeof options === "bigint") options = new UserOptions().withId(options);
    return this.executeTyped<UserDiscordResponse>("discord", options, "UserDiscordResponse", false);
  }
  async casino(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserCasinoResponse> {
    return this.executeTyped<UserCasinoResponse>("casino", options, "UserCasinoResponse", false);
  }
  async faction(options: UserOptions | string | number | bigint = new UserOptions()): Promise<UserFactionResponse> {
    if (typeof options === "string" || typeof options === "number" || typeof options === "bigint") options = new UserOptions().withId(options);
    return this.executeTyped<UserFactionResponse>("faction", options, "UserFactionResponse", false);
  }
  async money(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserMoneyResponse> {
    return this.executeTyped<UserMoneyResponse>("money", options, "UserMoneyResponse", false);
  }
  async bars(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserBarsResponse> {
    return this.executeTyped<UserBarsResponse>("bars", options, "UserBarsResponse", false);
  }
  async cooldowns(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserCooldownsResponse> {
    return this.executeTyped<UserCooldownsResponse>("cooldowns", options, "UserCooldownsResponse", false);
  }
  async ammo(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserAmmoResponse> {
    return this.executeTyped<UserAmmoResponse>("ammo", options, "UserAmmoResponse", false);
  }
  async battlestats(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserBattleStatsResponse> {
    return this.executeTyped<UserBattleStatsResponse>("battlestats", options, "UserBattleStatsResponse", false);
  }
  async equipment(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserEquipmentResponse> {
    return this.executeTyped<UserEquipmentResponse>("equipment", options, "UserEquipmentResponse", false);
  }
  async missions(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserMissionsResponse> {
    return this.executeTyped<UserMissionsResponse>("missions", options, "UserMissionsResponse", false);
  }
  async timestamp(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<TimestampResponse> {
    return this.executeTyped<TimestampResponse>("timestamp", options, "TimestampResponse", false);
  }
  async notifications(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserNotificationsResponse> {
    return this.executeTyped<UserNotificationsResponse>("notifications", options, "UserNotificationsResponse", false);
  }
  async icons(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserIconsResponse> {
    return this.executeTyped<UserIconsResponse>("icons", options, "UserIconsResponse", false);
  }
  async enlistedcars(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserEnlistedCarsResponse> {
    return this.executeTyped<UserEnlistedCarsResponse>("enlistedcars", options, "UserEnlistedCarsResponse", false);
  }
  async job(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserJobResponse> {
    return this.executeTyped<UserJobResponse>("job", options, "UserJobResponse", false);
  }
  async jobpoints(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserJobPointsResponse> {
    return this.executeTyped<UserJobPointsResponse>("jobpoints", options, "UserJobPointsResponse", false);
  }
  /** Typed helper for `user.bloodtype` (Minimal key). `bloodtype` is null until the user has withdrawn blood. */
  async bloodtype(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserBloodTypeResponse> {
    return this.executeTyped<UserBloodTypeResponse>("bloodtype", options, "UserBloodTypeResponse", false);
  }
  /** Typed helper for `user.playerlists` (Limited key). Set `cat` to `friends`, `enemies`, `targets`, `ignored` or `ignoredby`. */
  async playerlists(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserPlayerListsResponse> {
    return this.executeTyped<UserPlayerListsResponse>("playerlists", options, "UserPlayerListsResponse", false);
  }
  /** Typed helper for `user.referrals` (Minimal key), sorted by level, highest first. */
  async referrals(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserReferralsResponse> {
    return this.executeTyped<UserReferralsResponse>("referrals", options, "UserReferralsResponse", false);
  }
  async jobranks(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserJobRanksResponse> {
    return this.executeTyped<UserJobRanksResponse>("jobranks", options, "UserJobRanksResponse", false);
  }
  async refills(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserRefillsResponse> {
    return this.executeTyped<UserRefillsResponse>("refills", options, "UserRefillsResponse", false);
  }
  async skills(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserSkillsResponse> {
    return this.executeTyped<UserSkillsResponse>("skills", options, "UserSkillsResponse", false);
  }
  async stocks(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserStocksResponse> {
    return this.executeTyped<UserStocksResponse>("stocks", options, "UserStocksResponse", false);
  }
  async calendar(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserCalendarResponse> {
    return this.executeTyped<UserCalendarResponse>("calendar", options, "UserCalendarResponse", false);
  }
  async lookup(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserLookupResponse> {
    return this.executeTyped<UserLookupResponse>("lookup", options, "UserLookupResponse", false);
  }
  async events(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserEventsResponse> {
    return this.executeTyped<UserEventsResponse>("events", options, "UserEventsResponse", false);
  }
  async newevents(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserNewEventsResponse> {
    return this.executeTyped<UserNewEventsResponse>("newevents", options, "UserNewEventsResponse", false);
  }
  async messages(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserMessagesResponse> {
    return this.executeTyped<UserMessagesResponse>("messages", options, "UserMessagesResponse", false);
  }
  async newmessages(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserNewMessagesResponse> {
    return this.executeTyped<UserNewMessagesResponse>("newmessages", options, "UserNewMessagesResponse", false);
  }
  async races(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserRacesResponse> {
    return this.executeTyped<UserRacesResponse>("races", options, "UserRacesResponse", false);
  }
  async attacks(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<AttacksResponse> {
    return this.executeTyped<AttacksResponse>("attacks", options, "AttacksResponse", false);
  }
  async attacksfull(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<AttacksFullResponse> {
    return this.executeTyped<AttacksFullResponse>("attacksfull", options, "AttacksFullResponse", false);
  }
  async revives(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RevivesResponse> {
    return this.executeTyped<RevivesResponse>("revives", options, "RevivesResponse", false);
  }
  async revivesfull(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RevivesFullResponse> {
    return this.executeTyped<RevivesFullResponse>("revivesfull", options, "RevivesFullResponse", false);
  }
  async hof(options: UserOptions | string | number | bigint = new UserOptions()): Promise<UserHofResponse> {
    if (typeof options === "string" || typeof options === "number" || typeof options === "bigint") options = new UserOptions().withId(options);
    return this.executeTyped<UserHofResponse>("hof", options, "UserHofResponse", false);
  }
  async bounties(options: UserOptions | string | number | bigint = new UserOptions()): Promise<UserBountiesResponse> {
    if (typeof options === "string" || typeof options === "number" || typeof options === "bigint") options = new UserOptions().withId(options);
    return this.executeTyped<UserBountiesResponse>("bounties", options, "UserBountiesResponse", false);
  }
  async properties(options: UserOptions | string | number | bigint = new UserOptions()): Promise<UserPropertiesResponse> {
    if (typeof options === "string" || typeof options === "number" || typeof options === "bigint") options = new UserOptions().withId(options);
    return this.executeTyped<UserPropertiesResponse>("properties", options, "UserPropertiesResponse", false);
  }
  async property(options: UserOptions | string | number | bigint = new UserOptions()): Promise<UserPropertyResponse> {
    if (typeof options === "string" || typeof options === "number" || typeof options === "bigint") options = new UserOptions().withId(options);
    return this.executeTyped<UserPropertyResponse>("property", options, "UserPropertyResponse", false);
  }
  async forumthreads(options: UserOptions | string | number | bigint = new UserOptions()): Promise<UserForumThreadsResponse> {
    if (typeof options === "string" || typeof options === "number" || typeof options === "bigint") options = new UserOptions().withId(options);
    return this.executeTyped<UserForumThreadsResponse>("forumthreads", options, "UserForumThreadsResponse", false);
  }
  async forumposts(options: UserOptions | string | number | bigint = new UserOptions()): Promise<UserForumPostsResponse> {
    if (typeof options === "string" || typeof options === "number" || typeof options === "bigint") options = new UserOptions().withId(options);
    return this.executeTyped<UserForumPostsResponse>("forumposts", options, "UserForumPostsResponse", false);
  }
  async forumsubscribedthreads(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserForumSubscribedThreadsResponse> {
    return this.executeTyped<UserForumSubscribedThreadsResponse>("forumsubscribedthreads", options, "UserForumSubscribedThreadsResponse", false);
  }
  async forumfriends(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserForumFriendsResponse> {
    return this.executeTyped<UserForumFriendsResponse>("forumfriends", options, "UserForumFriendsResponse", false);
  }
  async forumfeed(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserForumFeedResponse> {
    return this.executeTyped<UserForumFeedResponse>("forumfeed", options, "UserForumFeedResponse", false);
  }
  async workstats(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserWorkStatsResponse> {
    return this.executeTyped<UserWorkStatsResponse>("workstats", options, "UserWorkStatsResponse", false);
  }
  async merits(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserMeritsResponse> {
    return this.executeTyped<UserMeritsResponse>("merits", options, "UserMeritsResponse", false);
  }
  async itemmarket(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserItemMarketResponse> {
    return this.executeTyped<UserItemMarketResponse>("itemmarket", options, "UserItemMarketResponse", false);
  }
  async itemmods(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserItemModsResponse> {
    return this.executeTyped<UserItemModsResponse>("itemmods", options, "UserItemModsResponse", false);
  }
  async organizedcrime(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserOrganizedCrimeResponse> {
    return this.executeTyped<UserOrganizedCrimeResponse>("organizedcrime", options, "UserOrganizedCrimeResponse", false);
  }
  async education(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserEducationResponse> {
    return this.executeTyped<UserEducationResponse>("education", options, "UserEducationResponse", false);
  }
  async competition(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserCompetitionResponse> {
    return this.executeTyped<UserCompetitionResponse>("competition", options, "UserCompetitionResponse", false);
  }
  async weaponexp(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserWeaponExpResponse> {
    return this.executeTyped<UserWeaponExpResponse>("weaponexp", options, "UserWeaponExpResponse", false);
  }
  async racingrecords(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserRacingRecordsResponse> {
    return this.executeTyped<UserRacingRecordsResponse>("racingrecords", options, "UserRacingRecordsResponse", false);
  }
  async honors(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserHonorsResponse> {
    return this.executeTyped<UserHonorsResponse>("honors", options, "UserHonorsResponse", false);
  }
  async medals(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserMedalsResponse> {
    return this.executeTyped<UserMedalsResponse>("medals", options, "UserMedalsResponse", false);
  }
  async inventory(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserInventoryResponse> {
    return this.executeTyped<UserInventoryResponse>("inventory", options, "UserInventoryResponse", false);
  }
  async trades(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserTradesResponse> {
    return this.executeTyped<UserTradesResponse>("trades", options, "UserTradesResponse", false);
  }
  async trade(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserTradeResponse> {
    return this.executeTyped<UserTradeResponse>("trade", options, "UserTradeResponse", false);
  }
  async travel(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserTravelResponse> {
    return this.executeTyped<UserTravelResponse>("travel", options, "UserTravelResponse", false);
  }
  /** Display case items (`cat`, `offset`, `limit`, `sort`; offset-paginated), from API v2. Native v2 since API 6.21.0: returns the generated v2 model. */
  async display(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserDisplayResponse> {
    return this.executeTyped<UserDisplayResponse>("display", options, "UserDisplayResponse", false);
  }
  async gym(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserGymResponse> {
    return this.executeTyped<UserGymResponse>("gym", options, "UserGymResponse", false);
  }
  async perks(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserPerksResponse> {
    return this.executeTyped<UserPerksResponse>("perks", options, "UserPerksResponse", false);
  }
  /** Criminal record (`version` "v2" or "v1" selects the shape), from API v2. Native v2 since API 6.21.0: returns the generated v2 model. */
  async criminalrecord(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserCriminalRecordResponse> {
    return this.executeTyped<UserCriminalRecordResponse>("criminalrecord", options, "UserCriminalRecordResponse", false);
  }
  /** Your bazaar (open state and items with per-uid prices; `cat`, `offset`, `limit`, `sort`; offset-paginated), from API v2. Requires a Limited access key. Native v2 since API 6.21.0: returns the generated v2 model. */
  async bazaar(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserBazaarResponse> {
    return this.executeTyped<UserBazaarResponse>("bazaar", options, "UserBazaarResponse", false);
  }
  async reports(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<ReportsResponse> {
    return this.executeTyped<ReportsResponse>("reports", options, "ReportsResponse", false);
  }
  async crimes(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserCrimesResponse> {
    return this.executeTyped<UserCrimesResponse>("crimes", options, "UserCrimesResponse", false);
  }
  /** Torn replaced this selection with `playerlists` and removes it on June 1, 2027. */
  async list(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserListResponse> {
    return this.executeTyped<UserListResponse>("list", options, "UserListResponse", false);
  }
  async log(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserLogsResponse> {
    return this.executeTyped<UserLogsResponse>("log", options, "UserLogsResponse", false);
  }
  async networth(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserNetworthResponse> {
    return this.executeTyped<UserNetworthResponse>("networth", options, "UserNetworthResponse", false);
  }
  async personalstats(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<UserPersonalStatsResponse> {
    return this.executeTyped<UserPersonalStatsResponse>("personalstats", options, "UserPersonalStatsResponse", false);
  }
  searchRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("search", options); }
  virusRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("virus", options); }
  organizedcrimesRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("organizedcrimes", options); }
  networthRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("networth", options); }
  neweventsRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("newevents", options); }
  missionsRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("missions", options); }
  moneyRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("money", options); }
  organizedcrimeRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("organizedcrime", options); }
  perksRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("perks", options); }
  newmessagesRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("newmessages", options); }
  notificationsRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("notifications", options); }
  listRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("list", options); }
  logRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("log", options); }
  jobpointsRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("jobpoints", options); }
  bloodtypeRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("bloodtype", options); }
  playerlistsRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("playerlists", options); }
  referralsRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("referrals", options); }
  jobranksRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("jobranks", options); }
  meritsRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("merits", options); }
  messagesRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("messages", options); }
  lookupRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("lookup", options); }
  medalsRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("medals", options); }
  personalstatsRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("personalstats", options); }
  stocksRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("stocks", options); }
  timestampRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("timestamp", options); }
  tradeRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("trade", options); }
  tradesRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("trades", options); }
  revivesfullRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("revivesfull", options); }
  skillsRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("skills", options); }
  workstatsRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("workstats", options); }
  travelRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("travel", options); }
  weaponexpRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("weaponexp", options); }
  propertyRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("property", options); }
  racesRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("races", options); }
  profileRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("profile", options); }
  propertiesRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("properties", options); }
  reportsRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("reports", options); }
  revivesRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("revives", options); }
  racingrecordsRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("racingrecords", options); }
  refillsRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("refills", options); }
  cooldownsRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("cooldowns", options); }
  crimesRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("crimes", options); }
  calendarRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("calendar", options); }
  casinoRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("casino", options); }
  competitionRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("competition", options); }
  displayRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("display", options); }
  educationRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("education", options); }
  criminalrecordRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("criminalrecord", options); }
  discordRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("discord", options); }
  attacksfullRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("attacksfull", options); }
  barsRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("bars", options); }
  ammoRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("ammo", options); }
  attacksRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("attacks", options); }
  bazaarRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("bazaar", options); }
  bountiesRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("bounties", options); }
  basicRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("basic", options); }
  battlestatsRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("battlestats", options); }
  enlistedcarsRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("enlistedcars", options); }
  hofRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("hof", options); }
  honorsRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("honors", options); }
  forumthreadsRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("forumthreads", options); }
  gymRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("gym", options); }
  itemmarketRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("itemmarket", options); }
  itemmodsRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("itemmods", options); }
  jobRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("job", options); }
  iconsRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("icons", options); }
  inventoryRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("inventory", options); }
  factionRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("faction", options); }
  equipmentRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("equipment", options); }
  eventsRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("events", options); }
  forumpostsRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("forumposts", options); }
  forumsubscribedthreadsRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("forumsubscribedthreads", options); }
  forumfeedRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("forumfeed", options); }
  forumfriendsRaw(options: OptionsOrId<UserOptions> = new UserOptions()): Promise<RawSelectionBundle> { return this.rawSelection("forumfriends", options); }
}
