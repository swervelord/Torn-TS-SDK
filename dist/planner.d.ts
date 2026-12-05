import { type CapabilitiesDocument } from './capabilities.js';
import { V1Catalog } from './v1-catalog.js';
import type { PlanRequestData, RequestPlan } from './types.js';
/**
 * Routing rules: unknown selections pass through as v2 generic selections and unknown filters are forwarded verbatim;
 * selections Torn v2 serves through its own v1 fallback go to v2 and are re-planned on code 22; selections only v1
 * serves go to v1 (Torn's documented `/user/` form); requests carry access levels and cache TTLs.
 */
/** Mutable, chainable request builder. */
export declare class PlanRequest implements PlanRequestData {
    resource: string;
    selections: string[];
    id?: string;
    filters: Record<string, string>;
    pathArgs: Record<string, string>;
    legacySelections: string[];
    constructor(resource: string, selections?: readonly string[]);
    static new(resource: string, selections?: readonly string[]): PlanRequest;
    withId(id: string | number | bigint): this;
    withFilter(name: string, value: string | number | bigint | boolean): this;
    withPathArg(name: string, value: string | number | bigint): this;
    withLegacySelection(selection: string): this;
}
/** The most privileged level among the selections, or undefined when any of them is unknown. */
/** Plans request grouping, routing order, filter scrubbing and split fallback. */
export declare class RequestPlanner {
    readonly capabilities: CapabilitiesDocument;
    readonly v1Catalog: V1Catalog;
    constructor(capabilities?: CapabilitiesDocument);
    static fromCapabilities(capabilities: CapabilitiesDocument): RequestPlanner;
    static fromCapabilitiesFile(path: string | URL): Promise<RequestPlanner>;
    plan(request: PlanRequestData): RequestPlan;
    /** Filter names unknown to every route of the resource; they are forwarded verbatim to every request. */
    private unknownFilters;
    private filters;
    private generic;
}
