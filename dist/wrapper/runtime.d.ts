import type { TornClient } from "../client.js";
import type { HttpTransport } from "../transport.js";
import type { JsonValue, JsonObject, Decoder } from "../types.js";
import { ResourceOptions, TornOptions } from "./options.js";
import { type JsonSelection, type ResourceName, type SelectionBatch, type SelectionBatchReport, type SelectionBatchSettled } from "../batch.js";
/** JSON selection bundle exposing a flattened selection map and lookup helper. */
export declare class RawSelectionBundle {
    readonly selections: JsonObject;
    constructor(selections?: JsonObject);
    get(selection: string): JsonValue | undefined;
    toJSON(): JsonObject;
    intoValue(): JsonObject;
}
/** Options object, or an id shorthand (`market().itemmarket(206)`). */
export type OptionsOrId<O> = O | string | number | bigint;
export declare class ResourceApi<O extends ResourceOptions, R extends ResourceName = ResourceName> {
    #private;
    protected readonly client: TornClient<HttpTransport>;
    readonly resource: R;
    readonly supportedSelections: readonly string[];
    private readonly defaults;
    constructor(client: TornClient<HttpTransport>, resource: R, supportedSelections: readonly string[], defaults: () => O);
    rawClient(): TornClient<HttpTransport>;
    /** Accept an options object or an id shorthand; anything else is a clean ValidationError instead of a TypeError. */
    protected options(value: OptionsOrId<O> | undefined | null): O;
    /** Execute these selections together through the planner and infer their typed envelopes. */
    select<const S extends readonly JsonSelection<R>[]>(selections: S, options?: OptionsOrId<O>): Promise<SelectionBatch<R, S>>;
    /** Return inferred data together with the exact HTTP calls made by the planner/executor. */
    selectWithReport<const S extends readonly JsonSelection<R>[]>(selections: S, options?: OptionsOrId<O>): Promise<SelectionBatchReport<R, S>>;
    /**
     * Like selectWithReport, but a selection that fails to decode does not discard the others:
     * `data` holds every decoded selection and `errors` maps each failed selection to its DecodeError.
     */
    selectSettled<const S extends readonly JsonSelection<R>[]>(selections: S, options?: OptionsOrId<O>): Promise<SelectionBatchSettled<R, S>>;
    /**
     * Client-side argument checks. Selections unknown to this SDK are not refused: they pass through to
     * Torn as generic selections. Selections Torn serves for the key owner need no id.
     */
    protected validate(selection: string, options: O, json?: boolean): void;
    protected validateStockOptions(options: TornOptions, single: boolean): void;
    protected executeTyped<R>(selection: string, input: OptionsOrId<O> | undefined, model: string, manual: boolean): Promise<R>;
    protected executeText(selection: string, input: OptionsOrId<O> | undefined): Promise<string>;
    rawSelection(selection: string, input?: OptionsOrId<O>): Promise<RawSelectionBundle>;
    /** Raw JSON for any selections, including ones newer than this SDK (sent as v2 generic selections). */
    rawSelections(selections: Iterable<string>, input?: OptionsOrId<O>): Promise<RawSelectionBundle>;
    typedSelection<R>(selection: string, input?: OptionsOrId<O>, decoder?: Decoder<R>): Promise<R>;
}
