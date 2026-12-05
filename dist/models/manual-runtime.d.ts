import type { JsonValue } from "../types.js";
import type { ValidationMode } from "../schema.js";
export declare const MANUAL_MODEL_NAMES: readonly string[];
/**
 * Deserialize compatibility models, including defaults, aliases, flattened extras, and custom unions. `mode: "strict"`
 * rejects undeclared properties and decodes nested generated models strictly.
 */
export declare function decodeManualModel<T>(name: string, value: JsonValue, options?: {
    selection?: string;
    operation?: string;
    mode?: ValidationMode;
}): T;
