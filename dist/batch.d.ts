import type { ExecutionReport, JsonValue } from "./types.js";
import type { ValidationMode } from "./schema.js";
import { DecodeError, type SdkError } from "./errors.js";
import { type SelectionModelMap } from "./batch-models.js";
export { selectionModelDefinitions } from "./batch-models.js";
export type { SelectionModelMap } from "./batch-models.js";
export type ResourceName = keyof SelectionModelMap;
/** CSV selections are deliberately absent from the JSON selection map. */
export type JsonSelection<R extends ResourceName> = keyof SelectionModelMap[R] & string;
type SelectedFunction<R extends ResourceName, S extends readonly JsonSelection<R>[]> = {
    [I in keyof S]: (value: SelectionModelMap[R][S[I]]) => void;
}[number];
type SelectionIntersection<R extends ResourceName, S extends readonly JsonSelection<R>[]> = SelectedFunction<R, S> extends (value: infer Result) => void ? Result : never;
type DynamicSelectedFunction<R extends ResourceName, S extends readonly JsonSelection<R>[]> = {
    [K in S[number]]: (value: SelectionModelMap[R][K]) => void;
}[S[number]];
type DynamicSelectionIntersection<R extends ResourceName, S extends readonly JsonSelection<R>[]> = DynamicSelectedFunction<R, S> extends (value: infer Result) => void ? Result : never;
/** Literal tuples infer exactly their selected envelopes. A dynamically sized array cannot
 * guarantee any particular field and therefore exposes optional selected-model properties.
 * An individual tuple slot containing a union also retains that uncertainty.
 */
export type SelectionBatch<R extends ResourceName, S extends readonly JsonSelection<R>[]> = S[number] extends never ? Record<never, never> : number extends S["length"] ? Partial<DynamicSelectionIntersection<R, S>> : SelectionIntersection<R, S>;
export interface SelectionBatchReport<R extends ResourceName, S extends readonly JsonSelection<R>[]> {
    data: SelectionBatch<R, S>;
    report: ExecutionReport;
}
export interface BatchDecodeOptions {
    mode?: ValidationMode;
}
export interface SelectionBatchSettled<R extends ResourceName, S extends readonly JsonSelection<R>[]> {
    /** Every selection that decoded. */
    data: Partial<SelectionBatch<R, S>>;
    /** Selections that failed: DecodeError, or the API error of its own request after a code-4 split. */
    errors: Partial<Record<S[number], DecodeError | SdkError>>;
    report: ExecutionReport;
}
/** Decode all selected envelopes from one planner execution. Global unknown fields stay in
 * flattened extras, while another explicitly selected envelope never becomes a raw extra.
 * A failure throws a DecodeError whose `partial` holds the selections that did decode.
 */
export declare function decodeSelectionBatch<R extends ResourceName, const S extends readonly JsonSelection<R>[]>(resource: R, selections: S, value: JsonValue, detailStock?: boolean, options?: BatchDecodeOptions): SelectionBatch<R, S>;
/** Decode each selection independently: one selection's failure never discards the others. */
export declare function decodeSelectionBatchSettled<R extends ResourceName, const S extends readonly JsonSelection<R>[]>(resource: R, selections: S, value: JsonValue, detailStock?: boolean, options?: BatchDecodeOptions): {
    data: Partial<SelectionBatch<R, S>>;
    errors: Partial<Record<S[number], DecodeError>>;
};
