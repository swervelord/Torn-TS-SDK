/** Committed manual decoder schema used by type generation and runtime validation. */
export declare const manualModelMetadata: {
    readonly DynamicValue: {
        readonly kind: "union";
        readonly variants: readonly ["null", "boolean", "int64", "float64", "string", "Array<DynamicValue>", "Record<string, DynamicValue>"];
    };
    readonly PaginatedMetadata: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "links";
            readonly key: "links";
            readonly type: "Nullable<PaginatedLinks>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly PaginatedLinks: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "prev";
            readonly key: "prev";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "next";
            readonly key: "next";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly PaginatedMetadataWithTotal: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "links";
            readonly key: "links";
            readonly type: "Nullable<PaginatedLinks>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "total";
            readonly key: "total";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly CompanyApplicationsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "applications";
            readonly key: "applications";
            readonly type: "Array<CompanyApplicationSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly CompanyCompaniesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "company";
            readonly key: "company";
            readonly type: "Nullable<CompanyProfile>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "companies";
            readonly key: "companies";
            readonly type: "Array<CompanyProfile>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "company_timestamp";
            readonly key: "company_timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "company_delay";
            readonly key: "company_delay";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "companies_timestamp";
            readonly key: "companies_timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "companies_delay";
            readonly key: "companies_delay";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadataWithTotal>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly CompanySearchBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "search";
            readonly key: "search";
            readonly type: "Array<CompanySearchEntry>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly CompanyLookupBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "selections";
            readonly key: "selections";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly CompanyNewsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "news";
            readonly key: "news";
            readonly type: "Record<string, CompanyNewsEntry>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: "companyNews";
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly CompanyTimestampBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly CompanyProfileBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "company";
            readonly key: "company";
            readonly type: "CompanyProfile";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly ["profile"];
            readonly custom: null;
        }];
    };
    readonly CompanyProfile: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly ["ID"];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "company_type";
            readonly key: "company_type";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "company_kind";
            readonly key: "type";
            readonly type: "Nullable<CompanyType>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rating";
            readonly key: "rating";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "age";
            readonly key: "age";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "days_old";
            readonly key: "days_old";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "created_at";
            readonly key: "created_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "image";
            readonly key: "image";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "daily_income";
            readonly key: "daily_income";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "weekly_income";
            readonly key: "weekly_income";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "income";
            readonly key: "income";
            readonly type: "Nullable<CompanyIncome>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "customers";
            readonly key: "customers";
            readonly type: "Nullable<CompanyCustomers>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "employees";
            readonly key: "employees";
            readonly type: "Nullable<Record<string, CompanyProfileEmployee>>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "director";
            readonly key: "director";
            readonly type: "Nullable<CompanyDirector>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "status";
            readonly key: "status";
            readonly type: "Nullable<UserStatus>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "funds";
            readonly key: "funds";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "popularity";
            readonly key: "popularity";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "efficiency";
            readonly key: "efficiency";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "environment";
            readonly key: "environment";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "trains";
            readonly key: "trains";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "applications_allowed";
            readonly key: "applications_allowed";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "advertisement_budget";
            readonly key: "advertisement_budget";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "upgrades";
            readonly key: "upgrades";
            readonly type: "Nullable<CompanyUpgrades>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "value";
            readonly key: "value";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly CompanyType: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly CompanyIncome: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "daily";
            readonly key: "daily";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "weekly";
            readonly key: "weekly";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly CompanyCustomers: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "daily";
            readonly key: "daily";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "weekly";
            readonly key: "weekly";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly CompanyDirector: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "status";
            readonly key: "status";
            readonly type: "Nullable<UserStatus>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "last_action";
            readonly key: "last_action";
            readonly type: "Nullable<UserLastAction>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly CompanyUpgrades: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "staff_room";
            readonly key: "staff_room";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "storage";
            readonly key: "storage";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "storage_capacity";
            readonly key: "storage_capacity";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: "optionalStringish";
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly CompanySearchEntry: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "company_kind";
            readonly key: "type";
            readonly type: "Nullable<CompanyType>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rating";
            readonly key: "rating";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "days_old";
            readonly key: "days_old";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "image";
            readonly key: "image";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "income";
            readonly key: "income";
            readonly type: "Nullable<CompanyIncome>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "customers";
            readonly key: "customers";
            readonly type: "Nullable<CompanyCustomers>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "director";
            readonly key: "director";
            readonly type: "Nullable<CompanyDirector>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "applications_allowed";
            readonly key: "applications_allowed";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly CompanyProfileEmployee: {
        readonly kind: "union";
        readonly variants: readonly ["CompanyProfileEmployeeDetails", "uint64"];
    };
    readonly CompanyProfileEmployeeDetails: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "position";
            readonly key: "position";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: "optionalPositionName";
        }, {
            readonly name: "days_in_company";
            readonly key: "days_in_company";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "status";
            readonly key: "status";
            readonly type: "Nullable<UserStatus>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "last_action";
            readonly key: "last_action";
            readonly type: "Nullable<UserLastAction>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly CompanyApplicationSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "user";
            readonly key: "user";
            readonly type: "Nullable<CompanyApplicationUser>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly ["player"];
            readonly custom: null;
        }, {
            readonly name: "message";
            readonly key: "message";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "valid_until";
            readonly key: "valid_until";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly ["expires_at"];
            readonly custom: null;
        }, {
            readonly name: "status";
            readonly key: "status";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly CompanyApplicationUser: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "level";
            readonly key: "level";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "stats";
            readonly key: "stats";
            readonly type: "Nullable<CompanyApplicationStats>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly CompanyApplicationStats: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "manual_labor";
            readonly key: "manual_labor";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "intelligence";
            readonly key: "intelligence";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "endurance";
            readonly key: "endurance";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly CompanyEmployeesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "company_employees";
            readonly key: "company_employees";
            readonly type: "Nullable<Record<string, CompanyEmployee>>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "employees";
            readonly key: "employees";
            readonly type: "Array<CompanyEmployee>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly CompanyEmployee: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "position";
            readonly key: "position";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: "optionalPositionName";
        }, {
            readonly name: "days_in_company";
            readonly key: "days_in_company";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "joined_at";
            readonly key: "joined_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "wage";
            readonly key: "wage";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "manual_labor";
            readonly key: "manual_labor";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "intelligence";
            readonly key: "intelligence";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "endurance";
            readonly key: "endurance";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "stats";
            readonly key: "stats";
            readonly type: "Nullable<CompanyEmployeeStats>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "effectiveness";
            readonly key: "effectiveness";
            readonly type: "Nullable<CompanyEmployeeEffectiveness>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "working_stats";
            readonly key: "working_stats";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "efficiency";
            readonly key: "efficiency";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "value";
            readonly key: "value";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "status";
            readonly key: "status";
            readonly type: "Nullable<UserStatus>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "last_action";
            readonly key: "last_action";
            readonly type: "Nullable<UserLastAction>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly CompanyEmployeeStats: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "manual_labor";
            readonly key: "manual_labor";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "intelligence";
            readonly key: "intelligence";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "endurance";
            readonly key: "endurance";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly CompanyEmployeeEffectiveness: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "working_stats";
            readonly key: "working_stats";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "settled_in";
            readonly key: "settled_in";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "book";
            readonly key: "book";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "merits";
            readonly key: "merits";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "director_education";
            readonly key: "director_education";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "management";
            readonly key: "management";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "wrong_gender";
            readonly key: "wrong_gender";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "addiction";
            readonly key: "addiction";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "inactivity";
            readonly key: "inactivity";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "total";
            readonly key: "total";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly CompanyStockBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "company_stock";
            readonly key: "company_stock";
            readonly type: "Record<string, CompanyStockEntry>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "stock";
            readonly key: "stock";
            readonly type: "Array<CompanyStockEntry>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly CompanyStockEntry: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "cost";
            readonly key: "cost";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rrp";
            readonly key: "rrp";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "price";
            readonly key: "price";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "in_stock";
            readonly key: "in_stock";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "on_order";
            readonly key: "on_order";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "sold_amount";
            readonly key: "sold_amount";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "sold_worth";
            readonly key: "sold_worth";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly CompanyNewsEntry: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "category";
            readonly key: "category";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "news";
            readonly key: "news";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly CompanyDetailedBundle: {
        readonly kind: "alias";
        readonly type: "CompanyProfileBundle";
    };
    readonly FactionBasicBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "basic";
            readonly key: "basic";
            readonly type: "FactionBasic";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionMembersBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "members";
            readonly key: "members";
            readonly type: "Array<FactionMemberSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionWarsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "wars";
            readonly key: "wars";
            readonly type: "FactionWarsSummary";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "pacts";
            readonly key: "pacts";
            readonly type: "Array<FactionPactSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionRankedWarsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "rankedwars";
            readonly key: "rankedwars";
            readonly type: "Array<FactionRankedWarSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionApplicationsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "applications";
            readonly key: "applications";
            readonly type: "Array<FactionApplicationSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionArmorBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "armor";
            readonly key: "armor";
            readonly type: "FactionLegacyItemSelection";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionBoostersBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "boosters";
            readonly key: "boosters";
            readonly type: "FactionLegacyItemSelection";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionCachesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "caches";
            readonly key: "caches";
            readonly type: "FactionLegacyItemSelection";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionCesiumBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "cesium";
            readonly key: "cesium";
            readonly type: "FactionLegacyItemSelection";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionCrimeBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "crime";
            readonly key: "crime";
            readonly type: "FactionCrime";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionCrimeExpBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "crimeexp";
            readonly key: "crimeexp";
            readonly type: "FactionCrimeExpSelection";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionCrimesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "crimes";
            readonly key: "crimes";
            readonly type: "Array<FactionCrime>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionDrugsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "drugs";
            readonly key: "drugs";
            readonly type: "FactionLegacyItemSelection";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionLookupBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "selections";
            readonly key: "selections";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionChainBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "chain";
            readonly key: "chain";
            readonly type: "FactionOngoingChainSummary";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionChainsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "chains";
            readonly key: "chains";
            readonly type: "Array<FactionChainSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionChainReportBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "chainreport";
            readonly key: "chainreport";
            readonly type: "FactionChainReportSummary";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionBalanceBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "balance";
            readonly key: "balance";
            readonly type: "FactionBalanceSummary";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionContributorsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "contributors";
            readonly key: "contributors";
            readonly type: "Array<FactionContributorSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionMedicalBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "medical";
            readonly key: "medical";
            readonly type: "FactionLegacyItemSelection";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionRacketsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "rackets";
            readonly key: "rackets";
            readonly type: "Array<FactionRacketSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionHofBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "hof";
            readonly key: "hof";
            readonly type: "FactionHofSummary";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionPositionsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "positions";
            readonly key: "positions";
            readonly type: "Array<FactionPositionSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionSearchBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "search";
            readonly key: "search";
            readonly type: "Array<FactionSearchSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionStatsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "stats";
            readonly key: "stats";
            readonly type: "Array<FactionStatSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionRaidsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "raids";
            readonly key: "raids";
            readonly type: "Array<FactionRaidSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionTimestampBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionTemporaryBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "temporary";
            readonly key: "temporary";
            readonly type: "FactionLegacyItemSelection";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionAttacksBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "attacks";
            readonly key: "attacks";
            readonly type: "Array<UserAttack>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionAttacksFullBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "attacks";
            readonly key: "attacks";
            readonly type: "Array<UserAttackFull>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionRevivesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "revives";
            readonly key: "revives";
            readonly type: "Array<UserRevive>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionRevivesFullBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "revives";
            readonly key: "revives";
            readonly type: "Array<UserReviveFull>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionReportsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "reports";
            readonly key: "reports";
            readonly type: "Array<UserReportSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionTerritoryBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "territory";
            readonly key: "territory";
            readonly type: "Array<FactionTerritorySummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionTerritoryOwnershipBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "territory_ownership";
            readonly key: "territoryOwnership";
            readonly type: "Array<FactionTerritoryOwnershipSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionTerritoryWarsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "territorywars";
            readonly key: "territorywars";
            readonly type: "Array<FactionTerritoryWarHistoryEntry>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionRaidReportBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "raidreport";
            readonly key: "raidreport";
            readonly type: "FactionRaidReportSummary";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionRankedWarReportBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "rankedwarreport";
            readonly key: "rankedwarreport";
            readonly type: "FactionRankedWarReportSummary";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionTerritoryWarReportBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "territorywarreport";
            readonly key: "territorywarreport";
            readonly type: "FactionTerritoryWarReportSummary";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionWarfareBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "warfare";
            readonly key: "warfare";
            readonly type: "Array<FactionWarfareEntry>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionUtilitiesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "utilities";
            readonly key: "utilities";
            readonly type: "FactionLegacyItemSelection";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionWeaponsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "weapons";
            readonly key: "weapons";
            readonly type: "FactionLegacyItemSelection";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionNewsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "news";
            readonly key: "news";
            readonly type: "Array<FactionNewsEntry>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionUpgradesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "state";
            readonly key: "state";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "upgrades";
            readonly key: "upgrades";
            readonly type: "Nullable<FactionUpgradesSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionBasic: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "tag";
            readonly key: "tag";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "tag_image";
            readonly key: "tag_image";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "respect";
            readonly key: "respect";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "members";
            readonly key: "members";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "leader_id";
            readonly key: "leader_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "co_leader_id";
            readonly key: "co_leader_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rank";
            readonly key: "rank";
            readonly type: "Nullable<FactionRank>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionRank: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "division";
            readonly key: "division";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "level";
            readonly key: "level";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "position";
            readonly key: "position";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "wins";
            readonly key: "wins";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionMemberSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "level";
            readonly key: "level";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "position";
            readonly key: "position";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "days_in_faction";
            readonly key: "days_in_faction";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_revivable";
            readonly key: "is_revivable";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "status";
            readonly key: "status";
            readonly type: "Nullable<FactionMemberStatus>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "last_action";
            readonly key: "last_action";
            readonly type: "Nullable<FactionLastAction>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionMemberStatus: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "state";
            readonly key: "state";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "color";
            readonly key: "color";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "description";
            readonly key: "description";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "details";
            readonly key: "details";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "plane_image_type";
            readonly key: "plane_image_type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "until";
            readonly key: "until";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionLastAction: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "status";
            readonly key: "status";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "relative";
            readonly key: "relative";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionWarsSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "raids";
            readonly key: "raids";
            readonly type: "Array<FactionRaidWarSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "ranked";
            readonly key: "ranked";
            readonly type: "Nullable<FactionRankedWarDetails>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionRaidWarSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "war_id";
            readonly key: "war_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly ["id"];
            readonly custom: null;
        }, {
            readonly name: "start";
            readonly key: "start";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "end";
            readonly key: "end";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "factions";
            readonly key: "factions";
            readonly type: "Array<FactionWarFactionSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionRankedWarDetails: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "war_id";
            readonly key: "war_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly ["id"];
            readonly custom: null;
        }, {
            readonly name: "target";
            readonly key: "target";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "start";
            readonly key: "start";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "end";
            readonly key: "end";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "winner";
            readonly key: "winner";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "factions";
            readonly key: "factions";
            readonly type: "Array<FactionWarFactionSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionWarFactionSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "score";
            readonly key: "score";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "chain";
            readonly key: "chain";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_aggressor";
            readonly key: "is_aggressor";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionPactSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "faction_id";
            readonly key: "faction_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "faction_name";
            readonly key: "faction_name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "until";
            readonly key: "until";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionRankedWarSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly ["war_id"];
            readonly custom: null;
        }, {
            readonly name: "start";
            readonly key: "start";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "end";
            readonly key: "end";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "target";
            readonly key: "target";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "winner";
            readonly key: "winner";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "factions";
            readonly key: "factions";
            readonly type: "Array<FactionWarFactionSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionApplicationSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "user";
            readonly key: "user";
            readonly type: "Nullable<FactionApplicantSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "message";
            readonly key: "message";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "valid_until";
            readonly key: "valid_until";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "status";
            readonly key: "status";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionApplicantSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "level";
            readonly key: "level";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "stats";
            readonly key: "stats";
            readonly type: "Nullable<FactionApplicantStats>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionApplicantStats: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "strength";
            readonly key: "strength";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "speed";
            readonly key: "speed";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "dexterity";
            readonly key: "dexterity";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "defense";
            readonly key: "defense";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionBalanceSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "faction";
            readonly key: "faction";
            readonly type: "Nullable<FactionBalanceFaction>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "members";
            readonly key: "members";
            readonly type: "Array<FactionBalanceMember>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionBalanceFaction: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "money";
            readonly key: "money";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "points";
            readonly key: "points";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "scope";
            readonly key: "scope";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionBalanceMember: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "username";
            readonly key: "username";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "money";
            readonly key: "money";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "points";
            readonly key: "points";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionContributorSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "username";
            readonly key: "username";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "value";
            readonly key: "value";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "in_faction";
            readonly key: "in_faction";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionLegacyItemSelection: {
        readonly kind: "union";
        readonly variants: readonly ["Record<string, FactionLegacyItemEntry>", "Array<FactionLegacyItemEntry>", "JsonValue"];
    };
    readonly FactionLegacyItemEntry: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "ID";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly ["id"];
            readonly custom: null;
        }, {
            readonly name: "item_id";
            readonly key: "item_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "uid";
            readonly key: "uid";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "item_type";
            readonly key: "type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "category";
            readonly key: "category";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "quantity";
            readonly key: "quantity";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "available";
            readonly key: "available";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "loaned";
            readonly key: "loaned";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "loaned_to";
            readonly key: "loaned_to";
            readonly type: "Nullable<FactionLegacyItemLoanTarget>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "market_price";
            readonly key: "market_price";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "average_price";
            readonly key: "average_price";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "damage";
            readonly key: "damage";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "accuracy";
            readonly key: "accuracy";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "armor";
            readonly key: "armor";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "quality";
            readonly key: "quality";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "bonus";
            readonly key: "bonus";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "required";
            readonly key: "required";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionLegacyItemLoanTarget: {
        readonly kind: "union";
        readonly variants: readonly ["uint64", "string", "FactionLegacyItemLoanUser", "boolean"];
    };
    readonly FactionLegacyItemLoanUser: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionCrimeExpSelection: {
        readonly kind: "union";
        readonly variants: readonly ["Record<string, FactionCrimeExpEntry>", "Array<FactionCrimeExpEntry>", "JsonValue"];
    };
    readonly FactionCrimeExpEntry: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "crime_exp";
            readonly key: "crimeexp";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly ["crime_exp"];
            readonly custom: null;
        }, {
            readonly name: "position";
            readonly key: "position";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rank";
            readonly key: "rank";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionHofSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "rank";
            readonly key: "rank";
            readonly type: "Nullable<FactionHofValueString>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "respect";
            readonly key: "respect";
            readonly type: "Nullable<FactionHofValue>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "chain";
            readonly key: "chain";
            readonly type: "Nullable<FactionHofValue>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionHofValueString: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "rank";
            readonly key: "rank";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "value";
            readonly key: "value";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionHofValue: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "rank";
            readonly key: "rank";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "value";
            readonly key: "value";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionPositionSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_default";
            readonly key: "is_default";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "abilities";
            readonly key: "abilities";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionSearchSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "respect";
            readonly key: "respect";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "members";
            readonly key: "members";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "members_max";
            readonly key: "members_max";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "leader";
            readonly key: "leader";
            readonly type: "Nullable<FactionSearchLeader>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "co_leader";
            readonly key: "co_leader";
            readonly type: "Nullable<FactionSearchLeader>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "image";
            readonly key: "image";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "tag_image";
            readonly key: "tag_image";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "tag";
            readonly key: "tag";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_destroyed";
            readonly key: "is_destroyed";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_recruiting";
            readonly key: "is_recruiting";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionSearchLeader: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionStatSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "value";
            readonly key: "value";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionOngoingChainSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "current";
            readonly key: "current";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "max";
            readonly key: "max";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "timeout";
            readonly key: "timeout";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "modifier";
            readonly key: "modifier";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "cooldown";
            readonly key: "cooldown";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "start";
            readonly key: "start";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "end";
            readonly key: "end";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionChainSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "chain";
            readonly key: "chain";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "respect";
            readonly key: "respect";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "start";
            readonly key: "start";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "end";
            readonly key: "end";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionChainReportSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "faction_id";
            readonly key: "faction_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "start";
            readonly key: "start";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "end";
            readonly key: "end";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "details";
            readonly key: "details";
            readonly type: "Nullable<FactionChainReportDetailsSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "bonuses";
            readonly key: "bonuses";
            readonly type: "Array<FactionChainReportBonusSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "attackers";
            readonly key: "attackers";
            readonly type: "Array<FactionChainReportAttackerSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "non_attackers";
            readonly key: "non_attackers";
            readonly type: "Array<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionChainReportDetailsSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "chain";
            readonly key: "chain";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "respect";
            readonly key: "respect";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "members";
            readonly key: "members";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "targets";
            readonly key: "targets";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "war";
            readonly key: "war";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "best";
            readonly key: "best";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "leave";
            readonly key: "leave";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "mug";
            readonly key: "mug";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "hospitalize";
            readonly key: "hospitalize";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "assists";
            readonly key: "assists";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "retaliations";
            readonly key: "retaliations";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "overseas";
            readonly key: "overseas";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "draws";
            readonly key: "draws";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "escapes";
            readonly key: "escapes";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "losses";
            readonly key: "losses";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionChainReportBonusSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "attacker_id";
            readonly key: "attacker_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "defender_id";
            readonly key: "defender_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "chain";
            readonly key: "chain";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "respect";
            readonly key: "respect";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionChainReportAttackerSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "respect";
            readonly key: "respect";
            readonly type: "Nullable<FactionChainReportAttackerRespectSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "attacks";
            readonly key: "attacks";
            readonly type: "Nullable<FactionChainReportAttacksSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionChainReportAttackerRespectSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "total";
            readonly key: "total";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "average";
            readonly key: "average";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "best";
            readonly key: "best";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionChainReportAttacksSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "total";
            readonly key: "total";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "leave";
            readonly key: "leave";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "mug";
            readonly key: "mug";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "hospitalize";
            readonly key: "hospitalize";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "assists";
            readonly key: "assists";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "retaliations";
            readonly key: "retaliations";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "overseas";
            readonly key: "overseas";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "draws";
            readonly key: "draws";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "escapes";
            readonly key: "escapes";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly ["escpaces"];
            readonly custom: null;
        }, {
            readonly name: "losses";
            readonly key: "losses";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "war";
            readonly key: "war";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "bonuses";
            readonly key: "bonuses";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionCrime: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "previous_crime_id";
            readonly key: "previous_crime_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "difficulty";
            readonly key: "difficulty";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "status";
            readonly key: "status";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "created_at";
            readonly key: "created_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "planning_at";
            readonly key: "planning_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "ready_at";
            readonly key: "ready_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "expired_at";
            readonly key: "expired_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "executed_at";
            readonly key: "executed_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "slots";
            readonly key: "slots";
            readonly type: "Array<FactionCrimeSlot>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rewards";
            readonly key: "rewards";
            readonly type: "Nullable<FactionCrimeReward>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionCrimeSlot: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "position";
            readonly key: "position";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "position_info";
            readonly key: "position_info";
            readonly type: "Nullable<FactionCrimePositionInfo>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "item_requirement";
            readonly key: "item_requirement";
            readonly type: "Nullable<FactionCrimeItemRequirement>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "user";
            readonly key: "user";
            readonly type: "Nullable<FactionCrimeUser>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "checkpoint_pass_rate";
            readonly key: "checkpoint_pass_rate";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionCrimePositionInfo: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "label";
            readonly key: "label";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "number";
            readonly key: "number";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionCrimeItemRequirement: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_reusable";
            readonly key: "is_reusable";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_available";
            readonly key: "is_available";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionCrimeUser: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "outcome";
            readonly key: "outcome";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "outcome_duration";
            readonly key: "outcome_duration";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "item_outcome";
            readonly key: "item_outcome";
            readonly type: "Nullable<FactionCrimeUserItemOutcome>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "joined_at";
            readonly key: "joined_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "progress";
            readonly key: "progress";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionCrimeUserItemOutcome: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "owned_by";
            readonly key: "owned_by";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "item_id";
            readonly key: "item_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "item_uid";
            readonly key: "item_uid";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "outcome";
            readonly key: "outcome";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionCrimeReward: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "money";
            readonly key: "money";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "items";
            readonly key: "items";
            readonly type: "Array<FactionCrimeRewardItem>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "respect";
            readonly key: "respect";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "scope";
            readonly key: "scope";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "payout";
            readonly key: "payout";
            readonly type: "Nullable<FactionCrimeRewardPayout>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionCrimeRewardItem: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "quantity";
            readonly key: "quantity";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionCrimeRewardPayout: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "payout_type";
            readonly key: "type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "percentage";
            readonly key: "percentage";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "paid_by";
            readonly key: "paid_by";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "paid_at";
            readonly key: "paid_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionRacketSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "territory";
            readonly key: "territory";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "faction_id";
            readonly key: "faction_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "level";
            readonly key: "level";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "description";
            readonly key: "description";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "reward";
            readonly key: "reward";
            readonly type: "Nullable<FactionRacketRewardSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "created_at";
            readonly key: "created_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "changed_at";
            readonly key: "changed_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionRacketRewardSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "reward_type";
            readonly key: "type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "quantity";
            readonly key: "quantity";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionRaidSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "start";
            readonly key: "start";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "end";
            readonly key: "end";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "aggressor";
            readonly key: "aggressor";
            readonly type: "Nullable<FactionWarfareFactionSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "defender";
            readonly key: "defender";
            readonly type: "Nullable<FactionWarfareFactionSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionTerritorySummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "acquired_at";
            readonly key: "acquired_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "sector";
            readonly key: "sector";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "size";
            readonly key: "size";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "density";
            readonly key: "density";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "slots";
            readonly key: "slots";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "respect";
            readonly key: "respect";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "coordinates";
            readonly key: "coordinates";
            readonly type: "Nullable<FactionTerritoryCoordinatesSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "racket";
            readonly key: "racket";
            readonly type: "Nullable<FactionRacketSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionTerritoryCoordinatesSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "x";
            readonly key: "x";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "y";
            readonly key: "y";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionTerritoryOwnershipSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "irradiated";
            readonly key: "irradiated";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "owned_by";
            readonly key: "owned_by";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "acquired_at";
            readonly key: "acquired_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionTerritoryWarHistoryEntry: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "war_id";
            readonly key: "war_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "territory";
            readonly key: "territory";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "start";
            readonly key: "start";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "end";
            readonly key: "end";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "target";
            readonly key: "target";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "result";
            readonly key: "result";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "factions";
            readonly key: "factions";
            readonly type: "Array<FactionTerritoryWarParticipantSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionTerritoryWarParticipantSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "score";
            readonly key: "score";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_aggressor";
            readonly key: "is_aggressor";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionChainWarfareSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "chain";
            readonly key: "chain";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "respect";
            readonly key: "respect";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "start";
            readonly key: "start";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "end";
            readonly key: "end";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "faction";
            readonly key: "faction";
            readonly type: "Nullable<FactionWarfareFactionSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionTerritoryWarfareSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "territory";
            readonly key: "territory";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "start";
            readonly key: "start";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "end";
            readonly key: "end";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "target";
            readonly key: "target";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "result";
            readonly key: "result";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "aggressor";
            readonly key: "aggressor";
            readonly type: "Nullable<FactionWarfareFactionSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "defender";
            readonly key: "defender";
            readonly type: "Nullable<FactionWarfareFactionSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionWarfareEntry: {
        readonly kind: "union";
        readonly variants: readonly ["FactionRankedWarDetails", "FactionTerritoryWarfareSummary", "FactionChainWarfareSummary", "FactionRaidSummary", "FactionUnknownWarfareEntry"];
    };
    readonly FactionUnknownWarfareEntry: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionWarfareFactionSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "score";
            readonly key: "score";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "chain";
            readonly key: "chain";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_aggressor";
            readonly key: "is_aggressor";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "respect_lost";
            readonly key: "respect_lost";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "players_on_wall";
            readonly key: "players_on_wall";
            readonly type: "Array<FactionWarfareWallPlayerSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionWarfareWallPlayerSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionWarfareUserSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionNewsEntry: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "text";
            readonly key: "text";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionRaidReportSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "start";
            readonly key: "start";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "end";
            readonly key: "end";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "aggressor";
            readonly key: "aggressor";
            readonly type: "Nullable<FactionRaidReportSideSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "defender";
            readonly key: "defender";
            readonly type: "Nullable<FactionRaidReportSideSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionRaidReportSideSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "score";
            readonly key: "score";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "attackers";
            readonly key: "attackers";
            readonly type: "Array<FactionRaidReportAttackerSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "non_attackers";
            readonly key: "non_attackers";
            readonly type: "Array<FactionRaidReportUserSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionRaidReportAttackerSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "user";
            readonly key: "user";
            readonly type: "Nullable<FactionRaidReportUserSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "attacks";
            readonly key: "attacks";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "damage";
            readonly key: "damage";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionRaidReportUserSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionRankedWarReportSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "start";
            readonly key: "start";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "end";
            readonly key: "end";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "winner";
            readonly key: "winner";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "forfeit";
            readonly key: "forfeit";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "factions";
            readonly key: "factions";
            readonly type: "Array<FactionRankedWarReportFactionSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionRankedWarReportFactionSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "score";
            readonly key: "score";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "attacks";
            readonly key: "attacks";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rank";
            readonly key: "rank";
            readonly type: "Nullable<FactionRankedWarReportRankSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rewards";
            readonly key: "rewards";
            readonly type: "Nullable<FactionRankedWarReportRewardsSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "members";
            readonly key: "members";
            readonly type: "Array<FactionRankedWarReportMemberSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionRankedWarReportRankSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "before";
            readonly key: "before";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "after";
            readonly key: "after";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionRankedWarReportRewardsSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "respect";
            readonly key: "respect";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "points";
            readonly key: "points";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "items";
            readonly key: "items";
            readonly type: "Array<FactionRankedWarReportRewardItemSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionRankedWarReportRewardItemSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "quantity";
            readonly key: "quantity";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionRankedWarReportMemberSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "level";
            readonly key: "level";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "score";
            readonly key: "score";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "attacks";
            readonly key: "attacks";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionTerritoryWarReportSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "territory";
            readonly key: "territory";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "started_at";
            readonly key: "started_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "ended_at";
            readonly key: "ended_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "winner";
            readonly key: "winner";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "result";
            readonly key: "result";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "factions";
            readonly key: "factions";
            readonly type: "Array<FactionTerritoryWarReportFactionSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionTerritoryWarReportFactionSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "score";
            readonly key: "score";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_aggressor";
            readonly key: "is_aggressor";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "clears";
            readonly key: "clears";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "joins";
            readonly key: "joins";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "members";
            readonly key: "members";
            readonly type: "Array<FactionTerritoryWarReportMemberSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionTerritoryWarReportMemberSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "username";
            readonly key: "username";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "level";
            readonly key: "level";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "score";
            readonly key: "score";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "joins";
            readonly key: "joins";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "clears";
            readonly key: "clears";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionUpgradesSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "core";
            readonly key: "core";
            readonly type: "Nullable<FactionUpgradeCore>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "peace";
            readonly key: "peace";
            readonly type: "Array<FactionUpgradeBranch>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "war";
            readonly key: "war";
            readonly type: "Array<FactionUpgradeBranch>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionUpgradeCore: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "upgrades";
            readonly key: "upgrades";
            readonly type: "Array<FactionUpgradeDetails>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionUpgradeBranch: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "order";
            readonly key: "order";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "multiplier";
            readonly key: "multiplier";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "upgrades";
            readonly key: "upgrades";
            readonly type: "Array<FactionUpgradeDetails>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly FactionUpgradeDetails: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "ability";
            readonly key: "ability";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "level";
            readonly key: "level";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "cost";
            readonly key: "cost";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "unlocked_at";
            readonly key: "unlocked_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly ForumCategoriesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "categories";
            readonly key: "categories";
            readonly type: "Array<ForumCategory>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly ForumLookupBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "selections";
            readonly key: "selections";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly ForumThreadsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "threads";
            readonly key: "threads";
            readonly type: "Array<ForumThread>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly ForumThreadBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "thread";
            readonly key: "thread";
            readonly type: "ForumThread";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly ForumPostsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "posts";
            readonly key: "posts";
            readonly type: "Array<ForumPost>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly ForumTimestampBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly ForumCategory: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "title";
            readonly key: "title";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "acronym";
            readonly key: "acronym";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "threads";
            readonly key: "threads";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly ForumThread: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "title";
            readonly key: "title";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "forum_id";
            readonly key: "forum_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "posts";
            readonly key: "posts";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "views";
            readonly key: "views";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rating";
            readonly key: "rating";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_locked";
            readonly key: "is_locked";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_sticky";
            readonly key: "is_sticky";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "has_poll";
            readonly key: "has_poll";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "first_post_time";
            readonly key: "first_post_time";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "last_post_time";
            readonly key: "last_post_time";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "content";
            readonly key: "content";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "content_raw";
            readonly key: "content_raw";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "poll";
            readonly key: "poll";
            readonly type: "Nullable<ForumPoll>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "author";
            readonly key: "author";
            readonly type: "Nullable<ForumUserSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "last_poster";
            readonly key: "last_poster";
            readonly type: "Nullable<ForumUserSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "new_posts";
            readonly key: "new_posts";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly ForumPost: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "thread_id";
            readonly key: "thread_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "author";
            readonly key: "author";
            readonly type: "Nullable<ForumUserSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_legacy";
            readonly key: "is_legacy";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_topic";
            readonly key: "is_topic";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_edited";
            readonly key: "is_edited";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_pinned";
            readonly key: "is_pinned";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "created_time";
            readonly key: "created_time";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "edited_by";
            readonly key: "edited_by";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "has_quote";
            readonly key: "has_quote";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "quoted_post_id";
            readonly key: "quoted_post_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "content";
            readonly key: "content";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "likes";
            readonly key: "likes";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "dislikes";
            readonly key: "dislikes";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly ForumUserSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "username";
            readonly key: "username";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "karma";
            readonly key: "karma";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly ForumPoll: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "question";
            readonly key: "question";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "answers_count";
            readonly key: "answers_count";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "answers";
            readonly key: "answers";
            readonly type: "Array<ForumPollAnswer>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly ForumPollAnswer: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "answer";
            readonly key: "answer";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "votes";
            readonly key: "votes";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly KeyLogBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "log";
            readonly key: "log";
            readonly type: "Array<KeyLogEntry>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly KeyInfoBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "info";
            readonly key: "info";
            readonly type: "KeyInfo";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly KeyLogEntry: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "entry_type";
            readonly key: "type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "selections";
            readonly key: "selections";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<KeyLogTargetId>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "comment";
            readonly key: "comment";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "ip";
            readonly key: "ip";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly KeyLogTargetId: {
        readonly kind: "union";
        readonly variants: readonly ["uint64", "string"];
    };
    readonly KeyInfo: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "access";
            readonly key: "access";
            readonly type: "Nullable<KeyAccess>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "selections";
            readonly key: "selections";
            readonly type: "Nullable<KeySelections>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly KeyAccess: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "access_type";
            readonly key: "type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "level";
            readonly key: "level";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "company";
            readonly key: "company";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "faction";
            readonly key: "faction";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "log";
            readonly key: "log";
            readonly type: "Nullable<KeyLogAccess>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "custom_permissions";
            readonly key: "custom_permissions";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly KeyLogAccess: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "available";
            readonly key: "available";
            readonly type: "Array<KeyLogCategoryAccess>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly KeyLogCategoryAccess: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "category_id";
            readonly key: "category_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "log_ids";
            readonly key: "log_ids";
            readonly type: "Array<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly KeySelections: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "user";
            readonly key: "user";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "faction";
            readonly key: "faction";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "forum";
            readonly key: "forum";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "key";
            readonly key: "key";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "market";
            readonly key: "market";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "property";
            readonly key: "property";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "racing";
            readonly key: "racing";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "torn";
            readonly key: "torn";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "company";
            readonly key: "company";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly MarketLookupBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "selections";
            readonly key: "selections";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly MarketTimestampBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly MarketPointsMarketBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "pointsmarket";
            readonly key: "pointsmarket";
            readonly type: "Record<string, MarketPointsMarketListing>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly MarketPointsMarketListing: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "cost";
            readonly key: "cost";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "quantity";
            readonly key: "quantity";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "total_cost";
            readonly key: "total_cost";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly MarketBazaarBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "bazaar";
            readonly key: "bazaar";
            readonly type: "MarketBazaar";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly MarketItemMarketBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "itemmarket";
            readonly key: "itemmarket";
            readonly type: "MarketItemMarket";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<MarketMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly MarketPropertiesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "properties";
            readonly key: "properties";
            readonly type: "MarketPropertyCatalog";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "properties_timestamp";
            readonly key: "properties_timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "properties_delay";
            readonly key: "properties_delay";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<MarketMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly MarketRentalsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "rentals";
            readonly key: "rentals";
            readonly type: "MarketRentalCatalog";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rentals_timestamp";
            readonly key: "rentals_timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rentals_delay";
            readonly key: "rentals_delay";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<MarketMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly MarketAuctionHouseBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "auctionhouse";
            readonly key: "auctionhouse";
            readonly type: "Array<MarketAuctionHouseListing>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<MarketMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly MarketAuctionHouseListingBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "auctionhouselisting";
            readonly key: "auctionhouselisting";
            readonly type: "MarketAuctionHouseListing";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly MarketBazaar: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "advanced_item";
            readonly key: "advanced_item";
            readonly type: "Array<MarketBazaarSellerSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "bargain";
            readonly key: "bargain";
            readonly type: "Array<MarketBazaarSellerSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "bulk";
            readonly key: "bulk";
            readonly type: "Array<MarketBazaarSellerSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "busiest";
            readonly key: "busiest";
            readonly type: "Array<MarketBazaarSellerSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "dollar_sale";
            readonly key: "dollar_sale";
            readonly type: "Array<MarketBazaarSellerSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly MarketBazaarSellerSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_open";
            readonly key: "is_open";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "weekly_customers";
            readonly key: "weekly_customers";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "advanced_item_sales";
            readonly key: "advanced_item_sales";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "bargain_sales";
            readonly key: "bargain_sales";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "bulk_sales";
            readonly key: "bulk_sales";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "dollar_sales";
            readonly key: "dollar_sales";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly MarketItemMarket: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "cache_timestamp";
            readonly key: "cache_timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "cache_delay";
            readonly key: "cache_delay";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "total";
            readonly key: "total";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "item";
            readonly key: "item";
            readonly type: "Nullable<MarketItemSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "listings";
            readonly key: "listings";
            readonly type: "Array<MarketListingSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly MarketItemSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "item_type";
            readonly key: "type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "average_price";
            readonly key: "average_price";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly MarketListingSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "amount";
            readonly key: "amount";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "price";
            readonly key: "price";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "item_details";
            readonly key: "item_details";
            readonly type: "Nullable<MarketItemDetails>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly MarketItemDetails: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "uid";
            readonly key: "uid";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rarity";
            readonly key: "rarity";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "stats";
            readonly key: "stats";
            readonly type: "Nullable<MarketItemStats>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "bonuses";
            readonly key: "bonuses";
            readonly type: "Array<MarketItemBonus>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly MarketItemStats: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "damage";
            readonly key: "damage";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "accuracy";
            readonly key: "accuracy";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "armor";
            readonly key: "armor";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "quality";
            readonly key: "quality";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly MarketItemBonus: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "title";
            readonly key: "title";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "description";
            readonly key: "description";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "value";
            readonly key: "value";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly MarketPropertyCatalog: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "total";
            readonly key: "total";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "listings";
            readonly key: "listings";
            readonly type: "Array<MarketPropertyListing>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "property";
            readonly key: "property";
            readonly type: "Nullable<MarketPropertyTypeSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly MarketRentalCatalog: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "total";
            readonly key: "total";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "listings";
            readonly key: "listings";
            readonly type: "Array<MarketRentalListing>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "property";
            readonly key: "property";
            readonly type: "Nullable<MarketPropertyTypeSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly MarketPropertyListing: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "happy";
            readonly key: "happy";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "cost";
            readonly key: "cost";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "market_price";
            readonly key: "market_price";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "upkeep";
            readonly key: "upkeep";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "modifications";
            readonly key: "modifications";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly MarketRentalListing: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "happy";
            readonly key: "happy";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "cost";
            readonly key: "cost";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "cost_per_day";
            readonly key: "cost_per_day";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rental_period";
            readonly key: "rental_period";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "market_price";
            readonly key: "market_price";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "upkeep";
            readonly key: "upkeep";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "modifications";
            readonly key: "modifications";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly MarketPropertyTypeSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly MarketAuctionHouseListing: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "seller";
            readonly key: "seller";
            readonly type: "Nullable<MarketUserSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "buyer";
            readonly key: "buyer";
            readonly type: "Nullable<MarketUserSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "price";
            readonly key: "price";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "bids";
            readonly key: "bids";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "item";
            readonly key: "item";
            readonly type: "Nullable<MarketAuctionItem>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly MarketUserSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly MarketAuctionItem: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "uid";
            readonly key: "uid";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "item_type";
            readonly key: "type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "sub_type";
            readonly key: "sub_type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "stats";
            readonly key: "stats";
            readonly type: "Nullable<MarketItemStats>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "bonuses";
            readonly key: "bonuses";
            readonly type: "Array<MarketItemBonus>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rarity";
            readonly key: "rarity";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly MarketMetadata: {
        readonly kind: "alias";
        readonly type: "PaginatedMetadataWithTotal";
    };
    readonly MarketPaginationLinks: {
        readonly kind: "alias";
        readonly type: "PaginatedLinks";
    };
    readonly PropertyLookupBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "selections";
            readonly key: "selections";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly PropertyBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "property";
            readonly key: "property";
            readonly type: "PropertyDetails";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly PropertyTimestampBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly PropertyDetails: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "happy";
            readonly key: "happy";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "market_price";
            readonly key: "market_price";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "status";
            readonly key: "status";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "owner";
            readonly key: "owner";
            readonly type: "Nullable<PropertyActor>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rented_by";
            readonly key: "rented_by";
            readonly type: "Nullable<PropertyActor>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "used_by";
            readonly key: "used_by";
            readonly type: "Array<PropertyActor>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "staff";
            readonly key: "staff";
            readonly type: "Array<PropertyStaffSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "property";
            readonly key: "property";
            readonly type: "Nullable<PropertyTypeSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "upkeep";
            readonly key: "upkeep";
            readonly type: "Nullable<PropertyUpkeep>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "modifications";
            readonly key: "modifications";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly PropertyActor: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly PropertyStaffSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "staff_type";
            readonly key: "type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "amount";
            readonly key: "amount";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly PropertyTypeSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly PropertyUpkeep: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "property";
            readonly key: "property";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "staff";
            readonly key: "staff";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly RacingCarsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "cars";
            readonly key: "cars";
            readonly type: "Array<RacingCar>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly RacingCarUpgradesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "carupgrades";
            readonly key: "carupgrades";
            readonly type: "Array<RacingCarUpgrade>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly RacingLookupBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "selections";
            readonly key: "selections";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly RacingRaceBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "race";
            readonly key: "race";
            readonly type: "RacingRace";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly RacingRacesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "races";
            readonly key: "races";
            readonly type: "Array<RacingRace>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly RacingRecordsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "records";
            readonly key: "records";
            readonly type: "Array<RacingRecord>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly RacingTimestampBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly RacingTracksBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "tracks";
            readonly key: "tracks";
            readonly type: "Array<RacingTrack>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly RacingCar: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "car_item_id";
            readonly key: "car_item_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "car_item_name";
            readonly key: "car_item_name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "top_speed";
            readonly key: "top_speed";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "acceleration";
            readonly key: "acceleration";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "braking";
            readonly key: "braking";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "dirt";
            readonly key: "dirt";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "handling";
            readonly key: "handling";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "safety";
            readonly key: "safety";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "tarmac";
            readonly key: "tarmac";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "car_class";
            readonly key: "class";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly RacingCarUpgrade: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "class_required";
            readonly key: "class_required";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "description";
            readonly key: "description";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "category";
            readonly key: "category";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "subcategory";
            readonly key: "subcategory";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "effects";
            readonly key: "effects";
            readonly type: "Nullable<RacingCarUpgradeEffects>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "cost";
            readonly key: "cost";
            readonly type: "Nullable<RacingCarUpgradeCost>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly RacingCarUpgradeCost: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "points";
            readonly key: "points";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "cash";
            readonly key: "cash";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly RacingCarUpgradeEffects: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "top_speed";
            readonly key: "top_speed";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "acceleration";
            readonly key: "acceleration";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "braking";
            readonly key: "braking";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "handling";
            readonly key: "handling";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "safety";
            readonly key: "safety";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "dirt";
            readonly key: "dirt";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "tarmac";
            readonly key: "tarmac";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly RacingParticipants: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "minimum";
            readonly key: "minimum";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "maximum";
            readonly key: "maximum";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "current";
            readonly key: "current";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly RacingRace: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "title";
            readonly key: "title";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "track_id";
            readonly key: "track_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "creator_id";
            readonly key: "creator_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "status";
            readonly key: "status";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_official";
            readonly key: "is_official";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "laps";
            readonly key: "laps";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "participants";
            readonly key: "participants";
            readonly type: "Nullable<RacingParticipants>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "requirements";
            readonly key: "requirements";
            readonly type: "Nullable<RacingRequirements>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "schedule";
            readonly key: "schedule";
            readonly type: "Nullable<RacingSchedule>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "results";
            readonly key: "results";
            readonly type: "Array<RacingResult>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly RacingRecord: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "driver_id";
            readonly key: "driver_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "driver_name";
            readonly key: "driver_name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "car_item_id";
            readonly key: "car_item_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "lap_time";
            readonly key: "lap_time";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "car_item_name";
            readonly key: "car_item_name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly RacingRequirements: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "car_class";
            readonly key: "car_class";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "car_item_id";
            readonly key: "car_item_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "driver_class";
            readonly key: "driver_class";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "join_fee";
            readonly key: "join_fee";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "requires_password";
            readonly key: "requires_password";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "requires_stock_car";
            readonly key: "requires_stock_car";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly RacingResult: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "position";
            readonly key: "position";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "driver_id";
            readonly key: "driver_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "car_id";
            readonly key: "car_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "car_item_id";
            readonly key: "car_item_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "car_item_name";
            readonly key: "car_item_name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "car_class";
            readonly key: "car_class";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "race_time";
            readonly key: "race_time";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "best_lap_time";
            readonly key: "best_lap_time";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "has_crashed";
            readonly key: "has_crashed";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "time_ended";
            readonly key: "time_ended";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly RacingSchedule: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "join_from";
            readonly key: "join_from";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "join_until";
            readonly key: "join_until";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "start";
            readonly key: "start";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "end";
            readonly key: "end";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly RacingTrack: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "title";
            readonly key: "title";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "description";
            readonly key: "description";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornCalendarBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "calendar";
            readonly key: "calendar";
            readonly type: "TornCalendar";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornItemsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "items";
            readonly key: "items";
            readonly type: "Array<TornItemSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornHonorsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "honors";
            readonly key: "honors";
            readonly type: "Array<TornHonorSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornMedalsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "medals";
            readonly key: "medals";
            readonly type: "Array<TornMedalSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornLogCategoriesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "logcategories";
            readonly key: "logcategories";
            readonly type: "Array<TornLogCategory>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornLogTypesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "logtypes";
            readonly key: "logtypes";
            readonly type: "Array<TornLogType>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornMeritsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "merits";
            readonly key: "merits";
            readonly type: "Array<TornMerit>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornItemAmmoBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "itemammo";
            readonly key: "itemammo";
            readonly type: "Array<TornAmmoItem>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornItemModsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "itemmods";
            readonly key: "itemmods";
            readonly type: "Array<TornItemMod>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornPropertiesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "properties";
            readonly key: "properties";
            readonly type: "Array<TornPropertyCatalogEntry>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornStocksBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "stocks";
            readonly key: "stocks";
            readonly type: "Array<TornStockSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornStockBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "stock";
            readonly key: "stocks";
            readonly type: "TornStockDetailed";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornBountiesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "bounties";
            readonly key: "bounties";
            readonly type: "Array<TornBounty>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "bounties_timestamp";
            readonly key: "bounties_timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "bounties_delay";
            readonly key: "bounties_delay";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadataWithTotal>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornAttackLogBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "attacklog";
            readonly key: "attacklog";
            readonly type: "TornAttackLog";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornBankBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "bank";
            readonly key: "bank";
            readonly type: "TornBankRates";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornCardsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "cards";
            readonly key: "cards";
            readonly type: "Record<string, TornCard>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornCityShopsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "cityshops";
            readonly key: "cityshops";
            readonly type: "Record<string, TornCityShop>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornCompaniesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "companies";
            readonly key: "companies";
            readonly type: "Record<string, TornCompany>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornGymsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "gyms";
            readonly key: "gyms";
            readonly type: "Record<string, TornGym>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornPawnshopBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "pawnshop";
            readonly key: "pawnshop";
            readonly type: "TornPawnshop";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornPokerTablesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "pokertables";
            readonly key: "pokertables";
            readonly type: "Record<string, TornPokerTable>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornLookupBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "selections";
            readonly key: "selections";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornTimestampBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornCompetitionBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "competition";
            readonly key: "competition";
            readonly type: "Array<TornCompetitionEntry>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornCrimesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "crimes";
            readonly key: "crimes";
            readonly type: "Array<TornCrime>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornEducationBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "education";
            readonly key: "education";
            readonly type: "Array<TornEducationCourse>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornEliminationBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "elimination";
            readonly key: "elimination";
            readonly type: "Nullable<TornDynamicObject>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornEliminationTeamBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "eliminationteam";
            readonly key: "eliminationteam";
            readonly type: "Array<TornEliminationTeamEntry>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornFactionHofBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "factionhof";
            readonly key: "factionhof";
            readonly type: "Nullable<TornDynamicObject>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornFactionTreeBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "factiontree";
            readonly key: "factiontree";
            readonly type: "Nullable<TornDynamicObject>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornHofBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "hof";
            readonly key: "hof";
            readonly type: "Nullable<TornDynamicObject>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornOrganisedCrimesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "organisedcrimes";
            readonly key: "organisedcrimes";
            readonly type: "Record<string, TornOrganisedCrime>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornOrganizedCrimesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "organizedcrimes";
            readonly key: "organizedcrimes";
            readonly type: "Array<TornOrganizedCrime>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornRockPaperScissorsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "rockpaperscissors";
            readonly key: "rockpaperscissors";
            readonly type: "Array<TornCountEntry>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornSearchForCashBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "searchforcash";
            readonly key: "searchforcash";
            readonly type: "Record<string, TornPercentageEntry>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornShopliftingBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "shoplifting";
            readonly key: "shoplifting";
            readonly type: "Record<string, Array<TornShopliftingEntry>>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornStatsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "stats";
            readonly key: "stats";
            readonly type: "Record<string, DynamicValue>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornSubcrimesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "subcrimes";
            readonly key: "subcrimes";
            readonly type: "Nullable<TornDynamicObject>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornTerritoryBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "territory";
            readonly key: "territory";
            readonly type: "Nullable<TornDynamicObject>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornItemDetailsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "itemdetails";
            readonly key: "itemdetails";
            readonly type: "Nullable<TornItemDetailsSelection>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornItemStatsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "itemstats";
            readonly key: "itemstats";
            readonly type: "TornItemStats";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornEliminationTeamEntry: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rank";
            readonly key: "rank";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "score";
            readonly key: "score";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornCompetitionEntry: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "competition_type";
            readonly key: "type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "title";
            readonly key: "title";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "status";
            readonly key: "status";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "start";
            readonly key: "start";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "end";
            readonly key: "end";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornCrime: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "category";
            readonly key: "category";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "nerve";
            readonly key: "nerve";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "notes";
            readonly key: "notes";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornEducationCourse: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "description";
            readonly key: "description";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "money_cost";
            readonly key: "money_cost";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "tier";
            readonly key: "tier";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "duration";
            readonly key: "duration";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "results";
            readonly key: "results";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "prerequisites";
            readonly key: "prerequisites";
            readonly type: "Array<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornOrganisedCrime: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "members";
            readonly key: "members";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "time";
            readonly key: "time";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "cost";
            readonly key: "cost";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "success_chance";
            readonly key: "success_chance";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornOrganizedCrime: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "difficulty";
            readonly key: "difficulty";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "scope";
            readonly key: "scope";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "slots";
            readonly key: "slots";
            readonly type: "Array<TornOrganizedCrimeSlot>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornOrganizedCrimeSlot: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "position_info";
            readonly key: "position_info";
            readonly type: "Nullable<TornOrganizedCrimePositionInfo>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "position";
            readonly key: "position";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "item_requirement";
            readonly key: "item_requirement";
            readonly type: "Nullable<DynamicValue>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornOrganizedCrimePositionInfo: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "label";
            readonly key: "label";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "number";
            readonly key: "number";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornItemDetailsSelection: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "item_type";
            readonly key: "type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "details";
            readonly key: "details";
            readonly type: "Nullable<DynamicValue>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "items";
            readonly key: "items";
            readonly type: "Array<TornItemSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornCalendar: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "competitions";
            readonly key: "competitions";
            readonly type: "Array<TornCalendarEntry>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "events";
            readonly key: "events";
            readonly type: "Array<TornCalendarEntry>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornCalendarEntry: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "title";
            readonly key: "title";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "description";
            readonly key: "description";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "start";
            readonly key: "start";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "end";
            readonly key: "end";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "fixed_start_time";
            readonly key: "fixed_start_time";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornItemSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "item_type";
            readonly key: "type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "circulation";
            readonly key: "circulation";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_tradable";
            readonly key: "is_tradable";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_found_in_city";
            readonly key: "is_found_in_city";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "description";
            readonly key: "description";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "details";
            readonly key: "details";
            readonly type: "Nullable<TornItemDetails>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornItemDetails: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "category";
            readonly key: "category";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "base_stats";
            readonly key: "base_stats";
            readonly type: "Nullable<TornItemBaseStats>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornItemBaseStats: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "damage";
            readonly key: "damage";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "accuracy";
            readonly key: "accuracy";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "armor";
            readonly key: "armor";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornHonorSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "description";
            readonly key: "description";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rarity";
            readonly key: "rarity";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "circulation";
            readonly key: "circulation";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "equipped";
            readonly key: "equipped";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "honor_type";
            readonly key: "type";
            readonly type: "Nullable<TornAwardType>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornMedalSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "description";
            readonly key: "description";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rarity";
            readonly key: "rarity";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "circulation";
            readonly key: "circulation";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "medal_type";
            readonly key: "type";
            readonly type: "Nullable<TornAwardType>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornAwardType: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "title";
            readonly key: "title";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornLogCategory: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "title";
            readonly key: "title";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornLogType: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "title";
            readonly key: "title";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornMerit: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "description";
            readonly key: "description";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornAmmoItem: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "price";
            readonly key: "price";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "types";
            readonly key: "types";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornItemMod: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "image";
            readonly key: "image";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "description";
            readonly key: "description";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "dual_fit";
            readonly key: "dual_fit";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "weapons";
            readonly key: "weapons";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornPropertyCatalogEntry: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "cost";
            readonly key: "cost";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "happy";
            readonly key: "happy";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "upkeep";
            readonly key: "upkeep";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "modifications";
            readonly key: "modifications";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly ["upgrades_available"];
            readonly custom: null;
        }, {
            readonly name: "staff";
            readonly key: "staff";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly ["staff_available"];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornStockSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "acronym";
            readonly key: "acronym";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "images";
            readonly key: "images";
            readonly type: "Nullable<TornStockImages>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "market";
            readonly key: "market";
            readonly type: "Nullable<TornStockMarket>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "bonus";
            readonly key: "bonus";
            readonly type: "Nullable<TornStockBonus>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornStockDetailed: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "acronym";
            readonly key: "acronym";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "images";
            readonly key: "images";
            readonly type: "Nullable<TornStockImages>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "market";
            readonly key: "market";
            readonly type: "Nullable<TornStockMarket>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "bonus";
            readonly key: "bonus";
            readonly type: "Nullable<TornStockBonus>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "chart";
            readonly key: "chart";
            readonly type: "Nullable<TornStockChart>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornStockImages: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "logo";
            readonly key: "logo";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "full";
            readonly key: "full";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornStockMarket: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "price";
            readonly key: "price";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "cap";
            readonly key: "cap";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "shares";
            readonly key: "shares";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "investors";
            readonly key: "investors";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornStockBonus: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "passive";
            readonly key: "passive";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "frequency";
            readonly key: "frequency";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "requirement";
            readonly key: "requirement";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "description";
            readonly key: "description";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornStockChart: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "performance";
            readonly key: "performance";
            readonly type: "Nullable<TornStockPerformance>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "history";
            readonly key: "history";
            readonly type: "Array<TornStockHistoryEntry>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornStockPerformance: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "last_hour";
            readonly key: "last_hour";
            readonly type: "Nullable<TornStockPerformanceWindow>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "last_day";
            readonly key: "last_day";
            readonly type: "Nullable<TornStockPerformanceWindow>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "last_week";
            readonly key: "last_week";
            readonly type: "Nullable<TornStockPerformanceWindow>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "last_month";
            readonly key: "last_month";
            readonly type: "Nullable<TornStockPerformanceWindow>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "last_year";
            readonly key: "last_year";
            readonly type: "Nullable<TornStockPerformanceWindow>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "all_time";
            readonly key: "all_time";
            readonly type: "Nullable<TornStockPerformanceWindow>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornStockPerformanceWindow: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "change";
            readonly key: "change";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "change_percentage";
            readonly key: "change_percentage";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "start";
            readonly key: "start";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "end";
            readonly key: "end";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "high";
            readonly key: "high";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "low";
            readonly key: "low";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornStockHistoryEntry: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "price";
            readonly key: "price";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "change";
            readonly key: "change";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornBounty: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "target_id";
            readonly key: "target_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "target_name";
            readonly key: "target_name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "target_level";
            readonly key: "target_level";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "lister_id";
            readonly key: "lister_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "lister_name";
            readonly key: "lister_name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "reward";
            readonly key: "reward";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "reason";
            readonly key: "reason";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "quantity";
            readonly key: "quantity";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_anonymous";
            readonly key: "is_anonymous";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "valid_until";
            readonly key: "valid_until";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornAttackLog: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "log";
            readonly key: "log";
            readonly type: "Array<TornAttackLogEntry>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "summary";
            readonly key: "summary";
            readonly type: "Array<TornAttackLogSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornAttackLogSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "hits";
            readonly key: "hits";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "misses";
            readonly key: "misses";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "damage";
            readonly key: "damage";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornAttackLogEntry: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "text";
            readonly key: "text";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "action";
            readonly key: "action";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "icon";
            readonly key: "icon";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "attacker";
            readonly key: "attacker";
            readonly type: "Nullable<TornAttackParticipant>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "defender";
            readonly key: "defender";
            readonly type: "Nullable<TornAttackParticipant>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "attacker_item";
            readonly key: "attacker_item";
            readonly type: "Nullable<TornAttackItem>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornAttackParticipant: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "item";
            readonly key: "item";
            readonly type: "Nullable<TornAttackItem>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornAttackItem: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornBankRates: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "one_week";
            readonly key: "1w";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "two_weeks";
            readonly key: "2w";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "one_month";
            readonly key: "1m";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "two_months";
            readonly key: "2m";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "three_months";
            readonly key: "3m";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornCard: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "short";
            readonly key: "short";
            readonly type: "Nullable<TornCardShort>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rank";
            readonly key: "rank";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "css_class";
            readonly key: "class";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornCardShort: {
        readonly kind: "union";
        readonly variants: readonly ["uint64", "string"];
    };
    readonly TornCityShop: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "inventory";
            readonly key: "inventory";
            readonly type: "Record<string, TornCityShopItem>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornCityShopItem: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "item_type";
            readonly key: "type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "price";
            readonly key: "price";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "in_stock";
            readonly key: "in_stock";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornCompany: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "cost";
            readonly key: "cost";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "default_employees";
            readonly key: "default_employees";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "positions";
            readonly key: "positions";
            readonly type: "Record<string, TornCompanyPosition>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornCompanyPosition: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "man_required";
            readonly key: "man_required";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "int_required";
            readonly key: "int_required";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "end_required";
            readonly key: "end_required";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "man_gain";
            readonly key: "man_gain";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "int_gain";
            readonly key: "int_gain";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "end_gain";
            readonly key: "end_gain";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "special_ability";
            readonly key: "special_ability";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "description";
            readonly key: "description";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornGym: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "stage";
            readonly key: "stage";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "cost";
            readonly key: "cost";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "energy";
            readonly key: "energy";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "strength";
            readonly key: "strength";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "speed";
            readonly key: "speed";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "defense";
            readonly key: "defense";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "dexterity";
            readonly key: "dexterity";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "note";
            readonly key: "note";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornPawnshop: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "points_value";
            readonly key: "points_value";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "donatorpack_value";
            readonly key: "donatorpack_value";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornPokerTable: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "big_blind";
            readonly key: "big_blind";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "small_blind";
            readonly key: "small_blind";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "speed";
            readonly key: "speed";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "current_players";
            readonly key: "current_players";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "maximum_players";
            readonly key: "maximum_players";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornItemStats: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "armory_id";
            readonly key: "armoryID";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly ["armory_id"];
            readonly custom: null;
        }, {
            readonly name: "id";
            readonly key: "ID";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly ["id"];
            readonly custom: null;
        }, {
            readonly name: "sell";
            readonly key: "sell";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "qty";
            readonly key: "Qty";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly ["qty"];
            readonly custom: null;
        }, {
            readonly name: "sell_total";
            readonly key: "SellTotal";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly ["sell_total"];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "type2";
            readonly key: "type2";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly ["sub_type"];
            readonly custom: null;
        }, {
            readonly name: "dmg";
            readonly key: "dmg";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "damage";
            readonly key: "damage";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "accuracy";
            readonly key: "accuracy";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "acc";
            readonly key: "acc";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "arm";
            readonly key: "arm";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "weptype";
            readonly key: "weptype";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly ["weapon_type"];
            readonly custom: null;
        }, {
            readonly name: "uid";
            readonly key: "UID";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly ["uid"];
            readonly custom: null;
        }, {
            readonly name: "item_type";
            readonly key: "type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "original_type";
            readonly key: "originalType";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly ["original_type"];
            readonly custom: null;
        }, {
            readonly name: "market_price";
            readonly key: "market_price";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "stats";
            readonly key: "stats";
            readonly type: "Array<DynamicValue>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornCountEntry: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "entry_type";
            readonly key: "type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "count";
            readonly key: "count";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornPercentageEntry: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "title";
            readonly key: "title";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "percentage";
            readonly key: "percentage";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornShopliftingEntry: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "title";
            readonly key: "title";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "disabled";
            readonly key: "disabled";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TornDynamicObject: {
        readonly kind: "alias";
        readonly type: "Record<string, DynamicValue>";
    };
    readonly UserProfileBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "profile";
            readonly key: "profile";
            readonly type: "UserProfile";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserBasicBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "profile";
            readonly key: "profile";
            readonly type: "UserBasicProfile";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserDiscordBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "discord";
            readonly key: "discord";
            readonly type: "UserDiscord";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserCasinoBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "casino";
            readonly key: "casino";
            readonly type: "UserCasino";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserFactionBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "faction";
            readonly key: "faction";
            readonly type: "UserFaction";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserMoneyBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "money";
            readonly key: "money";
            readonly type: "UserMoney";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserBarsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "bars";
            readonly key: "bars";
            readonly type: "UserBars";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserCooldownsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "cooldowns";
            readonly key: "cooldowns";
            readonly type: "UserCooldowns";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserAmmoBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "ammo";
            readonly key: "ammo";
            readonly type: "Array<UserAmmoItem>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserBattleStatsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "battlestats";
            readonly key: "battlestats";
            readonly type: "UserBattleStats";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserEquipmentBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "equipment";
            readonly key: "equipment";
            readonly type: "Array<UserEquipmentItem>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "clothing";
            readonly key: "clothing";
            readonly type: "Array<UserClothingItem>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserItemModsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "itemmods";
            readonly key: "itemmods";
            readonly type: "Array<TornItemMod>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserMissionsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "missions";
            readonly key: "missions";
            readonly type: "UserMissions";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserTimestampBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserNotificationsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "notifications";
            readonly key: "notifications";
            readonly type: "UserNotifications";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserIconsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "icons";
            readonly key: "icons";
            readonly type: "Array<UserIcon>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserEnlistedCarsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "enlistedcars";
            readonly key: "enlistedcars";
            readonly type: "Array<UserEnlistedCar>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserJobBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "job";
            readonly key: "job";
            readonly type: "Nullable<UserEmployment>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserJobPointsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "jobpoints";
            readonly key: "jobpoints";
            readonly type: "UserJobPoints";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserJobRanksBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "jobranks";
            readonly key: "jobranks";
            readonly type: "UserJobRanks";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserRefillsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "refills";
            readonly key: "refills";
            readonly type: "UserRefills";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserSkillsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "skills";
            readonly key: "skills";
            readonly type: "Array<UserSkill>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserStocksBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "stocks";
            readonly key: "stocks";
            readonly type: "Array<UserStockHolding>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserCalendarBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "calendar";
            readonly key: "calendar";
            readonly type: "UserCalendar";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserLookupBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "selections";
            readonly key: "selections";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserEducationBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "education";
            readonly key: "education";
            readonly type: "UserEducation";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserCompetitionBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "competition";
            readonly key: "competition";
            readonly type: "Nullable<UserCompetition>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserWeaponExpBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "weaponexp";
            readonly key: "weaponexp";
            readonly type: "Array<UserWeaponExpEntry>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserRacingRecordsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "racingrecords";
            readonly key: "racingrecords";
            readonly type: "Array<UserRacingRecordSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserHonorsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "honors";
            readonly key: "honors";
            readonly type: "Array<UserAwardUnlock>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserMedalsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "medals";
            readonly key: "medals";
            readonly type: "Array<UserAwardUnlock>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserInventoryBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "inventory";
            readonly key: "inventory";
            readonly type: "UserInventory";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadataWithTotal>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserTradesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "trades";
            readonly key: "trades";
            readonly type: "Array<UserTrade>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserTradeBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "trade";
            readonly key: "trade";
            readonly type: "UserTradeDetailed";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserTravelBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "travel";
            readonly key: "travel";
            readonly type: "UserTravel";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserDisplayBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "display";
            readonly key: "display";
            readonly type: "Array<UserLegacyItemSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserGymBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "active_gym";
            readonly key: "active_gym";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserPerksBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "faction_perks";
            readonly key: "faction_perks";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "job_perks";
            readonly key: "job_perks";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "property_perks";
            readonly key: "property_perks";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "education_perks";
            readonly key: "education_perks";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "enhancer_perks";
            readonly key: "enhancer_perks";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "book_perks";
            readonly key: "book_perks";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "stock_perks";
            readonly key: "stock_perks";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "merit_perks";
            readonly key: "merit_perks";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserCriminalRecordBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "criminalrecord";
            readonly key: "criminalrecord";
            readonly type: "UserCriminalRecord";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserBazaarBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "bazaar_is_open";
            readonly key: "bazaar_is_open";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "bazaar";
            readonly key: "bazaar";
            readonly type: "Array<UserLegacyItemSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserReportsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "reports";
            readonly key: "reports";
            readonly type: "Array<UserReportSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserCrimesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "crimes";
            readonly key: "crimes";
            readonly type: "UserCrimeSummary";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserListBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "list";
            readonly key: "list";
            readonly type: "Array<UserListEntry>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadataWithTotal>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserLogBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "log";
            readonly key: "log";
            readonly type: "Array<UserLogEntry>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserNetworthBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "networth";
            readonly key: "networth";
            readonly type: "UserNetworth";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserPersonalStatsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "personalstats";
            readonly key: "personalstats";
            readonly type: "Nullable<UserPersonalStatsSelection>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserEventsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "events";
            readonly key: "events";
            readonly type: "Array<UserEvent>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserNewEventsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "events";
            readonly key: "events";
            readonly type: "Array<UserEvent>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserMessagesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "messages";
            readonly key: "messages";
            readonly type: "Array<UserMessage>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserNewMessagesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "messages";
            readonly key: "messages";
            readonly type: "Array<UserMessage>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserRacesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "races";
            readonly key: "races";
            readonly type: "Array<UserRace>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserAttacksBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "attacks";
            readonly key: "attacks";
            readonly type: "Array<UserAttack>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserAttacksFullBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "attacks";
            readonly key: "attacks";
            readonly type: "Array<UserAttackFull>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserRevivesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "revives";
            readonly key: "revives";
            readonly type: "Array<UserRevive>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserRevivesFullBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "revives";
            readonly key: "revives";
            readonly type: "Array<UserReviveFull>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserHofBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "hof";
            readonly key: "hof";
            readonly type: "UserHofStats";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserBountiesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "bounties";
            readonly key: "bounties";
            readonly type: "Array<UserBounty>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "bounties_timestamp";
            readonly key: "bounties_timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "bounties_delay";
            readonly key: "bounties_delay";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserPropertiesBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "properties";
            readonly key: "properties";
            readonly type: "Array<UserPropertySummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserPropertyBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "property";
            readonly key: "property";
            readonly type: "UserPropertySummary";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserForumThreadsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "forum_threads";
            readonly key: "forumThreads";
            readonly type: "Array<ForumThread>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserForumPostsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "forum_posts";
            readonly key: "forumPosts";
            readonly type: "Array<ForumPost>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserForumSubscribedThreadsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "forum_subscribed_threads";
            readonly key: "forumSubscribedThreads";
            readonly type: "Array<UserForumSubscribedThread>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserForumFeedBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "forum_feed";
            readonly key: "forumFeed";
            readonly type: "Array<UserForumFeedEntry>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserForumFriendsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "forum_friends";
            readonly key: "forumFriends";
            readonly type: "Array<UserForumFeedEntry>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserWorkStatsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "workstats";
            readonly key: "workstats";
            readonly type: "UserWorkStats";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserMeritsBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "merits";
            readonly key: "merits";
            readonly type: "UserMerits";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserItemMarketBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "itemmarket";
            readonly key: "itemmarket";
            readonly type: "Array<UserItemMarketListing>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "_metadata";
            readonly key: "_metadata";
            readonly type: "Nullable<PaginatedMetadata>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserOrganizedCrimeBundle: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "organized_crime";
            readonly key: "organizedCrime";
            readonly type: "Nullable<UserOrganizedCrimeSelection>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserLegacyItemSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "ID";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly ["id"];
            readonly custom: null;
        }, {
            readonly name: "uid";
            readonly key: "UID";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly ["uid"];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "item_type";
            readonly key: "type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "quantity";
            readonly key: "quantity";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "circulation";
            readonly key: "circulation";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "market_price";
            readonly key: "market_price";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "cost";
            readonly key: "cost";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserCriminalRecord: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "vandalism";
            readonly key: "vandalism";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "theft";
            readonly key: "theft";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "counterfeiting";
            readonly key: "counterfeiting";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "fraud";
            readonly key: "fraud";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "illicitservices";
            readonly key: "illicitservices";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "cybercrime";
            readonly key: "cybercrime";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extortion";
            readonly key: "extortion";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "illegalproduction";
            readonly key: "illegalproduction";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "total";
            readonly key: "total";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserReportSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "report_type";
            readonly key: "type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "target_id";
            readonly key: "target_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "reporter_id";
            readonly key: "reporter_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "faction_id";
            readonly key: "faction_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "report";
            readonly key: "report";
            readonly type: "UserReportDetails";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserCrimeSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "nerve_spent";
            readonly key: "nerve_spent";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "skill";
            readonly key: "skill";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "progression_bonus";
            readonly key: "progression_bonus";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rewards";
            readonly key: "rewards";
            readonly type: "Nullable<UserCrimeRewards>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "attempts";
            readonly key: "attempts";
            readonly type: "Nullable<UserCrimeAttempts>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "uniques";
            readonly key: "uniques";
            readonly type: "Array<UserCrimeUnique>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "miscellaneous";
            readonly key: "miscellaneous";
            readonly type: "Nullable<UserCrimeMiscellaneous>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserCrimeRewards: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "money";
            readonly key: "money";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "ammo";
            readonly key: "ammo";
            readonly type: "Nullable<UserCrimeRewardAmmo>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "items";
            readonly key: "items";
            readonly type: "Array<UserCrimeRewardItem>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserCrimeRewardAmmo: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "standard";
            readonly key: "standard";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "special";
            readonly key: "special";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserCrimeRewardItem: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "amount";
            readonly key: "amount";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly ["amount", "quantity"];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserCrimeAttempts: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "total";
            readonly key: "total";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "success";
            readonly key: "success";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "fail";
            readonly key: "fail";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "critical_fail";
            readonly key: "critical_fail";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "subcrimes";
            readonly key: "subcrimes";
            readonly type: "Array<UserCrimeAttemptSubcrime>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserCrimeAttemptSubcrime: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "total";
            readonly key: "total";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "success";
            readonly key: "success";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "fail";
            readonly key: "fail";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserCrimeUnique: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rewards";
            readonly key: "rewards";
            readonly type: "Nullable<UserCrimeUniqueRewards>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserCrimeUniqueRewards: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "money";
            readonly key: "money";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "ammo";
            readonly key: "ammo";
            readonly type: "Nullable<UserCrimeRewardAmmo>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "items";
            readonly key: "items";
            readonly type: "Array<UserCrimeRewardItem>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserListEntry: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "level";
            readonly key: "level";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "faction_id";
            readonly key: "faction_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "status";
            readonly key: "status";
            readonly type: "Nullable<UserStatus>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "last_action";
            readonly key: "last_action";
            readonly type: "Nullable<UserLastAction>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserLogEntry: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "details";
            readonly key: "details";
            readonly type: "Nullable<UserLogDetails>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "data";
            readonly key: "data";
            readonly type: "DynamicValue";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "params";
            readonly key: "params";
            readonly type: "DynamicValue";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserLogDetails: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "title";
            readonly key: "title";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "category";
            readonly key: "category";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserReportDetails: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "fields";
            readonly key: "fields";
            readonly type: "Record<string, DynamicValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserCrimeMiscellaneous: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "fields";
            readonly key: "fields";
            readonly type: "Record<string, DynamicValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserNetworth: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "pending";
            readonly key: "pending";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "wallet";
            readonly key: "wallet";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "bank";
            readonly key: "bank";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "points";
            readonly key: "points";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "cayman";
            readonly key: "cayman";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "vault";
            readonly key: "vault";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "piggybank";
            readonly key: "piggybank";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "items";
            readonly key: "items";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "displaycase";
            readonly key: "displaycase";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "bazaar";
            readonly key: "bazaar";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "trade";
            readonly key: "trade";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "itemmarket";
            readonly key: "itemmarket";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "properties";
            readonly key: "properties";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "stockmarket";
            readonly key: "stockmarket";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "auctionhouse";
            readonly key: "auctionhouse";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "company";
            readonly key: "company";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "bookie";
            readonly key: "bookie";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "enlistedcars";
            readonly key: "enlistedcars";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "loan";
            readonly key: "loan";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "unpaidfees";
            readonly key: "unpaidfees";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "total";
            readonly key: "total";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "parsetime";
            readonly key: "parsetime";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserPersonalStatsSelection: {
        readonly kind: "union";
        readonly variants: readonly ["UserPersonalStatsCategory", "Array<UserPersonalStatPoint>", "JsonValue"];
    };
    readonly UserPersonalStatsCategory: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "attacking";
            readonly key: "attacking";
            readonly type: "Nullable<UserPersonalStatsBucket>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "jobs";
            readonly key: "jobs";
            readonly type: "Nullable<UserPersonalStatsBucket>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "hospital";
            readonly key: "hospital";
            readonly type: "Nullable<UserPersonalStatsBucket>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "crimes";
            readonly key: "crimes";
            readonly type: "Nullable<UserPersonalStatsBucket>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "items";
            readonly key: "items";
            readonly type: "Nullable<UserPersonalStatsBucket>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "travel";
            readonly key: "travel";
            readonly type: "Nullable<UserPersonalStatsBucket>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "drugs";
            readonly key: "drugs";
            readonly type: "Nullable<UserPersonalStatsBucket>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "networth";
            readonly key: "networth";
            readonly type: "Nullable<UserPersonalStatsBucket>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "other";
            readonly key: "other";
            readonly type: "Nullable<UserPersonalStatsBucket>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserPersonalStatsBucket: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "stats";
            readonly key: "stats";
            readonly type: "Record<string, DynamicValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserPersonalStatPoint: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "value";
            readonly key: "value";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserProfile: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "donator_status";
            readonly key: "donator_status";
            readonly type: "Nullable<Generated.UserDonatorStatusEnum>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "revive_setting";
            readonly key: "revive_setting";
            readonly type: "Nullable<Generated.ReviveSetting>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "level";
            readonly key: "level";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rank";
            readonly key: "rank";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "faction_id";
            readonly key: "faction_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "age";
            readonly key: "age";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "karma";
            readonly key: "karma";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "revivable";
            readonly key: "revivable";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "life";
            readonly key: "life";
            readonly type: "Nullable<UserLifeBar>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "last_action";
            readonly key: "last_action";
            readonly type: "Nullable<UserLastAction>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserBasicProfile: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "level";
            readonly key: "level";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "gender";
            readonly key: "gender";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "status";
            readonly key: "status";
            readonly type: "Nullable<UserStatus>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserStatus: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "state";
            readonly key: "state";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "color";
            readonly key: "color";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "description";
            readonly key: "description";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "details";
            readonly key: "details";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "plane_image_type";
            readonly key: "plane_image_type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "until";
            readonly key: "until";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserDiscord: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "discord_id";
            readonly key: "discord_id";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly ["discordID"];
            readonly custom: null;
        }, {
            readonly name: "user_id";
            readonly key: "user_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserCasino: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "tokens";
            readonly key: "tokens";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "streak";
            readonly key: "streak";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserFaction: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "position";
            readonly key: "position";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "tag";
            readonly key: "tag";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "tag_image";
            readonly key: "tag_image";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "days_in_faction";
            readonly key: "days_in_faction";
            readonly type: "Nullable<uint32>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserMoney: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "wallet";
            readonly key: "wallet";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "vault";
            readonly key: "vault";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "company";
            readonly key: "company";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "points";
            readonly key: "points";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "cayman_bank";
            readonly key: "cayman_bank";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "daily_networth";
            readonly key: "daily_networth";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "city_bank";
            readonly key: "city_bank";
            readonly type: "Nullable<UserCityBank>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "faction";
            readonly key: "faction";
            readonly type: "Nullable<UserFactionMoney>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserCityBank: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "amount";
            readonly key: "amount";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "duration";
            readonly key: "duration";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "interest_rate";
            readonly key: "interest_rate";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "invested_at";
            readonly key: "invested_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "profit";
            readonly key: "profit";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "until";
            readonly key: "until";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserFactionMoney: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "money";
            readonly key: "money";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "points";
            readonly key: "points";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserEquipmentItem: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "uid";
            readonly key: "uid";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "item_type";
            readonly key: "type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "sub_type";
            readonly key: "sub_type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "stats";
            readonly key: "stats";
            readonly type: "Nullable<UserItemMarketItemStats>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "bonuses";
            readonly key: "bonuses";
            readonly type: "Array<UserItemMarketItemBonus>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rarity";
            readonly key: "rarity";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "slot";
            readonly key: "slot";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "ammo";
            readonly key: "ammo";
            readonly type: "Nullable<UserEquipmentAmmo>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly ["current_ammo"];
            readonly custom: null;
        }, {
            readonly name: "mods";
            readonly key: "mods";
            readonly type: "Array<UserEquipmentMod>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly ["equipped_mods"];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserEquipmentAmmo: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "ammo_type";
            readonly key: "type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "quantity";
            readonly key: "quantity";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserEquipmentMod: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "image";
            readonly key: "image";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "description";
            readonly key: "description";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "dual_fit";
            readonly key: "dual_fit";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "weapons";
            readonly key: "weapons";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserClothingItem: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "uid";
            readonly key: "uid";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "item_type";
            readonly key: "type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "sub_type";
            readonly key: "sub_type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "slot";
            readonly key: "slot";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserBars: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "energy";
            readonly key: "energy";
            readonly type: "Nullable<UserResourceBar>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "happy";
            readonly key: "happy";
            readonly type: "Nullable<UserResourceBar>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "life";
            readonly key: "life";
            readonly type: "Nullable<UserLifeBar>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "nerve";
            readonly key: "nerve";
            readonly type: "Nullable<UserResourceBar>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "chain";
            readonly key: "chain";
            readonly type: "Nullable<UserChainBar>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserResourceBar: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "increment";
            readonly key: "increment";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "interval";
            readonly key: "interval";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "tick_time";
            readonly key: "tick_time";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "full_time";
            readonly key: "full_time";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "current";
            readonly key: "current";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "maximum";
            readonly key: "maximum";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserLifeBar: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "increment";
            readonly key: "increment";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "interval";
            readonly key: "interval";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "tick_time";
            readonly key: "tick_time";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "full_time";
            readonly key: "full_time";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "current";
            readonly key: "current";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "maximum";
            readonly key: "maximum";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserChainBar: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "current";
            readonly key: "current";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "max";
            readonly key: "max";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "modifier";
            readonly key: "modifier";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "cooldown";
            readonly key: "cooldown";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "start";
            readonly key: "start";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "end";
            readonly key: "end";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "timeout";
            readonly key: "timeout";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserCooldowns: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "booster";
            readonly key: "booster";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "drug";
            readonly key: "drug";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "medical";
            readonly key: "medical";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserAmmoItem: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "types";
            readonly key: "types";
            readonly type: "Array<UserAmmoVariant>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserAmmoVariant: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "quantity";
            readonly key: "quantity";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "equipped";
            readonly key: "equipped";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserBattleStats: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "strength";
            readonly key: "strength";
            readonly type: "Nullable<UserBattleStat>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "defense";
            readonly key: "defense";
            readonly type: "Nullable<UserBattleStat>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "speed";
            readonly key: "speed";
            readonly type: "Nullable<UserBattleStat>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "dexterity";
            readonly key: "dexterity";
            readonly type: "Nullable<UserBattleStat>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "total";
            readonly key: "total";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserBattleStat: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "value";
            readonly key: "value";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "modifier";
            readonly key: "modifier";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "modifiers";
            readonly key: "modifiers";
            readonly type: "Array<UserBattleStatModifier>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserBattleStatModifier: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "effect";
            readonly key: "effect";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "value";
            readonly key: "value";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "modifier_type";
            readonly key: "type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserNotifications: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "messages";
            readonly key: "messages";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "events";
            readonly key: "events";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "awards";
            readonly key: "awards";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "competition";
            readonly key: "competition";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserIcon: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "title";
            readonly key: "title";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "description";
            readonly key: "description";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "until";
            readonly key: "until";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserEnlistedCar: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "car_item_id";
            readonly key: "car_item_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "car_item_name";
            readonly key: "car_item_name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "car_name";
            readonly key: "car_name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly ["name"];
            readonly custom: null;
        }, {
            readonly name: "top_speed";
            readonly key: "top_speed";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "acceleration";
            readonly key: "acceleration";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "braking";
            readonly key: "braking";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "dirt";
            readonly key: "dirt";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "handling";
            readonly key: "handling";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "safety";
            readonly key: "safety";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "tarmac";
            readonly key: "tarmac";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "car_class";
            readonly key: "class";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "worth";
            readonly key: "worth";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "points_spent";
            readonly key: "points_spent";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "races_entered";
            readonly key: "races_entered";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "races_won";
            readonly key: "races_won";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_removed";
            readonly key: "is_removed";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "parts";
            readonly key: "parts";
            readonly type: "Array<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserEmployment: {
        readonly kind: "union";
        readonly variants: readonly ["UserCityJob", "UserCompanyJob", "UnknownUserEmployment"];
    };
    readonly UserCityJob: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "job_type";
            readonly key: "type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "position";
            readonly key: "position";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserCompanyJob: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "job_type";
            readonly key: "type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "type_id";
            readonly key: "type_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rating";
            readonly key: "rating";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "position";
            readonly key: "position";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "days_in_company";
            readonly key: "days_in_company";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UnknownUserEmployment: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "job_type";
            readonly key: "job_type";
            readonly type: "Nullable<string>";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserJobPoints: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "jobs";
            readonly key: "jobs";
            readonly type: "Nullable<UserJobPointTotals>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "companies";
            readonly key: "companies";
            readonly type: "Array<UserCompanyPoints>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserJobPointTotals: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "army";
            readonly key: "army";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "casino";
            readonly key: "casino";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "education";
            readonly key: "education";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "grocer";
            readonly key: "grocer";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "law";
            readonly key: "law";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "medical";
            readonly key: "medical";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserCompanyPoints: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "company";
            readonly key: "company";
            readonly type: "Nullable<UserCompanyPointCompany>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "points";
            readonly key: "points";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserCompanyPointCompany: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserJobRanks: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "army";
            readonly key: "army";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "grocer";
            readonly key: "grocer";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "casino";
            readonly key: "casino";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "medical";
            readonly key: "medical";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "law";
            readonly key: "law";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "education";
            readonly key: "education";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserRefills: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "energy";
            readonly key: "energy";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "nerve";
            readonly key: "nerve";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "token";
            readonly key: "token";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "special_count";
            readonly key: "special_count";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserSkill: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "slug";
            readonly key: "slug";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "level";
            readonly key: "level";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserStockHolding: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "shares";
            readonly key: "shares";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "transactions";
            readonly key: "transactions";
            readonly type: "Array<UserStockTransaction>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "bonus";
            readonly key: "bonus";
            readonly type: "Nullable<UserStockBonus>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserStockTransaction: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "shares";
            readonly key: "shares";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "price";
            readonly key: "price";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserStockBonus: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "available";
            readonly key: "available";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "increment";
            readonly key: "increment";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "progress";
            readonly key: "progress";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "frequency";
            readonly key: "frequency";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserCalendar: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "start_time";
            readonly key: "start_time";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserMissions: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "credits";
            readonly key: "credits";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "givers";
            readonly key: "givers";
            readonly type: "Array<UserMissionGiver>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rewards";
            readonly key: "rewards";
            readonly type: "Array<UserMissionReward>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserMissionGiver: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "contracts";
            readonly key: "contracts";
            readonly type: "Array<UserMissionContract>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserMissionContract: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "title";
            readonly key: "title";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "difficulty";
            readonly key: "difficulty";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "status";
            readonly key: "status";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "created_at";
            readonly key: "created_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "started_at";
            readonly key: "started_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "expires_at";
            readonly key: "expires_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "completed_at";
            readonly key: "completed_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rewards";
            readonly key: "rewards";
            readonly type: "Nullable<UserMissionContractRewards>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserMissionContractRewards: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "money";
            readonly key: "money";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "credits";
            readonly key: "credits";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserMissionReward: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "reward_type";
            readonly key: "type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "details";
            readonly key: "details";
            readonly type: "Nullable<UserMissionRewardDetails>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "amount";
            readonly key: "amount";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "cost";
            readonly key: "cost";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "expires_at";
            readonly key: "expires_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserMissionRewardDetails: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "detail_type";
            readonly key: "type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "sub_type";
            readonly key: "sub_type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserEducation: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "complete";
            readonly key: "complete";
            readonly type: "Array<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "current";
            readonly key: "current";
            readonly type: "Nullable<UserCurrentEducation>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserCurrentEducation: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "until";
            readonly key: "until";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserCompetition: {
        readonly kind: "union";
        readonly variants: readonly ["UserHalloweenCompetition", "UserEasterCompetition", "UserRpsCompetition", "UserEliminationCompetition", "UnknownUserCompetition"];
    };
    readonly UserHalloweenCompetition: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "treats_collected";
            readonly key: "treats_collected";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "basket";
            readonly key: "basket";
            readonly type: "Nullable<UserCompetitionBasket>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserEasterCompetition: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "score";
            readonly key: "score";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "total";
            readonly key: "total";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserRpsCompetition: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "status";
            readonly key: "status";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "hp";
            readonly key: "hp";
            readonly type: "Nullable<UserCompetitionHp>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserEliminationCompetition: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "score";
            readonly key: "score";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "attacks";
            readonly key: "attacks";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "team";
            readonly key: "team";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserCompetitionBasket: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserCompetitionHp: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "current";
            readonly key: "current";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "maximum";
            readonly key: "maximum";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UnknownUserCompetition: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserWeaponExpEntry: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "exp";
            readonly key: "exp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserRacingRecordSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "track";
            readonly key: "track";
            readonly type: "Nullable<UserRaceTrackSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "records";
            readonly key: "records";
            readonly type: "Array<UserRacingLapRecord>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserRaceTrackSummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserRacingLapRecord: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "car_id";
            readonly key: "car_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "car_name";
            readonly key: "car_name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "lap_time";
            readonly key: "lap_time";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserAwardUnlock: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserInventory: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "items";
            readonly key: "items";
            readonly type: "Array<UserInventoryItem>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserInventoryItem: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "amount";
            readonly key: "amount";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "equipped";
            readonly key: "equipped";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "faction_owned";
            readonly key: "faction_owned";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "uid";
            readonly key: "uid";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserTravel: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "destination";
            readonly key: "destination";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "method";
            readonly key: "method";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "time_left";
            readonly key: "time_left";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "arrival_at";
            readonly key: "arrival_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "departed_at";
            readonly key: "departed_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserEvent: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "text";
            readonly key: "event";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserMessage: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "sender";
            readonly key: "sender";
            readonly type: "Nullable<UserIdentitySummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "topic";
            readonly key: "topic";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "message_type";
            readonly key: "type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "seen";
            readonly key: "seen";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "read";
            readonly key: "read";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserIdentitySummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserRace: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "title";
            readonly key: "title";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "track_id";
            readonly key: "track_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "creator_id";
            readonly key: "creator_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "status";
            readonly key: "status";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "laps";
            readonly key: "laps";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "participants";
            readonly key: "participants";
            readonly type: "Nullable<UserRaceParticipants>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "schedule";
            readonly key: "schedule";
            readonly type: "Nullable<UserRaceSchedule>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "requirements";
            readonly key: "requirements";
            readonly type: "Nullable<UserRaceRequirements>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_official";
            readonly key: "is_official";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "skill_gain";
            readonly key: "skill_gain";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "results";
            readonly key: "results";
            readonly type: "Array<UserRaceResult>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserRaceParticipants: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "minimum";
            readonly key: "minimum";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "maximum";
            readonly key: "maximum";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "current";
            readonly key: "current";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserRaceSchedule: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "join_from";
            readonly key: "join_from";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "join_until";
            readonly key: "join_until";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "start";
            readonly key: "start";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "end";
            readonly key: "end";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserRaceRequirements: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "driver_class";
            readonly key: "driver_class";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "car_class";
            readonly key: "car_class";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "car_item_id";
            readonly key: "car_item_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "requires_stock_car";
            readonly key: "requires_stock_car";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "requires_password";
            readonly key: "requires_password";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "join_fee";
            readonly key: "join_fee";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserRaceResult: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "driver_id";
            readonly key: "driver_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "position";
            readonly key: "position";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "car_id";
            readonly key: "car_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "car_item_id";
            readonly key: "car_item_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "car_item_name";
            readonly key: "car_item_name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "car_class";
            readonly key: "car_class";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "has_crashed";
            readonly key: "has_crashed";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "best_lap_time";
            readonly key: "best_lap_time";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "race_time";
            readonly key: "race_time";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "time_ended";
            readonly key: "time_ended";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserAttack: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "is_territory_war";
            readonly key: "is_territory_war";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "territory_war_id";
            readonly key: "territory_war_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "code";
            readonly key: "code";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "started";
            readonly key: "started";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "ended";
            readonly key: "ended";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "attacker";
            readonly key: "attacker";
            readonly type: "Nullable<UserAttackCombatant>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "defender";
            readonly key: "defender";
            readonly type: "Nullable<UserAttackCombatant>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "result";
            readonly key: "result";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "respect_gain";
            readonly key: "respect_gain";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "respect_loss";
            readonly key: "respect_loss";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "chain";
            readonly key: "chain";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_interrupted";
            readonly key: "is_interrupted";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_stealthed";
            readonly key: "is_stealthed";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_raid";
            readonly key: "is_raid";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_ranked_war";
            readonly key: "is_ranked_war";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "modifiers";
            readonly key: "modifiers";
            readonly type: "Nullable<UserAttackModifiers>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "finishing_hit_effects";
            readonly key: "finishing_hit_effects";
            readonly type: "Array<UserAttackFinishingHitEffect>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserAttackFull: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "code";
            readonly key: "code";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "started";
            readonly key: "started";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "ended";
            readonly key: "ended";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "attacker";
            readonly key: "attacker";
            readonly type: "Nullable<UserAttackCombatant>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "defender";
            readonly key: "defender";
            readonly type: "Nullable<UserAttackCombatant>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "result";
            readonly key: "result";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "respect_gain";
            readonly key: "respect_gain";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "respect_loss";
            readonly key: "respect_loss";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserAttackCombatant: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "level";
            readonly key: "level";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "faction";
            readonly key: "faction";
            readonly type: "Nullable<UserAttackFaction>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "faction_id";
            readonly key: "faction_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserAttackFaction: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserAttackModifiers: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "fair_fight";
            readonly key: "fair_fight";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "war";
            readonly key: "war";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "retaliation";
            readonly key: "retaliation";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "group";
            readonly key: "group";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "overseas";
            readonly key: "overseas";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "chain";
            readonly key: "chain";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "warlord";
            readonly key: "warlord";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserAttackFinishingHitEffect: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "value";
            readonly key: "value";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserRevive: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "reviver";
            readonly key: "reviver";
            readonly type: "Nullable<UserReviveReviver>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "target";
            readonly key: "target";
            readonly type: "Nullable<UserReviveTarget>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "success_chance";
            readonly key: "success_chance";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "result";
            readonly key: "result";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserReviveFull: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "reviver";
            readonly key: "reviver";
            readonly type: "Nullable<UserReviveReviver>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "target";
            readonly key: "target";
            readonly type: "Nullable<UserReviveTarget>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "success_chance";
            readonly key: "success_chance";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "result";
            readonly key: "result";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserReviveReviver: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "faction";
            readonly key: "faction";
            readonly type: "Nullable<UserAttackFaction>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "faction_id";
            readonly key: "faction_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "skill";
            readonly key: "skill";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserReviveTarget: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "faction";
            readonly key: "faction";
            readonly type: "Nullable<UserAttackFaction>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "faction_id";
            readonly key: "faction_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "hospital_reason";
            readonly key: "hospital_reason";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "early_discharge";
            readonly key: "early_discharge";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "last_action";
            readonly key: "last_action";
            readonly type: "Nullable<UserReviveLastAction>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "online_status";
            readonly key: "online_status";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserReviveLastAction: {
        readonly kind: "union";
        readonly variants: readonly ["UserLastAction", "uint64", "JsonValue"];
    };
    readonly UserHofStats: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "attacks";
            readonly key: "attacks";
            readonly type: "Nullable<UserHofValue>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "busts";
            readonly key: "busts";
            readonly type: "Nullable<UserHofValue>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "defends";
            readonly key: "defends";
            readonly type: "Nullable<UserHofValue>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "networth";
            readonly key: "networth";
            readonly type: "Nullable<UserHofValue>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "offences";
            readonly key: "offences";
            readonly type: "Nullable<UserHofValue>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "revives";
            readonly key: "revives";
            readonly type: "Nullable<UserHofValue>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "level";
            readonly key: "level";
            readonly type: "Nullable<UserHofValue>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rank";
            readonly key: "rank";
            readonly type: "Nullable<UserHofValue>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "awards";
            readonly key: "awards";
            readonly type: "Nullable<UserHofValue>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "racing_skill";
            readonly key: "racing_skill";
            readonly type: "Nullable<UserHofValueFloat>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "racing_points";
            readonly key: "racing_points";
            readonly type: "Nullable<UserHofValue>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "racing_wins";
            readonly key: "racing_wins";
            readonly type: "Nullable<UserHofValue>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "travel_time";
            readonly key: "travel_time";
            readonly type: "Nullable<UserHofValue>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "working_stats";
            readonly key: "working_stats";
            readonly type: "Nullable<UserHofValue>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "battle_stats";
            readonly key: "battle_stats";
            readonly type: "Nullable<UserHofValue>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserHofValue: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "value";
            readonly key: "value";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rank";
            readonly key: "rank";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserHofValueFloat: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "value";
            readonly key: "value";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rank";
            readonly key: "rank";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserBounty: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "target_id";
            readonly key: "target_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "target_name";
            readonly key: "target_name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "target_level";
            readonly key: "target_level";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "lister_id";
            readonly key: "lister_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "lister_name";
            readonly key: "lister_name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "reward";
            readonly key: "reward";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "reason";
            readonly key: "reason";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "quantity";
            readonly key: "quantity";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_anonymous";
            readonly key: "is_anonymous";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "valid_until";
            readonly key: "valid_until";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserPropertySummary: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "owner";
            readonly key: "owner";
            readonly type: "Nullable<UserIdentitySummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "property_info";
            readonly key: "property";
            readonly type: "Nullable<UserPropertyKind>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "happy";
            readonly key: "happy";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "upkeep";
            readonly key: "upkeep";
            readonly type: "Nullable<UserPropertyUpkeep>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "market_price";
            readonly key: "market_price";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "modifications";
            readonly key: "modifications";
            readonly type: "Array<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "staff";
            readonly key: "staff";
            readonly type: "Array<UserPropertyStaffEntry>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "status";
            readonly key: "status";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "used_by";
            readonly key: "used_by";
            readonly type: "Array<UserIdentitySummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "cost";
            readonly key: "cost";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "cost_per_day";
            readonly key: "cost_per_day";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rental_period";
            readonly key: "rental_period";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rental_period_remaining";
            readonly key: "rental_period_remaining";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rented_by";
            readonly key: "rented_by";
            readonly type: "Nullable<UserIdentitySummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "renter_asked";
            readonly key: "renter_asked";
            readonly type: "Nullable<UserIdentitySummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "lease_extension";
            readonly key: "lease_extension";
            readonly type: "Nullable<UserPropertyLeaseExtension>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserPropertyKind: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserPropertyUpkeep: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "property_cost";
            readonly key: "property";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "staff";
            readonly key: "staff";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserPropertyStaffEntry: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "staff_type";
            readonly key: "type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "amount";
            readonly key: "amount";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserPropertyLeaseExtension: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "cost";
            readonly key: "cost";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "period";
            readonly key: "period";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "created_at";
            readonly key: "created_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserForumSubscribedThread: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "forum_id";
            readonly key: "forum_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "author";
            readonly key: "author";
            readonly type: "Nullable<ForumUserSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "title";
            readonly key: "title";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "posts";
            readonly key: "posts";
            readonly type: "Nullable<UserForumSubscribedThreadPosts>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserForumSubscribedThreadPosts: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "new_posts";
            readonly key: "new";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "total";
            readonly key: "total";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserForumFeedEntry: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "thread_id";
            readonly key: "thread_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "post_id";
            readonly key: "post_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "user";
            readonly key: "user";
            readonly type: "Nullable<ForumUserSummary>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "title";
            readonly key: "title";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "text";
            readonly key: "text";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_seen";
            readonly key: "is_seen";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "entry_type";
            readonly key: "type";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserWorkStats: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "endurance";
            readonly key: "endurance";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "intelligence";
            readonly key: "intelligence";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "manual_labor";
            readonly key: "manual_labor";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "total";
            readonly key: "total";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserMerits: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "upgrades";
            readonly key: "upgrades";
            readonly type: "Array<UserMeritUpgrade>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "available";
            readonly key: "available";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "used";
            readonly key: "used";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "medals";
            readonly key: "medals";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "honors";
            readonly key: "honors";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserMeritUpgrade: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "level";
            readonly key: "level";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserItemMarketListing: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "price";
            readonly key: "price";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "average_price";
            readonly key: "average_price";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "amount";
            readonly key: "amount";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_anonymous";
            readonly key: "is_anonymous";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "available";
            readonly key: "available";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "item";
            readonly key: "item";
            readonly type: "Nullable<UserItemMarketItemDetails>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserItemMarketItemDetails: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "item_type";
            readonly key: "type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rarity";
            readonly key: "rarity";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "uid";
            readonly key: "uid";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "stats";
            readonly key: "stats";
            readonly type: "Nullable<UserItemMarketItemStats>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "bonuses";
            readonly key: "bonuses";
            readonly type: "Array<UserItemMarketItemBonus>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserItemMarketItemStats: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "damage";
            readonly key: "damage";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "accuracy";
            readonly key: "accuracy";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "armor";
            readonly key: "armor";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "quality";
            readonly key: "quality";
            readonly type: "Nullable<float64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserItemMarketItemBonus: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "title";
            readonly key: "title";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "description";
            readonly key: "description";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "value";
            readonly key: "value";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserOrganizedCrimeSelection: {
        readonly kind: "union";
        readonly variants: readonly ["UserOrganizedCrime", "UserOrganizedCrimeError"];
    };
    readonly UserOrganizedCrime: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "previous_crime_id";
            readonly key: "previous_crime_id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "difficulty";
            readonly key: "difficulty";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "status";
            readonly key: "status";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "created_at";
            readonly key: "created_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "planning_at";
            readonly key: "planning_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "ready_at";
            readonly key: "ready_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "expired_at";
            readonly key: "expired_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "executed_at";
            readonly key: "executed_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "slots";
            readonly key: "slots";
            readonly type: "Array<UserOrganizedCrimeSlot>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "rewards";
            readonly key: "rewards";
            readonly type: "Nullable<UserOrganizedCrimeRewards>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserOrganizedCrimeSlot: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "position";
            readonly key: "position";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "position_info";
            readonly key: "position_info";
            readonly type: "Nullable<UserOrganizedCrimePositionInfo>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "item_requirement";
            readonly key: "item_requirement";
            readonly type: "Nullable<UserOrganizedCrimeItemRequirement>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "user";
            readonly key: "user";
            readonly type: "Nullable<UserOrganizedCrimeUser>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "checkpoint_pass_rate";
            readonly key: "checkpoint_pass_rate";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserOrganizedCrimePositionInfo: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "label";
            readonly key: "label";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "number";
            readonly key: "number";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserOrganizedCrimeItemRequirement: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_reusable";
            readonly key: "is_reusable";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "is_available";
            readonly key: "is_available";
            readonly type: "Nullable<boolean>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserOrganizedCrimeUser: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "outcome";
            readonly key: "outcome";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "joined_at";
            readonly key: "joined_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "progress";
            readonly key: "progress";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "item_outcome";
            readonly key: "item_outcome";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserOrganizedCrimeRewards: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "money";
            readonly key: "money";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "respect";
            readonly key: "respect";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "items";
            readonly key: "items";
            readonly type: "Array<UserOrganizedCrimeRewardItem>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserOrganizedCrimeRewardItem: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "amount";
            readonly key: "amount";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly ["amount", "quantity"];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserOrganizedCrimeError: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "code";
            readonly key: "code";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "error";
            readonly key: "error";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserLastAction: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "status";
            readonly key: "status";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "relative";
            readonly key: "relative";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserTrade: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "completed_at";
            readonly key: "completed_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "expires_at";
            readonly key: "expires_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "modified_at";
            readonly key: "modified_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "UserTradeTimestamp";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "description";
            readonly key: "description";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "user";
            readonly key: "user";
            readonly type: "Nullable<UserTradeParticipant>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "trader";
            readonly key: "trader";
            readonly type: "Nullable<UserTradeParticipant>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserTradeDetailed: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "completed_at";
            readonly key: "completed_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "expires_at";
            readonly key: "expires_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "modified_at";
            readonly key: "modified_at";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "timestamp";
            readonly key: "timestamp";
            readonly type: "UserTradeTimestamp";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "description";
            readonly key: "description";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "trade_type";
            readonly key: "type";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "user";
            readonly key: "user";
            readonly type: "Nullable<UserTradeParticipant>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "trader";
            readonly key: "trader";
            readonly type: "Nullable<UserTradeParticipant>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "items";
            readonly key: "items";
            readonly type: "Array<TradeItem>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserTradeParticipant: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UserTradeTimestamp: {
        readonly kind: "union";
        readonly variants: readonly ["null", "uint64", "boolean", "JsonValue"];
    };
    readonly TradeItem: {
        readonly kind: "union";
        readonly variants: readonly ["TradeMoneyItem", "TradeInventoryItem", "TradeFactionItem", "TradeCompanyItem", "TradePropertyItem", "TradeNapItem", "UnknownTradeItem"];
    };
    readonly TradeMoneyItem: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "user_id";
            readonly key: "user_id";
            readonly type: "Nullable<uint64>";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "details";
            readonly key: "details";
            readonly type: "TradeMoneyDetails";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TradeInventoryItem: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "user_id";
            readonly key: "user_id";
            readonly type: "Nullable<uint64>";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "details";
            readonly key: "details";
            readonly type: "TradeInventoryItemDetails";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TradeFactionItem: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "user_id";
            readonly key: "user_id";
            readonly type: "Nullable<uint64>";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "details";
            readonly key: "details";
            readonly type: "TradeFactionDetails";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TradeCompanyItem: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "user_id";
            readonly key: "user_id";
            readonly type: "Nullable<uint64>";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "details";
            readonly key: "details";
            readonly type: "TradeCompanyDetails";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TradePropertyItem: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "user_id";
            readonly key: "user_id";
            readonly type: "Nullable<uint64>";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "details";
            readonly key: "details";
            readonly type: "TradePropertyDetails";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TradeNapItem: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "user_id";
            readonly key: "user_id";
            readonly type: "Nullable<uint64>";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "details";
            readonly key: "details";
            readonly type: "TradeNapDetails";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly UnknownTradeItem: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "user_id";
            readonly key: "user_id";
            readonly type: "Nullable<uint64>";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "item_type";
            readonly key: "item_type";
            readonly type: "Nullable<string>";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "details";
            readonly key: "details";
            readonly type: "Nullable<DynamicValue>";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: false;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TradeMoneyDetails: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "amount";
            readonly key: "amount";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TradeInventoryItemDetails: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "uid";
            readonly key: "uid";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "amount";
            readonly key: "amount";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TradeFactionDetails: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "respect";
            readonly key: "respect";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TradeCompanyDetails: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "value";
            readonly key: "value";
            readonly type: "Nullable<int64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TradePropertyDetails: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "happiness";
            readonly key: "happiness";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TradeNapDetails: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "days";
            readonly key: "days";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "factions";
            readonly key: "factions";
            readonly type: "Array<TradeNapFaction>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
    readonly TradeNapFaction: {
        readonly kind: "struct";
        readonly fields: readonly [{
            readonly name: "id";
            readonly key: "id";
            readonly type: "Nullable<uint64>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "name";
            readonly key: "name";
            readonly type: "Nullable<string>";
            readonly default: true;
            readonly flatten: false;
            readonly aliases: readonly [];
            readonly custom: null;
        }, {
            readonly name: "extra";
            readonly key: "extra";
            readonly type: "Record<string, JsonValue>";
            readonly default: true;
            readonly flatten: true;
            readonly aliases: readonly [];
            readonly custom: null;
        }];
    };
};
