import type { ForumCategoriesResponse, ForumLookupResponse, ForumPostsResponse, ForumThreadResponse, ForumThreadsResponse, TimestampResponse } from "../generated/models.js";
import type { TornClient } from "../client.js";
import type { HttpTransport } from "../transport.js";
import { ResourceApi, RawSelectionBundle, type OptionsOrId } from "./runtime.js";
import { ForumOptions } from "./options.js";
export { ForumOptions } from "./options.js";
export declare class ForumApi extends ResourceApi<ForumOptions, "forum"> {
    static readonly SUPPORTED_SELECTIONS: readonly ["thread", "threads", "timestamp", "categories", "lookup", "posts"];
    constructor(client: TornClient<HttpTransport>);
    thread(options?: OptionsOrId<ForumOptions>): Promise<ForumThreadResponse>;
    categories(options?: OptionsOrId<ForumOptions>): Promise<ForumCategoriesResponse>;
    lookup(options?: OptionsOrId<ForumOptions>): Promise<ForumLookupResponse>;
    threads(options?: OptionsOrId<ForumOptions>): Promise<ForumThreadsResponse>;
    posts(options?: OptionsOrId<ForumOptions>): Promise<ForumPostsResponse>;
    timestamp(options?: OptionsOrId<ForumOptions>): Promise<TimestampResponse>;
    threadRaw(options?: OptionsOrId<ForumOptions>): Promise<RawSelectionBundle>;
    threadsRaw(options?: OptionsOrId<ForumOptions>): Promise<RawSelectionBundle>;
    timestampRaw(options?: OptionsOrId<ForumOptions>): Promise<RawSelectionBundle>;
    categoriesRaw(options?: OptionsOrId<ForumOptions>): Promise<RawSelectionBundle>;
    lookupRaw(options?: OptionsOrId<ForumOptions>): Promise<RawSelectionBundle>;
    postsRaw(options?: OptionsOrId<ForumOptions>): Promise<RawSelectionBundle>;
}
