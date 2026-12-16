import type { DataRequestOptions, ExecutionOptions, Integer } from "../types.ts";

export enum SortOrder { Asc = "ASC", Desc = "DESC" }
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
  extraFilters?: Record<string,string>;
  extraPathArgs?: Record<string,string>;
}

/** Options shared by every resource, with chainable builders. */
export class BaseOptions {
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
  executionOptions: ExecutionOptions = {};
  legacySelections: string[] = [];
  extraFilters: Record<string,string> = {};
  extraPathArgs: Record<string,string> = {};
  constructor(value: BaseOptionsInit = {}) {
    Object.assign(this,value);
    if (value.id !== undefined) this.id=String(value.id);
    this.executionOptions={...value.executionOptions};
    this.legacySelections=[...value.legacySelections ?? []];
    this.extraFilters={...value.extraFilters};
    this.extraPathArgs={...value.extraPathArgs};
  }
  static default() { return new BaseOptions(); }
  withId(value: string | number | bigint): this {this.id=String(value);return this;}
  withLimit(value: number): this {this.limit=value;return this;}
  withFrom(value: Integer): this {this.from=value;return this;}
  withTo(value: Integer): this {this.to=value;return this;}
  withOffset(value: number): this {this.offset=value;return this;}
  withCat(value: string): this {this.cat=value;return this;}
  withStat(value: string): this {this.stat=value;return this;}
  withFilters(value: string): this {this.filters=value;return this;}
  withSort(value: SortOrder | "ASC" | "DESC"): this {this.sort=value;return this;}
  /** Sets `sortby` (spec 6.24). Prefer this over the deprecated crime `filters` field values and attack/revive `filters=idFilter` (removal scheduled June 1, 2027). */
  withSortBy(value: SortBy): this {this.sortby=value;return this;}
  withStriptags(value: boolean): this {this.striptags=value;return this;}
  withTarget(value: string): this {this.target=value;return this;}
  withName(value: string): this {this.name=value;return this;}
  withBonus(value: string): this {this.bonus=value;return this;}
  withIds(value: string): this {this.ids=value;return this;}
  withLog(value: string): this {this.log=value;return this;}
  withComment(value: string): this {this.comment=value;return this;}
  withTimestamp(value: string): this {this.timestamp=value;return this;}
  withCursor(value: string): this {return this.withExtraFilter("cursor",value);}
  /** Sets `nanostamp` (paging cursor for user `log` and faction `news`). */
  withNanostamp(value: string | number | bigint): this {return this.withExtraFilter("nanostamp",String(value));}
  withExecutionOptions(value: ExecutionOptions): this {this.executionOptions={...value};return this;}
  withMaxAttempts(value: number): this {this.executionOptions.maxAttempts=value;return this;}
  /** Timeout duration is expressed in milliseconds throughout the TypeScript SDK. */
  withRequestTimeout(value: number): this {this.executionOptions.requestTimeoutMs=value;return this;}
  withLegacySelection(value: string): this {this.legacySelections.push(value);return this;}
  withExtraFilter(name: string,value: string): this {this.extraFilters[name]=value;return this;}
  withExtraPathArg(name: string,value: string): this {this.extraPathArgs[name]=value;return this;}
  intoDataRequestOptions(): DataRequestOptions {
    const filters: Record<string,string>={};
    for (const name of ["limit","from","to","offset","cat","stat","filters","sort","sortby","striptags","target","name","bonus","ids","log","comment","timestamp"] as const) {
      const value=this[name];if(value !== undefined) filters[name]=String(value);
    }
    return { ...(this.id !== undefined ? {id:this.id}:{}), filters:{...filters,...this.extraFilters},pathArgs:{...this.extraPathArgs},legacySelections:[...this.legacySelections],executionOptions:{...this.executionOptions}};
  }
}

export interface ResourceOptionsInit { base?: BaseOptionsInit; }
export class ResourceOptions {
  base: BaseOptions;
  constructor(value: ResourceOptionsInit = {}) {this.base=new BaseOptions(value.base);}
  withBase(value: BaseOptions): this {this.base=value;return this;}
  withId(value: string | number | bigint): this {this.base.withId(value);return this;}
  intoDataRequestOptions(): DataRequestOptions {return this.base.intoDataRequestOptions();}
  protected specialPaths(values: Record<string,string | undefined>): DataRequestOptions {
    const result=this.base.intoDataRequestOptions();
    for (const [key,value] of Object.entries(values)) if(value !== undefined){result.id ??= value;result.pathArgs ??={};result.pathArgs[key]=value;}
    return result;
  }
}
// RESOURCE OPTIONS
export interface UserOptionsInit extends ResourceOptionsInit {
  crimeId?: string | number | bigint;
  tradeId?: string | number | bigint;
}
export class UserOptions extends ResourceOptions {
  crimeId?: string;
  tradeId?: string;
  constructor(value: UserOptionsInit = {}) { super(value);
    if (value.crimeId !== undefined) this.crimeId = String(value.crimeId);
    if (value.tradeId !== undefined) this.tradeId = String(value.tradeId);
  }
  static default() { return new UserOptions(); }
  withCrimeId(value: string | number | bigint): this { this.crimeId=String(value);return this; }
  withTradeId(value: string | number | bigint): this { this.tradeId=String(value);return this; }
  override intoDataRequestOptions(): DataRequestOptions {return this.specialPaths({crimeId:this.crimeId,tradeId:this.tradeId});}
}
export interface CompanyOptionsInit extends ResourceOptionsInit {
}
export class CompanyOptions extends ResourceOptions {
  constructor(value: CompanyOptionsInit = {}) { super(value);
  }
  static default() { return new CompanyOptions(); }
  withTypeId(value:string|number|bigint):this { this.base.withExtraPathArg("typeId",String(value));return this;}
  withCategory(value:string):this {this.base.withCat(value);return this;}
  withSnapshotTimestamp(value:string|number|bigint):this {this.base.withTimestamp(String(value));return this;}
}
export interface FactionOptionsInit extends ResourceOptionsInit {
  chainId?: string | number | bigint;
  crimeId?: string | number | bigint;
  raidWarId?: string | number | bigint;
  rankedWarId?: string | number | bigint;
  territoryWarId?: string | number | bigint;
}
export class FactionOptions extends ResourceOptions {
  chainId?: string;
  crimeId?: string;
  raidWarId?: string;
  rankedWarId?: string;
  territoryWarId?: string;
  constructor(value: FactionOptionsInit = {}) { super(value);
    if (value.chainId !== undefined) this.chainId = String(value.chainId);
    if (value.crimeId !== undefined) this.crimeId = String(value.crimeId);
    if (value.raidWarId !== undefined) this.raidWarId = String(value.raidWarId);
    if (value.rankedWarId !== undefined) this.rankedWarId = String(value.rankedWarId);
    if (value.territoryWarId !== undefined) this.territoryWarId = String(value.territoryWarId);
  }
  static default() { return new FactionOptions(); }
  withChainId(value: string | number | bigint): this { this.chainId=String(value);return this; }
  withCrimeId(value: string | number | bigint): this { this.crimeId=String(value);return this; }
  withRaidWarId(value: string | number | bigint): this { this.raidWarId=String(value);return this; }
  withRankedWarId(value: string | number | bigint): this { this.rankedWarId=String(value);return this; }
  withTerritoryWarId(value: string | number | bigint): this { this.territoryWarId=String(value);return this; }
  override intoDataRequestOptions(): DataRequestOptions {return this.specialPaths({chainId:this.chainId,crimeId:this.crimeId,raidWarId:this.raidWarId,rankedWarId:this.rankedWarId,territoryWarId:this.territoryWarId});}
}
export interface ForumOptionsInit extends ResourceOptionsInit {
  categoryIds?: string | number | bigint;
  threadId?: string | number | bigint;
}
export class ForumOptions extends ResourceOptions {
  categoryIds?: string;
  threadId?: string;
  constructor(value: ForumOptionsInit = {}) { super(value);
    if (value.categoryIds !== undefined) this.categoryIds = String(value.categoryIds);
    if (value.threadId !== undefined) this.threadId = String(value.threadId);
  }
  static default() { return new ForumOptions(); }
  withCategoryIds(value: string | number | bigint): this { this.categoryIds=String(value);return this; }
  withThreadId(value: string | number | bigint): this { this.threadId=String(value);return this; }
  override intoDataRequestOptions(): DataRequestOptions {return this.specialPaths({categoryIds:this.categoryIds,threadId:this.threadId});}
}
export interface KeyOptionsInit extends ResourceOptionsInit {
}
export class KeyOptions extends ResourceOptions {
  constructor(value: KeyOptionsInit = {}) { super(value);
  }
  static default() { return new KeyOptions(); }
}
export interface MarketOptionsInit extends ResourceOptionsInit {
  propertyTypeId?: string | number | bigint;
}
export class MarketOptions extends ResourceOptions {
  propertyTypeId?: string;
  constructor(value: MarketOptionsInit = {}) { super(value);
    if (value.propertyTypeId !== undefined) this.propertyTypeId = String(value.propertyTypeId);
  }
  static default() { return new MarketOptions(); }
  withPropertyTypeId(value: string | number | bigint): this { this.propertyTypeId=String(value);return this; }
  override intoDataRequestOptions(): DataRequestOptions {return this.specialPaths({propertyTypeId:this.propertyTypeId});}
}
export interface PropertyOptionsInit extends ResourceOptionsInit {
}
export class PropertyOptions extends ResourceOptions {
  constructor(value: PropertyOptionsInit = {}) { super(value);
  }
  static default() { return new PropertyOptions(); }
}
export interface RacingOptionsInit extends ResourceOptionsInit {
  raceId?: string | number | bigint;
  trackId?: string | number | bigint;
}
export class RacingOptions extends ResourceOptions {
  raceId?: string;
  trackId?: string;
  constructor(value: RacingOptionsInit = {}) { super(value);
    if (value.raceId !== undefined) this.raceId = String(value.raceId);
    if (value.trackId !== undefined) this.trackId = String(value.trackId);
  }
  static default() { return new RacingOptions(); }
  withRaceId(value: string | number | bigint): this { this.raceId=String(value);return this; }
  withTrackId(value: string | number | bigint): this { this.trackId=String(value);return this; }
  override intoDataRequestOptions(): DataRequestOptions {return this.specialPaths({raceId:this.raceId,trackId:this.trackId});}
}
export interface TornOptionsInit extends ResourceOptionsInit {
  crimeId?: string | number | bigint;
  ids?: string | number | bigint;
  logCategoryId?: string | number | bigint;
  stockId?: string | number | bigint;
}
export class TornOptions extends ResourceOptions {
  crimeId?: string;
  ids?: string;
  logCategoryId?: string;
  stockId?: string;
  constructor(value: TornOptionsInit = {}) { super(value);
    if (value.crimeId !== undefined) this.crimeId = String(value.crimeId);
    if (value.ids !== undefined || value.ids !== undefined) this.ids = String(value.ids ?? value.ids);
    if (value.logCategoryId !== undefined) this.logCategoryId = String(value.logCategoryId);
    if (value.stockId !== undefined) this.stockId = String(value.stockId);
  }
  static default() { return new TornOptions(); }
  withShopId(value:string|number|bigint):this {this.base.withId(value).withExtraPathArg("shopId",String(value));return this;}
  withTypeId(value:string|number|bigint):this {this.base.withId(value).withExtraPathArg("typeId",String(value));return this;}
  withCrimeId(value: string | number | bigint): this { this.crimeId=String(value);return this; }
  withIds(value: string | number | bigint): this { this.ids=String(value);return this; }
  withLogCategoryId(value: string | number | bigint): this { this.logCategoryId=String(value);return this; }
  withStockId(value: string | number | bigint): this { this.stockId=String(value);return this; }
  override intoDataRequestOptions(): DataRequestOptions {return this.specialPaths({crimeId:this.crimeId,ids:this.ids,logCategoryId:this.logCategoryId,stockId:this.stockId});}
}
