import type { CompanyIncomeChartResponse } from "../generated/models.ts";
import type { CompaniesResponse, CompaniesSearchResponse, CompanyApplicationsResponse, CompanyLookupResponse, CompanyStockResponse, NewsResponse, TimestampResponse } from "../generated/models.ts";
import type { TornClient } from "../client.ts";
import type { HttpTransport } from "../transport.ts";
import { ResourceApi, RawSelectionBundle, type OptionsOrId } from "./runtime.ts";
import { CompanyOptions } from "./options.ts";
import type { CompanyApplicationsBundle, CompanyCompaniesBundle, CompanyDetailedBundle, CompanyEmployeesBundle, CompanyLookupBundle, CompanyNewsBundle, CompanyProfileBundle, CompanySearchBundle, CompanyStockBundle, CompanyTimestampBundle } from "../models/manual.ts";
export { CompanyOptions } from "./options.ts";

export class CompanyApi extends ResourceApi<CompanyOptions, "company"> {
  static readonly SUPPORTED_SELECTIONS = ["applications", "companies", "employees", "lookup", "news", "profile", "search", "snapshot", "stock", "incomechart", "timestamp"] as const;
  constructor(client: TornClient<HttpTransport>) { super(client, "company", CompanyApi.SUPPORTED_SELECTIONS, () => new CompanyOptions()); }
  async lookup(options: OptionsOrId<CompanyOptions> = new CompanyOptions()): Promise<CompanyLookupResponse> {
    return this.executeTyped<CompanyLookupResponse>("lookup", options, "CompanyLookupResponse", false);
  }
  async applications(options: OptionsOrId<CompanyOptions> = new CompanyOptions()): Promise<CompanyApplicationsResponse> {
    return this.executeTyped<CompanyApplicationsResponse>("applications", options, "CompanyApplicationsResponse", false);
  }
  async companies(options: OptionsOrId<CompanyOptions> = new CompanyOptions()): Promise<CompaniesResponse> {
    options = new CompanyOptions(this.options(options)); if (options.base.id !== undefined && options.base.extraPathArgs.typeId === undefined) options.base.extraPathArgs.typeId = options.base.id;
    return this.executeTyped<CompaniesResponse>("companies", options, "CompaniesResponse", false);
  }
  async timestamp(options: OptionsOrId<CompanyOptions> = new CompanyOptions()): Promise<TimestampResponse> {
    return this.executeTyped<TimestampResponse>("timestamp", options, "TimestampResponse", false);
  }
  async profile(options: OptionsOrId<CompanyOptions> = new CompanyOptions()): Promise<CompanyProfileBundle> {
    return this.executeTyped<CompanyProfileBundle>("profile", options, "CompanyProfileBundle", true);
  }
  async detailed(options: OptionsOrId<CompanyOptions> = new CompanyOptions()): Promise<CompanyDetailedBundle> {
    return this.profile(options);
  }
  async employees(options: OptionsOrId<CompanyOptions> = new CompanyOptions()): Promise<CompanyEmployeesBundle> {
    return this.executeTyped<CompanyEmployeesBundle>("employees", options, "CompanyEmployeesBundle", true);
  }
  async news(options: OptionsOrId<CompanyOptions> = new CompanyOptions()): Promise<NewsResponse> {
    return this.executeTyped<NewsResponse>("news", options, "NewsResponse", false);
  }
  async search(options: OptionsOrId<CompanyOptions> = new CompanyOptions()): Promise<CompaniesSearchResponse> {
    return this.executeTyped<CompaniesSearchResponse>("search", options, "CompaniesSearchResponse", false);
  }
  async snapshot(options: OptionsOrId<CompanyOptions> = new CompanyOptions()): Promise<string> {
    return this.executeText("snapshot", options);
  }
  /** Typed helper for `company.incomechart` (Limited key, company director only). `cat` is `month` (default) or `full`. */
  async incomechart(options: OptionsOrId<CompanyOptions> = new CompanyOptions()): Promise<CompanyIncomeChartResponse> {
    return this.executeTyped<CompanyIncomeChartResponse>("incomechart", options, "CompanyIncomeChartResponse", false);
  }
  async stock(options: OptionsOrId<CompanyOptions> = new CompanyOptions()): Promise<CompanyStockResponse> {
    return this.executeTyped<CompanyStockResponse>("stock", options, "CompanyStockResponse", false);
  }
  applicationsRaw(options: OptionsOrId<CompanyOptions> = new CompanyOptions()): Promise<RawSelectionBundle> { return this.rawSelection("applications", options); }
  companiesRaw(options: OptionsOrId<CompanyOptions> = new CompanyOptions()): Promise<RawSelectionBundle> { return this.rawSelection("companies", options); }
  employeesRaw(options: OptionsOrId<CompanyOptions> = new CompanyOptions()): Promise<RawSelectionBundle> { return this.rawSelection("employees", options); }
  lookupRaw(options: OptionsOrId<CompanyOptions> = new CompanyOptions()): Promise<RawSelectionBundle> { return this.rawSelection("lookup", options); }
  newsRaw(options: OptionsOrId<CompanyOptions> = new CompanyOptions()): Promise<RawSelectionBundle> { return this.rawSelection("news", options); }
  profileRaw(options: OptionsOrId<CompanyOptions> = new CompanyOptions()): Promise<RawSelectionBundle> { return this.rawSelection("profile", options); }
  searchRaw(options: OptionsOrId<CompanyOptions> = new CompanyOptions()): Promise<RawSelectionBundle> { return this.rawSelection("search", options); }
  incomechartRaw(options: OptionsOrId<CompanyOptions> = new CompanyOptions()): Promise<RawSelectionBundle> { return this.rawSelection("incomechart", options); }
  stockRaw(options: OptionsOrId<CompanyOptions> = new CompanyOptions()): Promise<RawSelectionBundle> { return this.rawSelection("stock", options); }
  timestampRaw(options: OptionsOrId<CompanyOptions> = new CompanyOptions()): Promise<RawSelectionBundle> { return this.rawSelection("timestamp", options); }
}
