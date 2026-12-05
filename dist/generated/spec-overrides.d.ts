/** Spec defects proven by live sweeps and applied by the generator (`optional`, `wire_name`, `type`). */
export declare const SPEC_OVERRIDES: readonly [{
    readonly schema: "TornItemStatsResponse";
    readonly property: "itemdetails";
    readonly change: "wire_name";
    readonly wire_name: "itemstats";
    readonly evidence: "GET /v2/torn/{ids}/itemstats returns the list under 'itemstats', not 'itemdetails' (live validation, spec 6.21.0, 2026-11-27; spec 6.22.0 still documents 'itemdetails')";
    readonly since: "6.21.0";
}, {
    readonly schema: "TornItemStats";
    readonly property: "name";
    readonly change: "type";
    readonly schema_override: {
        readonly type: "string";
    };
    readonly evidence: "GET /v2/torn/{ids}/itemstats returns item names (e.g. 'Katana') in 'name', not TornItemStatTitleEnum values (live validation, spec 6.21.0, 2026-11-27; unchanged at 6.22.0)";
    readonly since: "6.21.0";
}];
