import type { DataRequestOptions, ExecutionOptions, Integer } from "../types.js";
export declare enum SortOrder {
    Asc = "ASC",
    Desc = "DESC"
}
/** `sortby` values: crimes use the four timestamp fields; attacks/revives use `timestamp` (default) or `id`. */
export type CrimeSortBy = "created_at" | "executed_at" | "ready_at" | "expired_at";
export type AttacksRevivesSortBy = "timestamp" | "id";
export type SortBy = CrimeSortBy | AttacksRevivesSortBy;
/** `filters` values for `forum.search`. */
export type ForumSearchFilter = "all" | "titles" | "original_posts" | "replies" | "polls";
export interface BaseOptionsInit {
    id?: string | number | bigint;
    limit?: number;
    from?: Integer;
    to?: Integer;
    offset?: number;
    cat?: string;
    stat?: string;
    filters?: string;
    sort?: SortOrder | "ASC" | "DESC";
    /** Sort/bound field (spec 6.24): crimes `created_at|executed_at|ready_at|expired_at`; attacks/revives `timestamp|id`. */
    sortby?: string;
    striptags?: boolean;
    target?: string;
    name?: string;
    bonus?: string;
    ids?: string;
    log?: string;
    comment?: string;
    timestamp?: string;
    executionOptions?: ExecutionOptions;
    legacySelections?: string[];
    extraFilters?: Record<string, string>;
    extraPathArgs?: Record<string, string>;
}
/** Options shared by every resource, with chainable builders. */
export declare class BaseOptions {
    id?: string;
    limit?: number;
    from?: Integer;
    to?: Integer;
    offset?: number;
    cat?: string;
    stat?: string;
    filters?: string;
    sort?: SortOrder | "ASC" | "DESC";
    /** Sort/bound field (spec 6.24): crimes `created_at|executed_at|ready_at|expired_at`; attacks/revives `timestamp|id`. */
    sortby?: string;
    striptags?: boolean;
    target?: string;
    name?: string;
    bonus?: string;
    ids?: string;
    log?: string;
    comment?: string;
    timestamp?: string;
    executionOptions: ExecutionOptions;
    legacySelections: string[];
    extraFilters: Record<string, string>;
    extraPathArgs: Record<string, string>;
    constructor(value?: BaseOptionsInit);
    static default(): BaseOptions;
    withId(value: string | number | bigint): this;
    withLimit(value: number): this;
    withFrom(value: Integer): this;
    withTo(value: Integer): this;
    withOffset(value: number): this;
    withCat(value: string): this;
    withStat(value: string): this;
    withFilters(value: string): this;
    withSort(value: SortOrder | "ASC" | "DESC"): this;
    /** Sets `sortby` (spec 6.24). Prefer this over the deprecated crime `filters` field values and attack/revive `filters=idFilter` (removal scheduled June 1, 2027). */
    withSortBy(value: SortBy): this;
    withStriptags(value: boolean): this;
    withTarget(value: string): this;
    withName(value: string): this;
    withBonus(value: string): this;
    withIds(value: string): this;
    withLog(value: string): this;
    withComment(value: string): this;
    withTimestamp(value: string): this;
    withCursor(value: string): this;
    /** Sets `nanostamp` (paging cursor for user `log` and faction `news`). */
    withNanostamp(value: string | number | bigint): this;
    withExecutionOptions(value: ExecutionOptions): this;
    withMaxAttempts(value: number): this;
    /** Timeout duration is expressed in milliseconds throughout the TypeScript SDK. */
    withRequestTimeout(value: number): this;
    withLegacySelection(value: string): this;
    withExtraFilter(name: string, value: string): this;
    withExtraPathArg(name: string, value: string): this;
    intoDataRequestOptions(): DataRequestOptions;
}
export interface ResourceOptionsInit {
    base?: BaseOptionsInit;
}
export declare class ResourceOptions {
    base: BaseOptions;
    constructor(value?: ResourceOptionsInit);
    withBase(value: BaseOptions): this;
    withId(value: string | number | bigint): this;
    intoDataRequestOptions(): DataRequestOptions;
    protected specialPaths(values: Record<string, string | undefined>): DataRequestOptions;
}
export interface UserOptionsInit extends ResourceOptionsInit {
    crimeId?: string | number | bigint;
    tradeId?: string | number | bigint;
}
export declare class UserOptions extends ResourceOptions {
    crimeId?: string;
    tradeId?: string;
    constructor(value?: UserOptionsInit);
    static default(): UserOptions;
    withCrimeId(value: string | number | bigint): this;
    withTradeId(value: string | number | bigint): this;
    intoDataRequestOptions(): DataRequestOptions;
}
export interface CompanyOptionsInit extends ResourceOptionsInit {
}
export declare class CompanyOptions extends ResourceOptions {
    constructor(value?: CompanyOptionsInit);
    static default(): CompanyOptions;
    withTypeId(value: string | number | bigint): this;
    withCategory(value: string): this;
    withSnapshotTimestamp(value: string | number | bigint): this;
}
export interface FactionOptionsInit extends ResourceOptionsInit {
    chainId?: string | number | bigint;
    crimeId?: string | number | bigint;
    raidWarId?: string | number | bigint;
    rankedWarId?: string | number | bigint;
    territoryWarId?: string | number | bigint;
}
export declare class FactionOptions extends ResourceOptions {
    chainId?: string;
    crimeId?: string;
    raidWarId?: string;
    rankedWarId?: string;
    territoryWarId?: string;
    constructor(value?: FactionOptionsInit);
    static default(): FactionOptions;
    withChainId(value: string | number | bigint): this;
    withCrimeId(value: string | number | bigint): this;
    withRaidWarId(value: string | number | bigint): this;
    withRankedWarId(value: string | number | bigint): this;
    withTerritoryWarId(value: string | number | bigint): this;
    intoDataRequestOptions(): DataRequestOptions;
}
export interface ForumOptionsInit extends ResourceOptionsInit {
    categoryIds?: string | number | bigint;
    threadId?: string | number | bigint;
}
export declare class ForumOptions extends ResourceOptions {
    categoryIds?: string;
    threadId?: string;
    constructor(value?: ForumOptionsInit);
    static default(): ForumOptions;
    withCategoryIds(value: string | number | bigint): this;
    withThreadId(value: string | number | bigint): this;
    intoDataRequestOptions(): DataRequestOptions;
}
export interface KeyOptionsInit extends ResourceOptionsInit {
}
export declare class KeyOptions extends ResourceOptions {
    constructor(value?: KeyOptionsInit);
    static default(): KeyOptions;
}
export interface MarketOptionsInit extends ResourceOptionsInit {
    propertyTypeId?: string | number | bigint;
}
export declare class MarketOptions extends ResourceOptions {
    propertyTypeId?: string;
    constructor(value?: MarketOptionsInit);
    static default(): MarketOptions;
    withPropertyTypeId(value: string | number | bigint): this;
    intoDataRequestOptions(): DataRequestOptions;
}
export interface PropertyOptionsInit extends ResourceOptionsInit {
}
export declare class PropertyOptions extends ResourceOptions {
    constructor(value?: PropertyOptionsInit);
    static default(): PropertyOptions;
}
export interface RacingOptionsInit extends ResourceOptionsInit {
    raceId?: string | number | bigint;
    trackId?: string | number | bigint;
}
export declare class RacingOptions extends ResourceOptions {
    raceId?: string;
    trackId?: string;
    constructor(value?: RacingOptionsInit);
    static default(): RacingOptions;
    withRaceId(value: string | number | bigint): this;
    withTrackId(value: string | number | bigint): this;
    intoDataRequestOptions(): DataRequestOptions;
}
export interface TornOptionsInit extends ResourceOptionsInit {
    crimeId?: string | number | bigint;
    ids?: string | number | bigint;
    logCategoryId?: string | number | bigint;
    stockId?: string | number | bigint;
}
export declare class TornOptions extends ResourceOptions {
    crimeId?: string;
    ids?: string;
    logCategoryId?: string;
    stockId?: string;
    constructor(value?: TornOptionsInit);
    static default(): TornOptions;
    withShopId(value: string | number | bigint): this;
    withTypeId(value: string | number | bigint): this;
    withCrimeId(value: string | number | bigint): this;
    withIds(value: string | number | bigint): this;
    withLogCategoryId(value: string | number | bigint): this;
    withStockId(value: string | number | bigint): this;
    intoDataRequestOptions(): DataRequestOptions;
}
