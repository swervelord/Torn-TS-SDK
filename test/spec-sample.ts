/** Spec-valid sample payloads for facade tests: the generated model's sample with caller values laid over it. */
import { schemas } from "../src/generated/schema-data.ts";
import type { JsonValue } from "../src/types.ts";
import { sampleSchema } from "../tools/schema-samples.ts";

type Json = JsonValue | Record<string, unknown> | unknown[];
function overlay(base: Json, over: Json): Json {
  if (base && over && typeof base === "object" && typeof over === "object" && !Array.isArray(base) && !Array.isArray(over)) {
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [key, value] of Object.entries(over)) out[key] = key in out ? overlay(out[key] as Json, value as Json) : value;
    return out as Json;
  }
  if (Array.isArray(base) && Array.isArray(over)) return over.map(item => (base[0] === undefined ? item : overlay(base[0] as Json, item as Json)));
  return over;
}
/** `specSample("UserProfileResponse", {profile: {id: 1}})` is a complete, spec-valid profile response with `id` 1. */
export function specSample(model: string, values: Record<string, unknown> = {}): JsonValue {
  const schema = schemas[model];
  if (!schema) throw new Error("unknown model " + model);
  return overlay(sampleSchema(schema, schemas, { nonemptyArrays: true }), values) as JsonValue;
}
