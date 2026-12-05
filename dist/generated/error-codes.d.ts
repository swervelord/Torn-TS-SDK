/** Torn API error codes (`{"error":{"code":N}}`). Values outside this enum are kept as plain numbers. */
export declare enum TornErrorCode {
    /** Unknown error: Unhandled error, should not occur. */
    Unknown = 0,
    /** Key is empty: Private key is empty in current request. */
    KeyEmpty = 1,
    /** Incorrect Key: Private key is wrong/incorrect format. */
    IncorrectKey = 2,
    /** Wrong type: Requesting an incorrect basic type. */
    WrongType = 3,
    /** Wrong fields: Requesting incorrect selection fields. */
    WrongFields = 4,
    /** Too many requests: Requests are blocked for a small period of time because of too many requests per user (max 100 per minute). */
    TooManyRequests = 5,
    /** Incorrect ID: Wrong ID value. */
    IncorrectId = 6,
    /** Incorrect ID-entity relation: A requested selection is private (For example, personal data of another user / faction). */
    IncorrectIdEntityRelation = 7,
    /** IP block: Current IP is banned for a small period of time because of abuse. */
    IpBlocked = 8,
    /** API disabled: Api system is currently disabled. */
    ApiDisabled = 9,
    /** Key owner is in federal jail: Current key can't be used because owner is in federal jail. */
    KeyOwnerInFederalJail = 10,
    /** Key change error: You can only change your API key once every 60 seconds. */
    KeyChangeCooldown = 11,
    /** Key read error: Error reading key from Database. */
    KeyReadError = 12,
    /** The key is temporarily disabled due to owner inactivity: The key owner hasn't been online for more than 7 days. */
    KeyTemporaryDisabled = 13,
    /** Daily read limit reached: Too many records have been pulled today by this user from our cloud services. */
    DailyReadLimitReached = 14,
    /** Temporary error: An error code specifically for testing purposes that has no dedicated meaning. */
    LogUnavailable = 15,
    /** Access level of this key is not high enough: Torn restricts selections based on the key access level. */
    AccessLevelTooLow = 16,
    /** Backend error occurred, please try again. */
    BackendError = 17,
    /** API key has been paused by the owner. */
    ApiKeyPaused = 18,
    /** Must be migrated to crimes 2.0. */
    MustMigrateToCrimesV2 = 19,
    /** Race not yet finished. */
    RaceNotFinished = 20,
    /** Incorrect category: Wrong cat value. */
    IncorrectCategory = 21,
    /** This selection is only available in API v1. */
    OnlyAvailableInApiV1 = 22,
    /** This selection is only available in API v2. */
    OnlyAvailableInApiV2 = 23,
    /** Closed temporarily. */
    ClosedTemporarily = 24,
    /** Invalid stat requested. */
    InvalidStatRequested = 25,
    /** Only category or stats are allowed in a single request. */
    OnlyCategoryOrStatsAllowed = 26,
    /** Must be migrated to organized crimes 2.0. */
    MustMigrateToOrganizedCrimesV2 = 27,
    /** Incorrect log ID. */
    IncorrectLogId = 28,
    /** Category selection unavailable for interaction logs. */
    CategorySelectionUnavailableForInteractionLogs = 29,
    /** File does not exist. */
    FileDoesNotExist = 30,
    /** City stats cron failed. */
    CityStatsCronFailed = 31,
    /** Endpoint closed until the attacking period. */
    EndpointClosedUntilAttackingPeriod = 32,
    /** No competition available. */
    NoCompetitionAvailable = 33
}
export type TornErrorCategory = "request" | "key" | "rate" | "ip" | "server" | "transient" | "access" | "routing";
/** What the executor does when Torn returns the code. */
export type TornErrorAction = "fail" | "rotate_key" | "wait_rate_window" | "retry_backoff" | "reroute_version";
export type KeyDisablePolicy = "none" | "client_lifetime" | "until_utc_midnight";
export interface TornErrorCodeInfo {
    readonly code: number;
    readonly name: string;
    readonly snake: string;
    readonly schema: string;
    readonly message: string;
    readonly category: TornErrorCategory;
    readonly action: TornErrorAction;
    readonly disableKey: KeyDisablePolicy;
    readonly retryable: boolean;
}
export declare const tornErrorCodes: Readonly<Record<number, TornErrorCodeInfo>>;
/** Policy for a Torn error code, or undefined for codes newer than this SDK (treated as `fail`). */
export declare function tornErrorCodeInfo(code: number | undefined): TornErrorCodeInfo | undefined;
/** Retry defaults. */
export declare const defaultRetryPolicy: {
    readonly maxAttempts: 4;
    readonly baseDelayMs: 500;
    readonly maxDelayMs: 30000;
    readonly jitter: "full" | "none";
    readonly retryAfterCapMs: 120000;
    readonly httpRetryStatuses: readonly number[];
    readonly networkErrors: "retry_backoff";
};
