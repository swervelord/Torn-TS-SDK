/**
 * Torn helpers: web URL builders, Torn timestamp <-> Date conversion and TCT (Torn City Time = UTC).
 * Pure functions with no I/O; safe in every runtime.
 */
import type { Integer } from "./types.js";
export declare const TORN_WEB_BASE = "https://www.torn.com";
type Id = Integer | string;
/** Web links to Torn pages. */
export declare const tornUrls: {
    readonly profile: (userId: Id) => string;
    readonly attack: (userId: Id) => string;
    readonly faction: (factionId: Id) => string;
    /** `joblist.php#/p=corpinfo&ID={id}` (canonical cross-SDK form). */
    readonly company: (companyId: Id) => string;
    readonly bazaar: (userId: Id) => string;
    readonly itemMarket: (itemId: Id) => string;
    readonly trade: (tradeId?: Id) => string;
    readonly forumThread: (forumId: Id, threadId: Id) => string;
    /** `properties.php#/p=propertyinfo&ID={id}` (canonical cross-SDK form). */
    readonly property: (propertyId: Id) => string;
    readonly sendMessage: (userId: Id) => string;
    /** Torn's user search for a name: `page.php?sid=UserList&searchname={urlencoded}`. */
    readonly userSearch: (name: string) => string;
};
/** Torn timestamps are Unix seconds (UTC). */
export declare function fromTornTimestamp(seconds: Integer): Date;
export declare function toTornTimestamp(date: Date | number): number;
/** Current Torn City Time (TCT is UTC). `now` is injectable for tests. */
export declare function tornNow(now?: number): Date;
/** Current TCT as a Torn timestamp (Unix seconds). `now` (ms) is injectable for tests. */
export declare function tctNow(now?: number): number;
/** `HH:MM:SS` TCT clock string. */
export declare function formatTct(date?: Date | number): string;
/** `HH:MM:SS - DD/MM/YY`, the format Torn shows in its header. */
export declare function formatTctDateTime(date?: Date | number): string;
/** Start of the TCT day containing `date` (daily resets happen at 00:00 TCT). */
export declare function tctStartOfDay(date?: Date | number): Date;
/** The next 00:00 TCT strictly after `date` (daily resets). */
export declare function nextTctMidnight(date?: Date | number): Date;
/** Milliseconds until the next 00:00 TCT. */
export declare function msUntilTctMidnight(now?: number): number;
export {};
