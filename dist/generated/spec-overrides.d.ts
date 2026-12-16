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
}, {
    readonly schema: "KeyLogResponse";
    readonly within: "log";
    readonly property: "is_cached";
    readonly change: "optional";
    readonly evidence: "Required since spec 6.24.1 (2026-12-10). Relaxed so key-log or organized-crime payloads stored before the change still decode in tolerant mode; strict mode still reports the missing field.";
    readonly since: "6.24.1";
}, {
    readonly schema: "KeyLogResponse";
    readonly within: "log";
    readonly property: "parameters";
    readonly change: "optional";
    readonly evidence: "Required since spec 6.24.1 (2026-12-10). Relaxed so key-log or organized-crime payloads stored before the change still decode in tolerant mode; strict mode still reports the missing field.";
    readonly since: "6.24.1";
}, {
    readonly schema: "KeyLogResponse";
    readonly within: "log.parameters";
    readonly property: "value";
    readonly change: "type";
    readonly schema_override: {
        readonly oneOf: readonly [{
            readonly type: "string";
        }, {
            readonly type: "integer";
            readonly format: "int64";
        }];
    };
    readonly evidence: "GET /v2/key/log returns integers for numeric parameters such as 'limit', 'from', 'id' and 'log', and strings for the others (live validation, spec 6.28.0, 2026-12-15); the spec documents only strings.";
    readonly since: "6.28.0";
}, {
    readonly schema: "FactionCrimeRewardItem";
    readonly property: "uids";
    readonly change: "optional";
    readonly evidence: "Required since spec 6.24.1 (2026-12-10). Relaxed so key-log or organized-crime payloads stored before the change still decode in tolerant mode; strict mode still reports the missing field.";
    readonly since: "6.24.1";
}, {
    readonly schema: "TornCityStatsResponse";
    readonly within: "stats.communication";
    readonly property: "mails_friends";
    readonly change: "optional";
    readonly evidence: "Torn announced that torn/stats drops friends, coworkers and spouses from communication on January 1, 2027. Relaxed so both the current and the scheduled shape decode in tolerant mode; strict mode still reports the missing field. Re-check after the cutover.";
    readonly since: "6.24.1";
}, {
    readonly schema: "TornCityStatsResponse";
    readonly within: "stats.communication";
    readonly property: "mails_coworkers";
    readonly change: "optional";
    readonly evidence: "Torn announced that torn/stats drops friends, coworkers and spouses from communication on January 1, 2027. Relaxed so both the current and the scheduled shape decode in tolerant mode; strict mode still reports the missing field. Re-check after the cutover.";
    readonly since: "6.24.1";
}, {
    readonly schema: "TornCityStatsResponse";
    readonly within: "stats.communication";
    readonly property: "mails_spouses";
    readonly change: "optional";
    readonly evidence: "Torn announced that torn/stats drops friends, coworkers and spouses from communication on January 1, 2027. Relaxed so both the current and the scheduled shape decode in tolerant mode; strict mode still reports the missing field. Re-check after the cutover.";
    readonly since: "6.24.1";
}, {
    readonly schema: "FactionCrimeRewardPayout";
    readonly property: "amount";
    readonly change: "optional";
    readonly evidence: "Required since spec 6.28.0 (2026-12-15). Relaxed so organized-crime payloads stored before the change still decode in tolerant mode; strict mode still reports the missing field.";
    readonly since: "6.28.0";
}, {
    readonly schema: "FactionCrimeUser";
    readonly property: "name";
    readonly change: "optional";
    readonly evidence: "Required since spec 6.28.0 (2026-12-15). Relaxed so organized-crime payloads stored before the change still decode in tolerant mode; strict mode still reports the missing field.";
    readonly since: "6.28.0";
}];
