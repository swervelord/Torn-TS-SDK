import type { Integer, JsonValue } from "../types.js";
/** JSON primitives stay native TypeScript values. Number values do not retain the
 * lexical distinction between an integer token and a whole-valued float token;
 * asI64 accepts integer-valued numbers and signed 64-bit bigints.
 */
declare function asI64(value: JsonValue): Integer | undefined;
declare function asStr(value: JsonValue): string | undefined;
declare function get(value: JsonValue, field: string): JsonValue | undefined;
/** Companion utility namespace for the DynamicValue native JSON union. */
export declare const DynamicValue: Readonly<{
    asI64: typeof asI64;
    asStr: typeof asStr;
    get: typeof get;
}>;
export {};
