import {
  enumValues2,
  knownEnumValues2,
  isKnownEnumValue2,
  SPEC_OVERRIDES2
} from "./chunks/index-5hqx2fqj.js";
import {
  exports_models,
  exports_manual,
  exports_models2
} from "./chunks/index-2cr30rwv.js";
import {
  parseLosslessJson2,
  stringifyLosslessJson2,
  selectionModelDefinitions2,
  decodeSelectionBatch2,
  decodeSelectionBatchSettled2,
  DEFAULT_PER_IP_PER_MINUTE2,
  SDK_VERSION2,
  DEFAULT_USER_AGENT2,
  defaultRateLimitConfig2,
  defaultExecutorConfig2,
  validateExecutorConfig2,
  ENV_API_KEYS2,
  ENV_API_KEY2,
  ENV_BASE_URL_V22,
  ENV_BASE_URL_V12,
  ENV_HTTP_TIMEOUT_SECS2,
  ENV_USER_AGENT2,
  ENV_MAX_ATTEMPTS2,
  ENV_NETWORK_RETRY_BACKOFF_MS2,
  ENV_RATE_LIMIT_PER_KEY2,
  ENV_RATE_LIMIT_PER_IP2,
  ENV_MAX_IN_FLIGHT2,
  ENV_VALIDATION2,
  ENV_CACHE_TTL_SECS2,
  runtimeEnv2,
  parseDotenv2,
  readDotenv2,
  runtimeEnvWithDotenv2,
  RuntimeEnvConfig2,
  redactedConfig2,
  defaultCapabilities2,
  capabilitiesFromJson2,
  ResourceCapabilities2,
  readTextFile2,
  capabilitiesFromPath2,
  CapabilitiesDocument2,
  V1_ALLOWED_FILTERS2,
  isAllowedV1Filter2,
  V1_RESOURCES2,
  V1Catalog2,
  operations2,
  operation2,
  operationForPath2,
  requiredAccess2,
  PlanRequest2,
  RequestPlanner2,
  RateLimiter2,
  buildUrl2,
  FetchTransport2,
  defaultScheduler2,
  DEFAULT_CACHE_TTL_MS2,
  nextUtcMidnight2,
  retryAfterMs2,
  RequestExecutor2,
  isSelectionCombinationError2,
  runtimeV1Fallback2,
  mergeJson2,
  MemoryCache2,
  TornClient2,
  buildPlanRequest2,
  SortOrder2,
  BaseOptions2,
  ResourceOptions2,
  UserOptions2,
  CompanyOptions2,
  FactionOptions2,
  ForumOptions2,
  KeyOptions2,
  MarketOptions2,
  PropertyOptions2,
  RacingOptions2,
  TornOptions2,
  RawSelectionBundle2,
  ResourceApi2,
  UserApi2,
  CompanyApi2,
  FactionApi2,
  ForumApi2,
  KeyApi2,
  MarketApi2,
  PropertyApi2,
  RacingApi2,
  TornApi2,
  TornSdk2
} from "./chunks/index-e3xn2gdh.js";
import {
  MANUAL_MODEL_NAMES2,
  decodeManualModel2
} from "./chunks/index-1hg18d3z.js";
import {
  accessLevelOrder2,
  operationAccessLevels2,
  selectionAccessLevels2,
  accessLevelSatisfies2,
  requestFromLink2,
  pageLink2,
  pageItems2,
  itemsAtPaths2,
  OperationPager2,
  Pagers2,
  paginatedOperationIds2,
  OpenApi2
} from "./chunks/index-1nxteahn.js";
import {
  TornErrorCode2,
  tornErrorCodes2,
  tornErrorCodeInfo2,
  defaultRetryPolicy2,
  keyHint2,
  SdkError2,
  ValidationError2,
  AccessLevelError2,
  DecodeError2,
  PlannerError2,
  EnvConfigError2,
  TransportError2,
  TimeoutError2,
  DeadlineExceededError2,
  ExecutorError2,
  ClientError2,
  CancelledError2,
  ApiError2,
  HttpError2,
  NoUsableKeysError2,
  errorKind2,
  errorCode2,
  isRetryable2,
  isKeyError2,
  isRateLimit2,
  isAccessError2,
  isTransient2,
  isJsonObject2,
  sanitizeErrorMessage2,
  validateSchema2,
  operationDefinitions2,
  operationIds2,
  specificationVersion2,
  specificationSha2562,
  componentSchemaNames2,
  operationCacheTtlMs2,
  selectionCacheTtlMs2,
  validateModel2,
  decodeModel2,
  decodeModelWithWarnings2,
  operationPlan2
} from "./chunks/index-7ds6fgve.js";

// src/types.ts
var ExecutionOptions = class ExecutionOptionsBuilder {
  maxAttempts;
  requestTimeoutMs;
  signal;
  apiKey;
  noCache;
  deadlineMs;
  constructor(options = {}) {
    Object.assign(this, options);
  }
  static default() {
    return new ExecutionOptions;
  }
  withMaxAttempts(value) {
    this.maxAttempts = value;
    return this;
  }
  withRequestTimeout(value) {
    this.requestTimeoutMs = value;
    return this;
  }
  withSignal(value) {
    this.signal = value;
    return this;
  }
  withDeadline(ms) {
    this.deadlineMs = ms;
    return this;
  }
  toJSON() {
    return redactExecutionOptions(this);
  }
  [Symbol.for("nodejs.util.inspect.custom")]() {
    return this.toJSON();
  }
};
var DataRequestOptions = class DataRequestOptionsBuilder {
  id;
  filters;
  pathArgs;
  legacySelections;
  executionOptions;
  constructor(options = {}) {
    this.id = options.id;
    this.filters = { ...options.filters };
    this.pathArgs = { ...options.pathArgs };
    this.legacySelections = [...options.legacySelections ?? []];
    this.executionOptions = { ...options.executionOptions };
  }
  static default() {
    return new DataRequestOptions;
  }
  withId(value) {
    this.id = String(value);
    return this;
  }
  withFilter(name, value) {
    this.filters[name] = value;
    return this;
  }
  withPathArg(name, value) {
    this.pathArgs[name] = value;
    return this;
  }
  withLegacySelection(value) {
    this.legacySelections.push(value);
    return this;
  }
  withExecutionOptions(value) {
    this.executionOptions = { ...value };
    return this;
  }
  withMaxAttempts(value) {
    this.executionOptions.maxAttempts = value;
    return this;
  }
  withRequestTimeout(value) {
    this.executionOptions.requestTimeoutMs = value;
    return this;
  }
  withDeadline(ms) {
    this.executionOptions.deadlineMs = ms;
    return this;
  }
  toJSON() {
    return { id: this.id, filters: redactQuery(this.filters), pathArgs: this.pathArgs, legacySelections: this.legacySelections, executionOptions: redactExecutionOptions(this.executionOptions) };
  }
  [Symbol.for("nodejs.util.inspect.custom")]() {
    return this.toJSON();
  }
  toString() {
    return "DataRequestOptions";
  }
};
function redactExecutionOptions(options) {
  const key = options.apiKey;
  return { maxAttempts: options.maxAttempts, requestTimeoutMs: options.requestTimeoutMs, deadlineMs: options.deadlineMs, noCache: options.noCache, signal: options.signal ? "[AbortSignal]" : undefined, apiKey: key === undefined ? undefined : key.length > 8 ? `***${key.slice(-4)}` : "***" };
}
function redactQuery(query) {
  return Object.fromEntries(Object.entries(query).map(([name, value]) => [name, name === "key" ? value.length > 8 ? `***${value.slice(-4)}` : "***" : value]));
}
// src/helpers.ts
var TORN_WEB_BASE = "https://www.torn.com";
var id = (value) => {
  const text = String(value).trim();
  if (!/^\d+$/.test(text))
    throw new RangeError(`expected a numeric Torn id, got '${text}'`);
  return text;
};
var page = (path, query) => `${TORN_WEB_BASE}/${path}?${new URLSearchParams(query).toString()}`;
var tornUrls = {
  profile: (userId) => page("profiles.php", { XID: id(userId) }),
  attack: (userId) => page("loader.php", { sid: "attack", user2ID: id(userId) }),
  faction: (factionId) => page("factions.php", { step: "profile", ID: id(factionId) }),
  company: (companyId) => `${TORN_WEB_BASE}/joblist.php#/p=corpinfo&ID=${id(companyId)}`,
  bazaar: (userId) => page("bazaar.php", { userId: id(userId) }),
  itemMarket: (itemId) => page("page.php", { sid: "ItemMarket" }) + `#/market/view=search&itemID=${id(itemId)}`,
  trade: (tradeId) => tradeId === undefined ? `${TORN_WEB_BASE}/trade.php` : `${TORN_WEB_BASE}/trade.php#step=view&ID=${id(tradeId)}`,
  forumThread: (forumId, threadId) => `${TORN_WEB_BASE}/forums.php#/p=threads&f=${id(forumId)}&t=${id(threadId)}`,
  property: (propertyId) => `${TORN_WEB_BASE}/properties.php#/p=propertyinfo&ID=${id(propertyId)}`,
  sendMessage: (userId) => page("messages.php", { p: "compose", XID: id(userId) }),
  userSearch: (name) => `${TORN_WEB_BASE}/page.php?sid=UserList&searchname=${encodeURIComponent(name)}`
};
function fromTornTimestamp(seconds) {
  return new Date(Number(seconds) * 1000);
}
function toTornTimestamp(date) {
  return Math.floor((typeof date === "number" ? date : date.getTime()) / 1000);
}
function tornNow(now = Date.now()) {
  return new Date(now);
}
function tctNow(now = Date.now()) {
  return Math.floor(now / 1000);
}
function formatTct(date = Date.now()) {
  return new Date(typeof date === "number" ? date : date.getTime()).toISOString().slice(11, 19);
}
function formatTctDateTime(date = Date.now()) {
  const iso = new Date(typeof date === "number" ? date : date.getTime()).toISOString();
  return `${iso.slice(11, 19)} - ${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(2, 4)}`;
}
function tctStartOfDay(date = Date.now()) {
  const d = new Date(typeof date === "number" ? date : date.getTime());
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
}
function nextTctMidnight(date = Date.now()) {
  return new Date(tctStartOfDay(date).getTime() + 86400000);
}
function msUntilTctMidnight(now = Date.now()) {
  return tctStartOfDay(now).getTime() + 86400000 - now;
}
// src/constants.ts
var SPEC_VERSION = specificationVersion2;
var SPEC_SHA256 = specificationSha2562;
var SDK_DESCRIPTION = `torn-ts-sdk/${SDK_VERSION2} (Torn API ${specificationVersion2})`;
// src/wrapper/manifest.ts
var facadeManifest = {
  user: {
    selections: [
      "revivesFull",
      "search",
      "virus",
      "organizedcrimes",
      "snapshot",
      "ammo",
      "attacks",
      "attacksfull",
      "bars",
      "basic",
      "battlestats",
      "bazaar",
      "bounties",
      "calendar",
      "casino",
      "competition",
      "cooldowns",
      "crimes",
      "criminalrecord",
      "discord",
      "display",
      "education",
      "enlistedcars",
      "equipment",
      "events",
      "faction",
      "forumfeed",
      "forumfriends",
      "forumposts",
      "forumsubscribedthreads",
      "forumthreads",
      "gym",
      "hof",
      "honors",
      "icons",
      "inventory",
      "itemmods",
      "itemmod",
      "itemmarket",
      "job",
      "jobpoints",
      "jobranks",
      "bloodtype",
      "playerlists",
      "referrals",
      "list",
      "log",
      "lookup",
      "medals",
      "merits",
      "messages",
      "missions",
      "money",
      "newevents",
      "networth",
      "newmessages",
      "notifications",
      "organizedcrime",
      "perks",
      "personalstats",
      "profile",
      "properties",
      "property",
      "races",
      "racingrecords",
      "refills",
      "reports",
      "revives",
      "revivesfull",
      "skills",
      "stocks",
      "timestamp",
      "trade",
      "trades",
      "travel",
      "weaponexp",
      "workstats",
      "halloween",
      "travelinventory",
      "auctionhouse"
    ],
    options: [
      "crime_id",
      "trade_id"
    ],
    methods: [
      {
        method: "search",
        returnType: "UserSearchResponse",
        selection: "search",
        alias: null,
        idArgument: false
      },
      {
        method: "virus",
        returnType: "UserVirusResponse",
        selection: "virus",
        alias: null,
        idArgument: false
      },
      {
        method: "organizedcrimes",
        returnType: "UserOrganizedCrimesResponse",
        selection: "organizedcrimes",
        alias: null,
        idArgument: false
      },
      {
        method: "snapshot",
        returnType: "string",
        selection: "snapshot",
        alias: null,
        idArgument: false
      },
      {
        method: "itemmod",
        returnType: "UserItemModsResponse",
        selection: "itemmod",
        alias: "itemmods",
        idArgument: false
      },
      {
        method: "profile",
        returnType: "UserProfileResponse",
        selection: "profile",
        alias: null,
        idArgument: true
      },
      {
        method: "basic",
        returnType: "UserBasicResponse",
        selection: "basic",
        alias: null,
        idArgument: true
      },
      {
        method: "discord",
        returnType: "UserDiscordResponse",
        selection: "discord",
        alias: null,
        idArgument: true
      },
      {
        method: "casino",
        returnType: "UserCasinoResponse",
        selection: "casino",
        alias: null,
        idArgument: false
      },
      {
        method: "faction",
        returnType: "UserFactionResponse",
        selection: "faction",
        alias: null,
        idArgument: true
      },
      {
        method: "money",
        returnType: "UserMoneyResponse",
        selection: "money",
        alias: null,
        idArgument: false
      },
      {
        method: "bars",
        returnType: "UserBarsResponse",
        selection: "bars",
        alias: null,
        idArgument: false
      },
      {
        method: "cooldowns",
        returnType: "UserCooldownsResponse",
        selection: "cooldowns",
        alias: null,
        idArgument: false
      },
      {
        method: "ammo",
        returnType: "UserAmmoResponse",
        selection: "ammo",
        alias: null,
        idArgument: false
      },
      {
        method: "battlestats",
        returnType: "UserBattleStatsResponse",
        selection: "battlestats",
        alias: null,
        idArgument: false
      },
      {
        method: "equipment",
        returnType: "UserEquipmentResponse",
        selection: "equipment",
        alias: null,
        idArgument: false
      },
      {
        method: "missions",
        returnType: "UserMissionsResponse",
        selection: "missions",
        alias: null,
        idArgument: false
      },
      {
        method: "timestamp",
        returnType: "TimestampResponse",
        selection: "timestamp",
        alias: null,
        idArgument: false
      },
      {
        method: "notifications",
        returnType: "UserNotificationsResponse",
        selection: "notifications",
        alias: null,
        idArgument: false
      },
      {
        method: "icons",
        returnType: "UserIconsResponse",
        selection: "icons",
        alias: null,
        idArgument: false
      },
      {
        method: "enlistedcars",
        returnType: "UserEnlistedCarsResponse",
        selection: "enlistedcars",
        alias: null,
        idArgument: false
      },
      {
        method: "job",
        returnType: "UserJobResponse",
        selection: "job",
        alias: null,
        idArgument: false
      },
      {
        method: "jobpoints",
        returnType: "UserJobPointsResponse",
        selection: "jobpoints",
        alias: null,
        idArgument: false
      },
      {
        method: "bloodtype",
        returnType: "UserBloodTypeResponse",
        selection: "bloodtype",
        alias: null,
        idArgument: false
      },
      {
        method: "playerlists",
        returnType: "UserPlayerListsResponse",
        selection: "playerlists",
        alias: null,
        idArgument: false
      },
      {
        method: "referrals",
        returnType: "UserReferralsResponse",
        selection: "referrals",
        alias: null,
        idArgument: false
      },
      {
        method: "jobranks",
        returnType: "UserJobRanksResponse",
        selection: "jobranks",
        alias: null,
        idArgument: false
      },
      {
        method: "refills",
        returnType: "UserRefillsResponse",
        selection: "refills",
        alias: null,
        idArgument: false
      },
      {
        method: "skills",
        returnType: "UserSkillsResponse",
        selection: "skills",
        alias: null,
        idArgument: false
      },
      {
        method: "stocks",
        returnType: "UserStocksResponse",
        selection: "stocks",
        alias: null,
        idArgument: false
      },
      {
        method: "calendar",
        returnType: "UserCalendarResponse",
        selection: "calendar",
        alias: null,
        idArgument: false
      },
      {
        method: "lookup",
        returnType: "UserLookupResponse",
        selection: "lookup",
        alias: null,
        idArgument: false
      },
      {
        method: "events",
        returnType: "UserEventsResponse",
        selection: "events",
        alias: null,
        idArgument: false
      },
      {
        method: "newevents",
        returnType: "UserNewEventsResponse",
        selection: "newevents",
        alias: null,
        idArgument: false
      },
      {
        method: "messages",
        returnType: "UserMessagesResponse",
        selection: "messages",
        alias: null,
        idArgument: false
      },
      {
        method: "newmessages",
        returnType: "UserNewMessagesResponse",
        selection: "newmessages",
        alias: null,
        idArgument: false
      },
      {
        method: "races",
        returnType: "UserRacesResponse",
        selection: "races",
        alias: null,
        idArgument: false
      },
      {
        method: "attacks",
        returnType: "AttacksResponse",
        selection: "attacks",
        alias: null,
        idArgument: false
      },
      {
        method: "attacksfull",
        returnType: "AttacksFullResponse",
        selection: "attacksfull",
        alias: null,
        idArgument: false
      },
      {
        method: "revives",
        returnType: "RevivesResponse",
        selection: "revives",
        alias: null,
        idArgument: false
      },
      {
        method: "revivesfull",
        returnType: "RevivesFullResponse",
        selection: "revivesfull",
        alias: null,
        idArgument: false
      },
      {
        method: "hof",
        returnType: "UserHofResponse",
        selection: "hof",
        alias: null,
        idArgument: true
      },
      {
        method: "bounties",
        returnType: "UserBountiesResponse",
        selection: "bounties",
        alias: null,
        idArgument: true
      },
      {
        method: "properties",
        returnType: "UserPropertiesResponse",
        selection: "properties",
        alias: null,
        idArgument: true
      },
      {
        method: "property",
        returnType: "UserPropertyResponse",
        selection: "property",
        alias: null,
        idArgument: true
      },
      {
        method: "forumthreads",
        returnType: "UserForumThreadsResponse",
        selection: "forumthreads",
        alias: null,
        idArgument: true
      },
      {
        method: "forumposts",
        returnType: "UserForumPostsResponse",
        selection: "forumposts",
        alias: null,
        idArgument: true
      },
      {
        method: "forumsubscribedthreads",
        returnType: "UserForumSubscribedThreadsResponse",
        selection: "forumsubscribedthreads",
        alias: null,
        idArgument: false
      },
      {
        method: "forumfriends",
        returnType: "UserForumFriendsResponse",
        selection: "forumfriends",
        alias: null,
        idArgument: false
      },
      {
        method: "forumfeed",
        returnType: "UserForumFeedResponse",
        selection: "forumfeed",
        alias: null,
        idArgument: false
      },
      {
        method: "workstats",
        returnType: "UserWorkStatsResponse",
        selection: "workstats",
        alias: null,
        idArgument: false
      },
      {
        method: "merits",
        returnType: "UserMeritsResponse",
        selection: "merits",
        alias: null,
        idArgument: false
      },
      {
        method: "itemmarket",
        returnType: "UserItemMarketResponse",
        selection: "itemmarket",
        alias: null,
        idArgument: false
      },
      {
        method: "itemmods",
        returnType: "UserItemModsResponse",
        selection: "itemmods",
        alias: null,
        idArgument: false
      },
      {
        method: "organizedcrime",
        returnType: "UserOrganizedCrimeResponse",
        selection: "organizedcrime",
        alias: null,
        idArgument: false
      },
      {
        method: "education",
        returnType: "UserEducationResponse",
        selection: "education",
        alias: null,
        idArgument: false
      },
      {
        method: "competition",
        returnType: "UserCompetitionResponse",
        selection: "competition",
        alias: null,
        idArgument: false
      },
      {
        method: "weaponexp",
        returnType: "UserWeaponExpResponse",
        selection: "weaponexp",
        alias: null,
        idArgument: false
      },
      {
        method: "racingrecords",
        returnType: "UserRacingRecordsResponse",
        selection: "racingrecords",
        alias: null,
        idArgument: false
      },
      {
        method: "honors",
        returnType: "UserHonorsResponse",
        selection: "honors",
        alias: null,
        idArgument: false
      },
      {
        method: "medals",
        returnType: "UserMedalsResponse",
        selection: "medals",
        alias: null,
        idArgument: false
      },
      {
        method: "inventory",
        returnType: "UserInventoryResponse",
        selection: "inventory",
        alias: null,
        idArgument: false
      },
      {
        method: "trades",
        returnType: "UserTradesResponse",
        selection: "trades",
        alias: null,
        idArgument: false
      },
      {
        method: "trade",
        returnType: "UserTradeResponse",
        selection: "trade",
        alias: null,
        idArgument: false
      },
      {
        method: "travel",
        returnType: "UserTravelResponse",
        selection: "travel",
        alias: null,
        idArgument: false
      },
      {
        method: "display",
        returnType: "UserDisplayResponse",
        selection: "display",
        alias: null,
        idArgument: false
      },
      {
        method: "gym",
        returnType: "UserGymResponse",
        selection: "gym",
        alias: null,
        idArgument: false
      },
      {
        method: "perks",
        returnType: "UserPerksResponse",
        selection: "perks",
        alias: null,
        idArgument: false
      },
      {
        method: "criminalrecord",
        returnType: "UserCriminalRecordResponse",
        selection: "criminalrecord",
        alias: null,
        idArgument: false
      },
      {
        method: "bazaar",
        returnType: "UserBazaarResponse",
        selection: "bazaar",
        alias: null,
        idArgument: false
      },
      {
        method: "reports",
        returnType: "ReportsResponse",
        selection: "reports",
        alias: null,
        idArgument: false
      },
      {
        method: "crimes",
        returnType: "UserCrimesResponse",
        selection: "crimes",
        alias: null,
        idArgument: false
      },
      {
        method: "list",
        returnType: "UserListResponse",
        selection: "list",
        alias: null,
        idArgument: false
      },
      {
        method: "log",
        returnType: "UserLogsResponse",
        selection: "log",
        alias: null,
        idArgument: false
      },
      {
        method: "networth",
        returnType: "UserNetworthResponse",
        selection: "networth",
        alias: null,
        idArgument: false
      },
      {
        method: "personalstats",
        returnType: "UserPersonalStatsResponse",
        selection: "personalstats",
        alias: null,
        idArgument: false
      },
      {
        method: "halloween",
        returnType: "UserHalloweenResponse",
        selection: "halloween",
        alias: null
      },
      {
        method: "travelinventory",
        returnType: "UserTravelInventoryResponse",
        selection: "travelinventory",
        alias: null
      },
      {
        method: "auctionhouse",
        returnType: "UserAuctionHouseResponse",
        selection: "auctionhouse",
        alias: null
      },
      {
        method: "honorsDetailed",
        returnType: "UserHonorsDetailedResponse",
        selection: "honors",
        alias: null
      },
      {
        method: "medalsDetailed",
        returnType: "UserMedalsDetailedResponse",
        selection: "medals",
        alias: null
      }
    ],
    rawMethods: [
      [
        "searchRaw",
        "search"
      ],
      [
        "virusRaw",
        "virus"
      ],
      [
        "organizedcrimesRaw",
        "organizedcrimes"
      ],
      [
        "networthRaw",
        "networth"
      ],
      [
        "neweventsRaw",
        "newevents"
      ],
      [
        "missionsRaw",
        "missions"
      ],
      [
        "moneyRaw",
        "money"
      ],
      [
        "organizedcrimeRaw",
        "organizedcrime"
      ],
      [
        "perksRaw",
        "perks"
      ],
      [
        "newmessagesRaw",
        "newmessages"
      ],
      [
        "notificationsRaw",
        "notifications"
      ],
      [
        "listRaw",
        "list"
      ],
      [
        "logRaw",
        "log"
      ],
      [
        "jobpointsRaw",
        "jobpoints"
      ],
      [
        "bloodtypeRaw",
        "bloodtype"
      ],
      [
        "playerlistsRaw",
        "playerlists"
      ],
      [
        "referralsRaw",
        "referrals"
      ],
      [
        "jobranksRaw",
        "jobranks"
      ],
      [
        "meritsRaw",
        "merits"
      ],
      [
        "messagesRaw",
        "messages"
      ],
      [
        "lookupRaw",
        "lookup"
      ],
      [
        "medalsRaw",
        "medals"
      ],
      [
        "personalstatsRaw",
        "personalstats"
      ],
      [
        "stocksRaw",
        "stocks"
      ],
      [
        "timestampRaw",
        "timestamp"
      ],
      [
        "tradeRaw",
        "trade"
      ],
      [
        "tradesRaw",
        "trades"
      ],
      [
        "revivesfullRaw",
        "revivesfull"
      ],
      [
        "skillsRaw",
        "skills"
      ],
      [
        "workstatsRaw",
        "workstats"
      ],
      [
        "travelRaw",
        "travel"
      ],
      [
        "weaponexpRaw",
        "weaponexp"
      ],
      [
        "propertyRaw",
        "property"
      ],
      [
        "racesRaw",
        "races"
      ],
      [
        "profileRaw",
        "profile"
      ],
      [
        "propertiesRaw",
        "properties"
      ],
      [
        "reportsRaw",
        "reports"
      ],
      [
        "revivesRaw",
        "revives"
      ],
      [
        "racingrecordsRaw",
        "racingrecords"
      ],
      [
        "refillsRaw",
        "refills"
      ],
      [
        "cooldownsRaw",
        "cooldowns"
      ],
      [
        "crimesRaw",
        "crimes"
      ],
      [
        "calendarRaw",
        "calendar"
      ],
      [
        "casinoRaw",
        "casino"
      ],
      [
        "competitionRaw",
        "competition"
      ],
      [
        "displayRaw",
        "display"
      ],
      [
        "educationRaw",
        "education"
      ],
      [
        "criminalrecordRaw",
        "criminalrecord"
      ],
      [
        "discordRaw",
        "discord"
      ],
      [
        "attacksfullRaw",
        "attacksfull"
      ],
      [
        "barsRaw",
        "bars"
      ],
      [
        "ammoRaw",
        "ammo"
      ],
      [
        "attacksRaw",
        "attacks"
      ],
      [
        "bazaarRaw",
        "bazaar"
      ],
      [
        "bountiesRaw",
        "bounties"
      ],
      [
        "basicRaw",
        "basic"
      ],
      [
        "battlestatsRaw",
        "battlestats"
      ],
      [
        "enlistedcarsRaw",
        "enlistedcars"
      ],
      [
        "hofRaw",
        "hof"
      ],
      [
        "honorsRaw",
        "honors"
      ],
      [
        "forumthreadsRaw",
        "forumthreads"
      ],
      [
        "gymRaw",
        "gym"
      ],
      [
        "itemmarketRaw",
        "itemmarket"
      ],
      [
        "itemmodsRaw",
        "itemmods"
      ],
      [
        "jobRaw",
        "job"
      ],
      [
        "iconsRaw",
        "icons"
      ],
      [
        "inventoryRaw",
        "inventory"
      ],
      [
        "factionRaw",
        "faction"
      ],
      [
        "equipmentRaw",
        "equipment"
      ],
      [
        "eventsRaw",
        "events"
      ],
      [
        "forumpostsRaw",
        "forumposts"
      ],
      [
        "forumsubscribedthreadsRaw",
        "forumsubscribedthreads"
      ],
      [
        "forumfeedRaw",
        "forumfeed"
      ],
      [
        "forumfriendsRaw",
        "forumfriends"
      ],
      [
        "halloweenRaw",
        "halloween"
      ],
      [
        "travelinventoryRaw",
        "travelinventory"
      ],
      [
        "auctionhouseRaw",
        "auctionhouse"
      ]
    ]
  },
  company: {
    selections: [
      "applications",
      "companies",
      "employees",
      "lookup",
      "news",
      "profile",
      "search",
      "snapshot",
      "stock",
      "incomechart",
      "timestamp"
    ],
    options: [],
    methods: [
      {
        method: "lookup",
        returnType: "CompanyLookupResponse",
        selection: "lookup",
        alias: null,
        idArgument: false
      },
      {
        method: "applications",
        returnType: "CompanyApplicationsResponse",
        selection: "applications",
        alias: null,
        idArgument: false
      },
      {
        method: "companies",
        returnType: "CompaniesResponse",
        selection: "companies",
        alias: null,
        idArgument: false
      },
      {
        method: "timestamp",
        returnType: "TimestampResponse",
        selection: "timestamp",
        alias: null,
        idArgument: false
      },
      {
        method: "profile",
        returnType: "CompanyProfileBundle",
        selection: "profile",
        alias: null,
        idArgument: false
      },
      {
        method: "detailed",
        returnType: "CompanyDetailedBundle",
        selection: "detailed",
        alias: "profile",
        idArgument: false
      },
      {
        method: "employees",
        returnType: "CompanyEmployeesBundle",
        selection: "employees",
        alias: null,
        idArgument: false
      },
      {
        method: "news",
        returnType: "NewsResponse",
        selection: "news",
        alias: null,
        idArgument: false
      },
      {
        method: "search",
        returnType: "CompaniesSearchResponse",
        selection: "search",
        alias: null,
        idArgument: false
      },
      {
        method: "snapshot",
        returnType: "string",
        selection: "snapshot",
        alias: null,
        idArgument: false
      },
      {
        method: "incomechart",
        returnType: "CompanyIncomeChartResponse",
        selection: "incomechart",
        alias: null,
        idArgument: false
      },
      {
        method: "stock",
        returnType: "CompanyStockResponse",
        selection: "stock",
        alias: null,
        idArgument: false
      }
    ],
    rawMethods: [
      [
        "applicationsRaw",
        "applications"
      ],
      [
        "companiesRaw",
        "companies"
      ],
      [
        "employeesRaw",
        "employees"
      ],
      [
        "lookupRaw",
        "lookup"
      ],
      [
        "newsRaw",
        "news"
      ],
      [
        "profileRaw",
        "profile"
      ],
      [
        "searchRaw",
        "search"
      ],
      [
        "incomechartRaw",
        "incomechart"
      ],
      [
        "stockRaw",
        "stock"
      ],
      [
        "timestampRaw",
        "timestamp"
      ]
    ]
  },
  faction: {
    selections: [
      "revivesFull",
      "dirtybombs",
      "dirtbombs",
      "inventory",
      "warfarechains",
      "warfareraids",
      "warfareranked",
      "warfareterritory",
      "snapshot",
      "revives",
      "reports",
      "revivesfull",
      "stats",
      "search",
      "rankedwars",
      "rackets",
      "positions",
      "raidreport",
      "rankedwarreport",
      "raids",
      "utilities",
      "upgrades",
      "warfare",
      "weapons",
      "wars",
      "timestamp",
      "territory",
      "temporary",
      "territoryownership",
      "territorywars",
      "territorywarreport",
      "caches",
      "boosters",
      "cesium",
      "chainreport",
      "chain",
      "basic",
      "armor",
      "applications",
      "attacks",
      "balance",
      "attacksfull",
      "lookup",
      "hof",
      "medical",
      "news",
      "members",
      "drugs",
      "contributors",
      "chains",
      "crime",
      "crimes",
      "crimeexp",
      "headlines",
      "ochistory"
    ],
    options: [
      "chain_id",
      "crime_id",
      "raid_war_id",
      "ranked_war_id",
      "territory_war_id"
    ],
    methods: [
      {
        method: "dirtybombs",
        returnType: "FactionWarfareDirtyBombsResponse",
        selection: "dirtybombs",
        alias: null,
        idArgument: false
      },
      {
        method: "inventory",
        returnType: "FactionInventoryResponse",
        selection: "inventory",
        alias: null,
        idArgument: false
      },
      {
        method: "warfarechains",
        returnType: "FactionWarfareChainsResponse",
        selection: "warfarechains",
        alias: null,
        idArgument: false
      },
      {
        method: "warfareraids",
        returnType: "FactionWarfareRaidsResponse",
        selection: "warfareraids",
        alias: null,
        idArgument: false
      },
      {
        method: "warfareranked",
        returnType: "FactionWarfareRankedResponse",
        selection: "warfareranked",
        alias: null,
        idArgument: false
      },
      {
        method: "warfareterritory",
        returnType: "FactionWarfareTerritoryWarsResponse",
        selection: "warfareterritory",
        alias: null,
        idArgument: false
      },
      {
        method: "snapshot",
        returnType: "string",
        selection: "snapshot",
        alias: null,
        idArgument: false
      },
      {
        method: "dirtbombs",
        returnType: "FactionWarfareDirtyBombsResponse",
        selection: "dirtbombs",
        alias: "dirtybombs",
        idArgument: false
      },
      {
        method: "basic",
        returnType: "FactionBasicResponse",
        selection: "basic",
        alias: null,
        idArgument: false
      },
      {
        method: "members",
        returnType: "FactionMembersResponse",
        selection: "members",
        alias: null,
        idArgument: false
      },
      {
        method: "wars",
        returnType: "FactionWarsResponse",
        selection: "wars",
        alias: null,
        idArgument: false
      },
      {
        method: "rankedwars",
        returnType: "FactionRankedWarResponse",
        selection: "rankedwars",
        alias: null,
        idArgument: false
      },
      {
        method: "attacks",
        returnType: "AttacksResponse",
        selection: "attacks",
        alias: null,
        idArgument: false
      },
      {
        method: "attacksfull",
        returnType: "AttacksFullResponse",
        selection: "attacksfull",
        alias: null,
        idArgument: false
      },
      {
        method: "applications",
        returnType: "FactionApplicationsResponse",
        selection: "applications",
        alias: null,
        idArgument: false
      },
      {
        method: "armor",
        returnType: "FactionArmorBundle",
        selection: "armor",
        alias: null,
        idArgument: false
      },
      {
        method: "boosters",
        returnType: "FactionBoostersBundle",
        selection: "boosters",
        alias: null,
        idArgument: false
      },
      {
        method: "caches",
        returnType: "FactionCachesBundle",
        selection: "caches",
        alias: null,
        idArgument: false
      },
      {
        method: "cesium",
        returnType: "FactionCesiumBundle",
        selection: "cesium",
        alias: null,
        idArgument: false
      },
      {
        method: "lookup",
        returnType: "FactionLookupResponse",
        selection: "lookup",
        alias: null,
        idArgument: false
      },
      {
        method: "chain",
        returnType: "FactionOngoingChainResponse",
        selection: "chain",
        alias: null,
        idArgument: false
      },
      {
        method: "chains",
        returnType: "FactionChainsResponse",
        selection: "chains",
        alias: null,
        idArgument: false
      },
      {
        method: "chainreport",
        returnType: "FactionChainReportResponse",
        selection: "chainreport",
        alias: null,
        idArgument: false
      },
      {
        method: "balance",
        returnType: "FactionBalanceResponse",
        selection: "balance",
        alias: null,
        idArgument: false
      },
      {
        method: "contributors",
        returnType: "FactionContributorsResponse",
        selection: "contributors",
        alias: null,
        idArgument: false
      },
      {
        method: "crime",
        returnType: "FactionCrimeResponse",
        selection: "crime",
        alias: null,
        idArgument: false
      },
      {
        method: "crimeexp",
        returnType: "FactionCrimeExpResponse",
        selection: "crimeexp",
        alias: null,
        idArgument: false
      },
      {
        method: "crimes",
        returnType: "FactionCrimesResponse",
        selection: "crimes",
        alias: null,
        idArgument: false
      },
      {
        method: "drugs",
        returnType: "FactionDrugsBundle",
        selection: "drugs",
        alias: null,
        idArgument: false
      },
      {
        method: "rackets",
        returnType: "FactionRacketsResponse",
        selection: "rackets",
        alias: null,
        idArgument: false
      },
      {
        method: "medical",
        returnType: "FactionMedicalBundle",
        selection: "medical",
        alias: null,
        idArgument: false
      },
      {
        method: "hof",
        returnType: "FactionHofResponse",
        selection: "hof",
        alias: null,
        idArgument: false
      },
      {
        method: "positions",
        returnType: "FactionPositionsResponse",
        selection: "positions",
        alias: null,
        idArgument: false
      },
      {
        method: "search",
        returnType: "FactionSearchResponse",
        selection: "search",
        alias: null,
        idArgument: false
      },
      {
        method: "stats",
        returnType: "FactionStatsResponse",
        selection: "stats",
        alias: null,
        idArgument: false
      },
      {
        method: "raids",
        returnType: "FactionRaidsResponse",
        selection: "raids",
        alias: null,
        idArgument: false
      },
      {
        method: "raidreport",
        returnType: "FactionRaidWarReportResponse",
        selection: "raidreport",
        alias: null,
        idArgument: false
      },
      {
        method: "rankedwarreport",
        returnType: "FactionRankedWarReportResponse",
        selection: "rankedwarreport",
        alias: null,
        idArgument: false
      },
      {
        method: "reports",
        returnType: "ReportsResponse",
        selection: "reports",
        alias: null,
        idArgument: false
      },
      {
        method: "revives",
        returnType: "RevivesResponse",
        selection: "revives",
        alias: null,
        idArgument: false
      },
      {
        method: "revivesfull",
        returnType: "RevivesFullResponse",
        selection: "revivesfull",
        alias: null,
        idArgument: false
      },
      {
        method: "timestamp",
        returnType: "TimestampResponse",
        selection: "timestamp",
        alias: null,
        idArgument: false
      },
      {
        method: "temporary",
        returnType: "FactionTemporaryBundle",
        selection: "temporary",
        alias: null,
        idArgument: false
      },
      {
        method: "territory",
        returnType: "FactionTerritoriesResponse",
        selection: "territory",
        alias: null,
        idArgument: false
      },
      {
        method: "territoryownership",
        returnType: "FactionTerritoriesOwnershipResponse",
        selection: "territoryownership",
        alias: null,
        idArgument: false
      },
      {
        method: "territorywars",
        returnType: "FactionTerritoryWarsHistoryResponse",
        selection: "territorywars",
        alias: null,
        idArgument: false
      },
      {
        method: "territorywarreport",
        returnType: "FactionTerritoryWarReportResponse",
        selection: "territorywarreport",
        alias: null,
        idArgument: false
      },
      {
        method: "utilities",
        returnType: "FactionUtilitiesBundle",
        selection: "utilities",
        alias: null,
        idArgument: false
      },
      {
        method: "warfare",
        returnType: "FactionWarfareResponse",
        selection: "warfare",
        alias: null,
        idArgument: false
      },
      {
        method: "weapons",
        returnType: "FactionWeaponsBundle",
        selection: "weapons",
        alias: null,
        idArgument: false
      },
      {
        method: "news",
        returnType: "FactionNewsResponse",
        selection: "news",
        alias: null,
        idArgument: false
      },
      {
        method: "upgrades",
        returnType: "FactionUpgradesResponse",
        selection: "upgrades",
        alias: null,
        idArgument: false
      },
      {
        method: "headlines",
        returnType: "FactionHeadlinesResponse",
        selection: "headlines",
        alias: null
      },
      {
        method: "ochistory",
        returnType: "FactionOcHistoryResponse",
        selection: "ochistory",
        alias: null
      }
    ],
    rawMethods: [
      [
        "dirtybombsRaw",
        "dirtybombs"
      ],
      [
        "inventoryRaw",
        "inventory"
      ],
      [
        "warfarechainsRaw",
        "warfarechains"
      ],
      [
        "warfareraidsRaw",
        "warfareraids"
      ],
      [
        "warfarerankedRaw",
        "warfareranked"
      ],
      [
        "warfareterritoryRaw",
        "warfareterritory"
      ],
      [
        "revivesRaw",
        "revives"
      ],
      [
        "reportsRaw",
        "reports"
      ],
      [
        "revivesfullRaw",
        "revivesfull"
      ],
      [
        "statsRaw",
        "stats"
      ],
      [
        "searchRaw",
        "search"
      ],
      [
        "rankedwarsRaw",
        "rankedwars"
      ],
      [
        "racketsRaw",
        "rackets"
      ],
      [
        "positionsRaw",
        "positions"
      ],
      [
        "raidreportRaw",
        "raidreport"
      ],
      [
        "rankedwarreportRaw",
        "rankedwarreport"
      ],
      [
        "raidsRaw",
        "raids"
      ],
      [
        "utilitiesRaw",
        "utilities"
      ],
      [
        "upgradesRaw",
        "upgrades"
      ],
      [
        "warfareRaw",
        "warfare"
      ],
      [
        "weaponsRaw",
        "weapons"
      ],
      [
        "warsRaw",
        "wars"
      ],
      [
        "timestampRaw",
        "timestamp"
      ],
      [
        "territoryRaw",
        "territory"
      ],
      [
        "temporaryRaw",
        "temporary"
      ],
      [
        "territoryownershipRaw",
        "territoryownership"
      ],
      [
        "territorywarsRaw",
        "territorywars"
      ],
      [
        "territorywarreportRaw",
        "territorywarreport"
      ],
      [
        "cachesRaw",
        "caches"
      ],
      [
        "boostersRaw",
        "boosters"
      ],
      [
        "cesiumRaw",
        "cesium"
      ],
      [
        "chainreportRaw",
        "chainreport"
      ],
      [
        "chainRaw",
        "chain"
      ],
      [
        "basicRaw",
        "basic"
      ],
      [
        "armorRaw",
        "armor"
      ],
      [
        "applicationsRaw",
        "applications"
      ],
      [
        "attacksRaw",
        "attacks"
      ],
      [
        "balanceRaw",
        "balance"
      ],
      [
        "attacksfullRaw",
        "attacksfull"
      ],
      [
        "lookupRaw",
        "lookup"
      ],
      [
        "hofRaw",
        "hof"
      ],
      [
        "medicalRaw",
        "medical"
      ],
      [
        "newsRaw",
        "news"
      ],
      [
        "membersRaw",
        "members"
      ],
      [
        "drugsRaw",
        "drugs"
      ],
      [
        "contributorsRaw",
        "contributors"
      ],
      [
        "chainsRaw",
        "chains"
      ],
      [
        "crimeRaw",
        "crime"
      ],
      [
        "crimesRaw",
        "crimes"
      ],
      [
        "crimeexpRaw",
        "crimeexp"
      ],
      [
        "headlinesRaw",
        "headlines"
      ],
      [
        "ochistoryRaw",
        "ochistory"
      ]
    ]
  },
  forum: {
    selections: [
      "thread",
      "threads",
      "timestamp",
      "categories",
      "lookup",
      "posts",
      "search"
    ],
    options: [
      "category_ids",
      "thread_id"
    ],
    methods: [
      {
        method: "thread",
        returnType: "ForumThreadResponse",
        selection: "thread",
        alias: null,
        idArgument: false
      },
      {
        method: "categories",
        returnType: "ForumCategoriesResponse",
        selection: "categories",
        alias: null,
        idArgument: false
      },
      {
        method: "lookup",
        returnType: "ForumLookupResponse",
        selection: "lookup",
        alias: null,
        idArgument: false
      },
      {
        method: "threads",
        returnType: "ForumThreadsResponse",
        selection: "threads",
        alias: null,
        idArgument: false
      },
      {
        method: "posts",
        returnType: "ForumPostsResponse",
        selection: "posts",
        alias: null,
        idArgument: false
      },
      {
        method: "search",
        returnType: "ForumSearchResponse",
        selection: "search",
        alias: null,
        idArgument: false
      },
      {
        method: "timestamp",
        returnType: "TimestampResponse",
        selection: "timestamp",
        alias: null,
        idArgument: false
      }
    ],
    rawMethods: [
      [
        "threadRaw",
        "thread"
      ],
      [
        "threadsRaw",
        "threads"
      ],
      [
        "timestampRaw",
        "timestamp"
      ],
      [
        "categoriesRaw",
        "categories"
      ],
      [
        "searchRaw",
        "search"
      ],
      [
        "lookupRaw",
        "lookup"
      ],
      [
        "postsRaw",
        "posts"
      ]
    ]
  },
  key: {
    selections: [
      "log",
      "info"
    ],
    options: [],
    methods: [
      {
        method: "info",
        returnType: "KeyInfoResponse",
        selection: "info",
        alias: null,
        idArgument: false
      },
      {
        method: "log",
        returnType: "KeyLogResponse",
        selection: "log",
        alias: null,
        idArgument: false
      }
    ],
    rawMethods: [
      [
        "logRaw",
        "log"
      ],
      [
        "infoRaw",
        "info"
      ]
    ]
  },
  market: {
    selections: [
      "properties",
      "pointsmarket",
      "timestamp",
      "rentals",
      "lookup",
      "auctionhouselisting",
      "auctionhouse",
      "itemmarket",
      "bazaar",
      "pointshistory",
      "itemhistory"
    ],
    options: [
      "property_type_id"
    ],
    methods: [
      {
        method: "bazaar",
        returnType: "MarketBazaarBundle",
        selection: "bazaar",
        alias: null,
        idArgument: false
      },
      {
        method: "lookup",
        returnType: "MarketLookupResponse",
        selection: "lookup",
        alias: null,
        idArgument: false
      },
      {
        method: "timestamp",
        returnType: "TimestampResponse",
        selection: "timestamp",
        alias: null,
        idArgument: false
      },
      {
        method: "pointsmarket",
        returnType: "PointsMarketResponse",
        selection: "pointsmarket",
        alias: null,
        idArgument: false
      },
      {
        method: "properties",
        returnType: "MarketPropertiesResponse",
        selection: "properties",
        alias: null,
        idArgument: false
      },
      {
        method: "rentals",
        returnType: "MarketRentalsResponse",
        selection: "rentals",
        alias: null,
        idArgument: false
      },
      {
        method: "itemmarket",
        returnType: "MarketItemMarketResponse",
        selection: "itemmarket",
        alias: null,
        idArgument: false
      },
      {
        method: "auctionhouse",
        returnType: "AuctionHouseResponse",
        selection: "auctionhouse",
        alias: null,
        idArgument: false
      },
      {
        method: "auctionhouselisting",
        returnType: "AuctionHouseListingResponse",
        selection: "auctionhouselisting",
        alias: null,
        idArgument: false
      },
      {
        method: "pointshistory",
        returnType: "MarketPointsHistoryResponse",
        selection: "pointshistory",
        alias: null
      },
      {
        method: "itemhistory",
        returnType: "MarketItemHistoryResponse",
        selection: "itemhistory",
        alias: null
      }
    ],
    rawMethods: [
      [
        "propertiesRaw",
        "properties"
      ],
      [
        "pointsmarketRaw",
        "pointsmarket"
      ],
      [
        "timestampRaw",
        "timestamp"
      ],
      [
        "rentalsRaw",
        "rentals"
      ],
      [
        "lookupRaw",
        "lookup"
      ],
      [
        "auctionhouselistingRaw",
        "auctionhouselisting"
      ],
      [
        "auctionhouseRaw",
        "auctionhouse"
      ],
      [
        "itemmarketRaw",
        "itemmarket"
      ],
      [
        "bazaarRaw",
        "bazaar"
      ],
      [
        "pointshistoryRaw",
        "pointshistory"
      ],
      [
        "itemhistoryRaw",
        "itemhistory"
      ]
    ]
  },
  property: {
    selections: [
      "timestamp",
      "property",
      "lookup"
    ],
    options: [],
    methods: [
      {
        method: "property",
        returnType: "PropertyPropertyResponse",
        selection: "property",
        alias: null,
        idArgument: false
      },
      {
        method: "lookup",
        returnType: "PropertyLookupResponse",
        selection: "lookup",
        alias: null,
        idArgument: false
      },
      {
        method: "timestamp",
        returnType: "TimestampResponse",
        selection: "timestamp",
        alias: null,
        idArgument: false
      }
    ],
    rawMethods: [
      [
        "timestampRaw",
        "timestamp"
      ],
      [
        "propertyRaw",
        "property"
      ],
      [
        "lookupRaw",
        "lookup"
      ]
    ]
  },
  racing: {
    selections: [
      "records",
      "races",
      "tracks",
      "timestamp",
      "carupgrades",
      "cars",
      "race",
      "lookup"
    ],
    options: [
      "race_id",
      "track_id"
    ],
    methods: [
      {
        method: "race",
        returnType: "RacingRaceDetailsResponse",
        selection: "race",
        alias: null,
        idArgument: false
      },
      {
        method: "races",
        returnType: "RacingRacesResponse",
        selection: "races",
        alias: null,
        idArgument: false
      },
      {
        method: "records",
        returnType: "RacingTrackRecordsResponse",
        selection: "records",
        alias: null,
        idArgument: false
      },
      {
        method: "tracks",
        returnType: "RacingTracksResponse",
        selection: "tracks",
        alias: null,
        idArgument: false
      },
      {
        method: "cars",
        returnType: "RacingCarsResponse",
        selection: "cars",
        alias: null,
        idArgument: false
      },
      {
        method: "carupgrades",
        returnType: "RacingCarUpgradesResponse",
        selection: "carupgrades",
        alias: null,
        idArgument: false
      },
      {
        method: "lookup",
        returnType: "RacingLookupResponse",
        selection: "lookup",
        alias: null,
        idArgument: false
      },
      {
        method: "timestamp",
        returnType: "TimestampResponse",
        selection: "timestamp",
        alias: null,
        idArgument: false
      }
    ],
    rawMethods: [
      [
        "recordsRaw",
        "records"
      ],
      [
        "racesRaw",
        "races"
      ],
      [
        "tracksRaw",
        "tracks"
      ],
      [
        "timestampRaw",
        "timestamp"
      ],
      [
        "carupgradesRaw",
        "carupgrades"
      ],
      [
        "carsRaw",
        "cars"
      ],
      [
        "raceRaw",
        "race"
      ],
      [
        "lookupRaw",
        "lookup"
      ]
    ]
  },
  torn: {
    selections: [
      "museum",
      "merits",
      "medals",
      "organisedcrimes",
      "pawnshop",
      "organizedcrimes",
      "itemstats",
      "items",
      "logcategories",
      "lookup",
      "logtypes",
      "stocks",
      "stats",
      "subcrimes",
      "timestamp",
      "territory",
      "properties",
      "pokertables",
      "rockpaperscissors",
      "shoplifting",
      "searchforcash",
      "companies",
      "cityshops",
      "competition",
      "education",
      "crimes",
      "bank",
      "attacklog",
      "bounties",
      "cards",
      "calendar",
      "honors",
      "itembonuses",
      "hof",
      "itemammo",
      "itemmods",
      "itemdetails",
      "eliminationteam",
      "elimination",
      "factionhof",
      "gyms",
      "factiontree",
      "halloween",
      "headlines",
      "rankedwartemplates"
    ],
    options: [
      "crime_id",
      "ids",
      "log_category_id",
      "stock_id"
    ],
    methods: [
      {
        method: "museum",
        returnType: "TornMuseumResponse",
        selection: "museum",
        alias: null,
        idArgument: false
      },
      {
        method: "calendar",
        returnType: "TornCalendarResponse",
        selection: "calendar",
        alias: null,
        idArgument: false
      },
      {
        method: "items",
        returnType: "TornItemsResponse",
        selection: "items",
        alias: null,
        idArgument: false
      },
      {
        method: "itembonuses",
        returnType: "TornItemBonusesResponse",
        selection: "itembonuses",
        alias: null,
        idArgument: false
      },
      {
        method: "honors",
        returnType: "TornHonorsResponse",
        selection: "honors",
        alias: null,
        idArgument: false
      },
      {
        method: "medals",
        returnType: "TornMedalsResponse",
        selection: "medals",
        alias: null,
        idArgument: false
      },
      {
        method: "logcategories",
        returnType: "TornLogCategoriesResponse",
        selection: "logcategories",
        alias: null,
        idArgument: false
      },
      {
        method: "logtypes",
        returnType: "TornLogTypesResponse",
        selection: "logtypes",
        alias: null,
        idArgument: false
      },
      {
        method: "merits",
        returnType: "TornMeritsResponse",
        selection: "merits",
        alias: null,
        idArgument: false
      },
      {
        method: "itemammo",
        returnType: "TornItemAmmoResponse",
        selection: "itemammo",
        alias: null,
        idArgument: false
      },
      {
        method: "itemmods",
        returnType: "TornItemModsResponse",
        selection: "itemmods",
        alias: null,
        idArgument: false
      },
      {
        method: "properties",
        returnType: "TornProperties",
        selection: "properties",
        alias: null,
        idArgument: false
      },
      {
        method: "stocks",
        returnType: "TornStocksBundle",
        selection: "stocks",
        alias: null,
        idArgument: false
      },
      {
        method: "stock",
        returnType: "TornStockBundle",
        selection: "stocks",
        alias: null,
        idArgument: false
      },
      {
        method: "bounties",
        returnType: "TornBountiesResponse",
        selection: "bounties",
        alias: null,
        idArgument: false
      },
      {
        method: "bank",
        returnType: "TornBankResponse",
        selection: "bank",
        alias: null,
        idArgument: false
      },
      {
        method: "attacklog",
        returnType: "AttackLogResponse",
        selection: "attacklog",
        alias: null,
        idArgument: false
      },
      {
        method: "cards",
        returnType: "TornCardsResponse",
        selection: "cards",
        alias: null,
        idArgument: false
      },
      {
        method: "cityshops",
        returnType: "TornCityShopsResponse",
        selection: "cityshops",
        alias: null,
        idArgument: false
      },
      {
        method: "companies",
        returnType: "TornCompaniesResponse",
        selection: "companies",
        alias: null,
        idArgument: false
      },
      {
        method: "gyms",
        returnType: "TornGymsResponse",
        selection: "gyms",
        alias: null,
        idArgument: false
      },
      {
        method: "itemstats",
        returnType: "TornItemStatsResponse",
        selection: "itemstats",
        alias: null,
        idArgument: false
      },
      {
        method: "itemdetails",
        returnType: "TornItemDetailsResponse",
        selection: "itemdetails",
        alias: null,
        idArgument: false
      },
      {
        method: "pawnshop",
        returnType: "TornPawnshopBundle",
        selection: "pawnshop",
        alias: null,
        idArgument: false
      },
      {
        method: "pokertables",
        returnType: "TornPokerTablesResponse",
        selection: "pokertables",
        alias: null,
        idArgument: false
      },
      {
        method: "lookup",
        returnType: "TornLookupResponse",
        selection: "lookup",
        alias: null,
        idArgument: false
      },
      {
        method: "timestamp",
        returnType: "TimestampResponse",
        selection: "timestamp",
        alias: null,
        idArgument: false
      },
      {
        method: "competition",
        returnType: "TornCompetitionBundle",
        selection: "competition",
        alias: null,
        idArgument: false
      },
      {
        method: "crimes",
        returnType: "TornCrimesResponse",
        selection: "crimes",
        alias: null,
        idArgument: false
      },
      {
        method: "education",
        returnType: "TornEducationResponse",
        selection: "education",
        alias: null,
        idArgument: false
      },
      {
        method: "elimination",
        returnType: "TornEliminationTeamsResponse",
        selection: "elimination",
        alias: null,
        idArgument: false
      },
      {
        method: "eliminationteam",
        returnType: "TornEliminationTeamPlayersResponse",
        selection: "eliminationteam",
        alias: null,
        idArgument: false
      },
      {
        method: "factionhof",
        returnType: "TornFactionHofResponse",
        selection: "factionhof",
        alias: null,
        idArgument: false
      },
      {
        method: "factiontree",
        returnType: "TornFactionTreeResponse",
        selection: "factiontree",
        alias: null,
        idArgument: false
      },
      {
        method: "hof",
        returnType: "TornHofResponse",
        selection: "hof",
        alias: null,
        idArgument: false
      },
      {
        method: "organisedcrimes",
        returnType: "TornOrganisedCrimesBundle",
        selection: "organisedcrimes",
        alias: null,
        idArgument: false
      },
      {
        method: "organizedcrimes",
        returnType: "TornOrganizedCrimeResponse",
        selection: "organizedcrimes",
        alias: null,
        idArgument: false
      },
      {
        method: "rockpaperscissors",
        returnType: "TornRockPaperScissorsResponse",
        selection: "rockpaperscissors",
        alias: null,
        idArgument: false
      },
      {
        method: "searchforcash",
        returnType: "TornSearchForCashResponse",
        selection: "searchforcash",
        alias: null,
        idArgument: false
      },
      {
        method: "shoplifting",
        returnType: "TornShopliftingResponse",
        selection: "shoplifting",
        alias: null,
        idArgument: false
      },
      {
        method: "stats",
        returnType: "TornCityStatsResponse",
        selection: "stats",
        alias: null,
        idArgument: false
      },
      {
        method: "subcrimes",
        returnType: "TornSubcrimesResponse",
        selection: "subcrimes",
        alias: null,
        idArgument: false
      },
      {
        method: "territory",
        returnType: "TornTerritoriesResponse",
        selection: "territory",
        alias: null,
        idArgument: false
      },
      {
        method: "halloween",
        returnType: "TornHalloweenResponse",
        selection: "halloween",
        alias: null
      },
      {
        method: "headlines",
        returnType: "TornHeadlinesResponse",
        selection: "headlines",
        alias: null
      },
      {
        method: "rankedwartemplates",
        returnType: "TornRankedWarTemplatesResponse",
        selection: "rankedwartemplates",
        alias: null
      }
    ],
    rawMethods: [
      [
        "museumRaw",
        "museum"
      ],
      [
        "meritsRaw",
        "merits"
      ],
      [
        "medalsRaw",
        "medals"
      ],
      [
        "organisedcrimesRaw",
        "organisedcrimes"
      ],
      [
        "pawnshopRaw",
        "pawnshop"
      ],
      [
        "organizedcrimesRaw",
        "organizedcrimes"
      ],
      [
        "itemstatsRaw",
        "itemstats"
      ],
      [
        "itemsRaw",
        "items"
      ],
      [
        "logcategoriesRaw",
        "logcategories"
      ],
      [
        "lookupRaw",
        "lookup"
      ],
      [
        "logtypesRaw",
        "logtypes"
      ],
      [
        "stocksRaw",
        "stocks"
      ],
      [
        "statsRaw",
        "stats"
      ],
      [
        "subcrimesRaw",
        "subcrimes"
      ],
      [
        "timestampRaw",
        "timestamp"
      ],
      [
        "territoryRaw",
        "territory"
      ],
      [
        "propertiesRaw",
        "properties"
      ],
      [
        "pokertablesRaw",
        "pokertables"
      ],
      [
        "rockpaperscissorsRaw",
        "rockpaperscissors"
      ],
      [
        "shopliftingRaw",
        "shoplifting"
      ],
      [
        "searchforcashRaw",
        "searchforcash"
      ],
      [
        "companiesRaw",
        "companies"
      ],
      [
        "cityshopsRaw",
        "cityshops"
      ],
      [
        "competitionRaw",
        "competition"
      ],
      [
        "educationRaw",
        "education"
      ],
      [
        "crimesRaw",
        "crimes"
      ],
      [
        "bankRaw",
        "bank"
      ],
      [
        "attacklogRaw",
        "attacklog"
      ],
      [
        "bountiesRaw",
        "bounties"
      ],
      [
        "cardsRaw",
        "cards"
      ],
      [
        "calendarRaw",
        "calendar"
      ],
      [
        "itembonusesRaw",
        "itembonuses"
      ],
      [
        "honorsRaw",
        "honors"
      ],
      [
        "hofRaw",
        "hof"
      ],
      [
        "itemammoRaw",
        "itemammo"
      ],
      [
        "itemmodsRaw",
        "itemmods"
      ],
      [
        "itemdetailsRaw",
        "itemdetails"
      ],
      [
        "eliminationteamRaw",
        "eliminationteam"
      ],
      [
        "eliminationRaw",
        "elimination"
      ],
      [
        "factionhofRaw",
        "factionhof"
      ],
      [
        "gymsRaw",
        "gyms"
      ],
      [
        "factiontreeRaw",
        "factiontree"
      ],
      [
        "halloweenRaw",
        "halloween"
      ],
      [
        "headlinesRaw",
        "headlines"
      ],
      [
        "rankedwartemplatesRaw",
        "rankedwartemplates"
      ]
    ]
  }
};
export {
  AccessLevelError2 as AccessLevelError,
  ApiError2 as ApiError,
  BaseOptions2 as BaseOptions,
  CancelledError2 as CancelledError,
  CapabilitiesDocument2 as CapabilitiesDocument,
  ClientError2 as ClientError,
  CompanyApi2 as CompanyApi,
  CompanyOptions2 as CompanyOptions,
  DEFAULT_CACHE_TTL_MS2 as DEFAULT_CACHE_TTL_MS,
  DEFAULT_PER_IP_PER_MINUTE2 as DEFAULT_PER_IP_PER_MINUTE,
  DEFAULT_USER_AGENT2 as DEFAULT_USER_AGENT,
  DataRequestOptions,
  DeadlineExceededError2 as DeadlineExceededError,
  DecodeError2 as DecodeError,
  ENV_API_KEY2 as ENV_API_KEY,
  ENV_API_KEYS2 as ENV_API_KEYS,
  ENV_BASE_URL_V12 as ENV_BASE_URL_V1,
  ENV_BASE_URL_V22 as ENV_BASE_URL_V2,
  ENV_CACHE_TTL_SECS2 as ENV_CACHE_TTL_SECS,
  ENV_HTTP_TIMEOUT_SECS2 as ENV_HTTP_TIMEOUT_SECS,
  ENV_MAX_ATTEMPTS2 as ENV_MAX_ATTEMPTS,
  ENV_MAX_IN_FLIGHT2 as ENV_MAX_IN_FLIGHT,
  ENV_NETWORK_RETRY_BACKOFF_MS2 as ENV_NETWORK_RETRY_BACKOFF_MS,
  ENV_RATE_LIMIT_PER_IP2 as ENV_RATE_LIMIT_PER_IP,
  ENV_RATE_LIMIT_PER_KEY2 as ENV_RATE_LIMIT_PER_KEY,
  ENV_USER_AGENT2 as ENV_USER_AGENT,
  ENV_VALIDATION2 as ENV_VALIDATION,
  EnvConfigError2 as EnvConfigError,
  ExecutionOptions,
  ExecutorError2 as ExecutorError,
  FactionApi2 as FactionApi,
  FactionOptions2 as FactionOptions,
  FetchTransport2 as FetchTransport,
  ForumApi2 as ForumApi,
  ForumOptions2 as ForumOptions,
  HttpError2 as HttpError,
  KeyApi2 as KeyApi,
  KeyOptions2 as KeyOptions,
  MANUAL_MODEL_NAMES2 as MANUAL_MODEL_NAMES,
  MarketApi2 as MarketApi,
  MarketOptions2 as MarketOptions,
  MemoryCache2 as MemoryCache,
  NoUsableKeysError2 as NoUsableKeysError,
  OpenApi2 as OpenApi,
  OperationPager2 as OperationPager,
  Pagers2 as Pagers,
  PlanRequest2 as PlanRequest,
  PlannerError2 as PlannerError,
  PropertyApi2 as PropertyApi,
  PropertyOptions2 as PropertyOptions,
  RacingApi2 as RacingApi,
  RacingOptions2 as RacingOptions,
  RateLimiter2 as RateLimiter,
  RawSelectionBundle2 as RawSelectionBundle,
  RequestExecutor2 as RequestExecutor,
  RequestPlanner2 as RequestPlanner,
  ResourceApi2 as ResourceApi,
  ResourceCapabilities2 as ResourceCapabilities,
  ResourceOptions2 as ResourceOptions,
  RuntimeEnvConfig2 as RuntimeEnvConfig,
  SDK_DESCRIPTION,
  SDK_VERSION2 as SDK_VERSION,
  SPEC_OVERRIDES2 as SPEC_OVERRIDES,
  SPEC_SHA256,
  SPEC_VERSION,
  SdkError2 as SdkError,
  SortOrder2 as SortOrder,
  TORN_WEB_BASE,
  TimeoutError2 as TimeoutError,
  TornApi2 as TornApi,
  TornClient2 as TornClient,
  TornErrorCode2 as TornErrorCode,
  TornOptions2 as TornOptions,
  TornSdk2 as TornSdk,
  TransportError2 as TransportError,
  UserApi2 as UserApi,
  UserOptions2 as UserOptions,
  V1Catalog2 as V1Catalog,
  V1_ALLOWED_FILTERS2 as V1_ALLOWED_FILTERS,
  V1_RESOURCES2 as V1_RESOURCES,
  ValidationError2 as ValidationError,
  accessLevelOrder2 as accessLevelOrder,
  accessLevelSatisfies2 as accessLevelSatisfies,
  buildPlanRequest2 as buildPlanRequest,
  buildUrl2 as buildUrl,
  capabilitiesFromJson2 as capabilitiesFromJson,
  capabilitiesFromPath2 as capabilitiesFromPath,
  componentSchemaNames2 as componentSchemaNames,
  decodeManualModel2 as decodeManualModel,
  decodeModel2 as decodeModel,
  decodeModelWithWarnings2 as decodeModelWithWarnings,
  decodeSelectionBatch2 as decodeSelectionBatch,
  decodeSelectionBatchSettled2 as decodeSelectionBatchSettled,
  defaultCapabilities2 as defaultCapabilities,
  defaultExecutorConfig2 as defaultExecutorConfig,
  defaultRateLimitConfig2 as defaultRateLimitConfig,
  defaultRetryPolicy2 as defaultRetryPolicy,
  defaultScheduler2 as defaultScheduler,
  enumValues2 as enumValues,
  errorCode2 as errorCode,
  errorKind2 as errorKind,
  facadeManifest,
  formatTct,
  formatTctDateTime,
  fromTornTimestamp,
  exports_models as generatedModels,
  isAccessError2 as isAccessError,
  isAllowedV1Filter2 as isAllowedV1Filter,
  isJsonObject2 as isJsonObject,
  isKeyError2 as isKeyError,
  isKnownEnumValue2 as isKnownEnumValue,
  isRateLimit2 as isRateLimit,
  isRetryable2 as isRetryable,
  isSelectionCombinationError2 as isSelectionCombinationError,
  isTransient2 as isTransient,
  itemsAtPaths2 as itemsAtPaths,
  keyHint2 as keyHint,
  knownEnumValues2 as knownEnumValues,
  exports_manual as manualModels,
  mergeJson2 as mergeJson,
  exports_models2 as models,
  msUntilTctMidnight,
  nextTctMidnight,
  nextUtcMidnight2 as nextUtcMidnight,
  operation2 as operation,
  operationAccessLevels2 as operationAccessLevels,
  operationCacheTtlMs2 as operationCacheTtlMs,
  operationDefinitions2 as operationDefinitions,
  operationForPath2 as operationForPath,
  operationIds2 as operationIds,
  operationPlan2 as operationPlan,
  operations2 as operations,
  pageItems2 as pageItems,
  pageLink2 as pageLink,
  paginatedOperationIds2 as paginatedOperationIds,
  parseDotenv2 as parseDotenv,
  parseLosslessJson2 as parseLosslessJson,
  readDotenv2 as readDotenv,
  readTextFile2 as readTextFile,
  redactedConfig2 as redactedConfig,
  requestFromLink2 as requestFromLink,
  requiredAccess2 as requiredAccess,
  retryAfterMs2 as retryAfterMs,
  runtimeEnv2 as runtimeEnv,
  runtimeEnvWithDotenv2 as runtimeEnvWithDotenv,
  runtimeV1Fallback2 as runtimeV1Fallback,
  sanitizeErrorMessage2 as sanitizeErrorMessage,
  selectionAccessLevels2 as selectionAccessLevels,
  selectionCacheTtlMs2 as selectionCacheTtlMs,
  selectionModelDefinitions2 as selectionModelDefinitions,
  specificationSha2562 as specificationSha256,
  specificationVersion2 as specificationVersion,
  stringifyLosslessJson2 as stringifyLosslessJson,
  tctNow,
  tctStartOfDay,
  toTornTimestamp,
  tornErrorCodeInfo2 as tornErrorCodeInfo,
  tornErrorCodes2 as tornErrorCodes,
  tornNow,
  tornUrls,
  validateExecutorConfig2 as validateExecutorConfig,
  validateModel2 as validateModel,
  validateSchema2 as validateSchema
};

//# debugId=D1C94E5476B09D7F64756E2164756E21
//# sourceMappingURL=index.js.map
