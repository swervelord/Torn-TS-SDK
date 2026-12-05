import type { ForumCategoriesResponse, ForumLookupResponse, ForumPostsResponse, ForumThreadResponse, ForumThreadsResponse, TimestampResponse } from "../generated/models.ts";
import type { TornClient } from "../client.ts";
import type { HttpTransport } from "../transport.ts";
import { ResourceApi, RawSelectionBundle, type OptionsOrId } from "./runtime.ts";
import { ForumOptions } from "./options.ts";
import type { ForumCategoriesBundle, ForumLookupBundle, ForumPostsBundle, ForumThreadBundle, ForumThreadsBundle, ForumTimestampBundle } from "../models/manual.ts";
export { ForumOptions } from "./options.ts";

export class ForumApi extends ResourceApi<ForumOptions, "forum"> {
  static readonly SUPPORTED_SELECTIONS = ["thread", "threads", "timestamp", "categories", "lookup", "posts"] as const;
  constructor(client: TornClient<HttpTransport>) { super(client, "forum", ForumApi.SUPPORTED_SELECTIONS, () => new ForumOptions()); }
  async thread(options: OptionsOrId<ForumOptions> = new ForumOptions()): Promise<ForumThreadResponse> {
    return this.executeTyped<ForumThreadResponse>("thread", options, "ForumThreadResponse", false);
  }
  async categories(options: OptionsOrId<ForumOptions> = new ForumOptions()): Promise<ForumCategoriesResponse> {
    return this.executeTyped<ForumCategoriesResponse>("categories", options, "ForumCategoriesResponse", false);
  }
  async lookup(options: OptionsOrId<ForumOptions> = new ForumOptions()): Promise<ForumLookupResponse> {
    return this.executeTyped<ForumLookupResponse>("lookup", options, "ForumLookupResponse", false);
  }
  async threads(options: OptionsOrId<ForumOptions> = new ForumOptions()): Promise<ForumThreadsResponse> {
    return this.executeTyped<ForumThreadsResponse>("threads", options, "ForumThreadsResponse", false);
  }
  async posts(options: OptionsOrId<ForumOptions> = new ForumOptions()): Promise<ForumPostsResponse> {
    return this.executeTyped<ForumPostsResponse>("posts", options, "ForumPostsResponse", false);
  }
  async timestamp(options: OptionsOrId<ForumOptions> = new ForumOptions()): Promise<TimestampResponse> {
    return this.executeTyped<TimestampResponse>("timestamp", options, "TimestampResponse", false);
  }
  threadRaw(options: OptionsOrId<ForumOptions> = new ForumOptions()): Promise<RawSelectionBundle> { return this.rawSelection("thread", options); }
  threadsRaw(options: OptionsOrId<ForumOptions> = new ForumOptions()): Promise<RawSelectionBundle> { return this.rawSelection("threads", options); }
  timestampRaw(options: OptionsOrId<ForumOptions> = new ForumOptions()): Promise<RawSelectionBundle> { return this.rawSelection("timestamp", options); }
  categoriesRaw(options: OptionsOrId<ForumOptions> = new ForumOptions()): Promise<RawSelectionBundle> { return this.rawSelection("categories", options); }
  lookupRaw(options: OptionsOrId<ForumOptions> = new ForumOptions()): Promise<RawSelectionBundle> { return this.rawSelection("lookup", options); }
  postsRaw(options: OptionsOrId<ForumOptions> = new ForumOptions()): Promise<RawSelectionBundle> { return this.rawSelection("posts", options); }
}
