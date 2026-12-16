import type { CompanyIncomeChartResponse } from "../generated/models.js";
import type { CompaniesResponse, CompaniesSearchResponse, CompanyApplicationsResponse, CompanyLookupResponse, CompanyStockResponse, NewsResponse, TimestampResponse } from "../generated/models.js";
import type { TornClient } from "../client.js";
import type { HttpTransport } from "../transport.js";
import { ResourceApi, RawSelectionBundle, type OptionsOrId } from "./runtime.js";
import { CompanyOptions } from "./options.js";
import type { CompanyDetailedBundle, CompanyEmployeesBundle, CompanyProfileBundle } from "../models/manual.js";
export { CompanyOptions } from "./options.js";
export declare class CompanyApi extends ResourceApi<CompanyOptions, "company"> {
    static readonly SUPPORTED_SELECTIONS: readonly ["applications", "companies", "employees", "lookup", "news", "profile", "search", "snapshot", "stock", "incomechart", "timestamp"];
    constructor(client: TornClient<HttpTransport>);
    lookup(options?: OptionsOrId<CompanyOptions>): Promise<CompanyLookupResponse>;
    applications(options?: OptionsOrId<CompanyOptions>): Promise<CompanyApplicationsResponse>;
    companies(options?: OptionsOrId<CompanyOptions>): Promise<CompaniesResponse>;
    timestamp(options?: OptionsOrId<CompanyOptions>): Promise<TimestampResponse>;
    profile(options?: OptionsOrId<CompanyOptions>): Promise<CompanyProfileBundle>;
    detailed(options?: OptionsOrId<CompanyOptions>): Promise<CompanyDetailedBundle>;
    employees(options?: OptionsOrId<CompanyOptions>): Promise<CompanyEmployeesBundle>;
    news(options?: OptionsOrId<CompanyOptions>): Promise<NewsResponse>;
    search(options?: OptionsOrId<CompanyOptions>): Promise<CompaniesSearchResponse>;
    snapshot(options?: OptionsOrId<CompanyOptions>): Promise<string>;
    /** Typed helper for `company.incomechart` (Limited key, company director only). `cat` is `month` (default) or `full`. */
    incomechart(options?: OptionsOrId<CompanyOptions>): Promise<CompanyIncomeChartResponse>;
    stock(options?: OptionsOrId<CompanyOptions>): Promise<CompanyStockResponse>;
    applicationsRaw(options?: OptionsOrId<CompanyOptions>): Promise<RawSelectionBundle>;
    companiesRaw(options?: OptionsOrId<CompanyOptions>): Promise<RawSelectionBundle>;
    employeesRaw(options?: OptionsOrId<CompanyOptions>): Promise<RawSelectionBundle>;
    lookupRaw(options?: OptionsOrId<CompanyOptions>): Promise<RawSelectionBundle>;
    newsRaw(options?: OptionsOrId<CompanyOptions>): Promise<RawSelectionBundle>;
    profileRaw(options?: OptionsOrId<CompanyOptions>): Promise<RawSelectionBundle>;
    searchRaw(options?: OptionsOrId<CompanyOptions>): Promise<RawSelectionBundle>;
    incomechartRaw(options?: OptionsOrId<CompanyOptions>): Promise<RawSelectionBundle>;
    stockRaw(options?: OptionsOrId<CompanyOptions>): Promise<RawSelectionBundle>;
    timestampRaw(options?: OptionsOrId<CompanyOptions>): Promise<RawSelectionBundle>;
}
