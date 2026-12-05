import type { JsonValue } from "./types.js";
/** Parse JSON without rounding integer tokens outside JavaScript's safe integer range. Bun exposes reviver source context. */
export declare function parseLosslessJson(text: string): JsonValue;
/** Serialize lossless SDK JSON. Bigints become unquoted integer tokens. */
export declare function stringifyLosslessJson(value: JsonValue, space?: number): string;
