import type { ForumCategoriesResponse, ForumLookupResponse, ForumSearchResponse, ForumPostsResponse, ForumThreadResponse, ForumThreadsResponse, TimestampResponse } from "../generated/models.js";
import type { TornClient } from "../client.js";
import type { HttpTransport } from "../transport.js";
import { ResourceApi, RawSelectionBundle, type OptionsOrId } from "./runtime.js";
import { ForumOptions } from "./options.js";
export { ForumOptions } from "./options.js";
export declare class ForumApi extends ResourceApi<ForumOptions, "forum"> {
    static readonly SUPPORTED_SELECTIONS: readonly ["thread", "threads", "timestamp", "categories", "lookup", "posts", "search"];
    constructor(client: TornClient<HttpTransport>);
    thread(options?: OptionsOrId<ForumOptions>): Promise<ForumThreadResponse>;
    categories(options?: OptionsOrId<ForumOptions>): Promise<ForumCategoriesResponse>;
    lookup(options?: OptionsOrId<ForumOptions>): Promise<ForumLookupResponse>;
    threads(options?: OptionsOrId<ForumOptions>): Promise<ForumThreadsResponse>;
    posts(options?: OptionsOrId<ForumOptions>): Promise<ForumPostsResponse>;
    /** `GET /v2/forum/search` (Public, standalone). Up to 20 posts per page, newest first; Torn allows 20 searches per player per minute (code 5).
     * Use `base.name` (`+word`, `-word`, `"phrase"`), `base.target`, `base.cat`, `base.filters` (ForumSearchFilter), `base.striptags` and `withCursor`. */
    search(options?: OptionsOrId<ForumOptions>): Promise<ForumSearchResponse>;
    timestamp(options?: OptionsOrId<ForumOptions>): Promise<TimestampResponse>;
    threadRaw(options?: OptionsOrId<ForumOptions>): Promise<RawSelectionBundle>;
    threadsRaw(options?: OptionsOrId<ForumOptions>): Promise<RawSelectionBundle>;
    timestampRaw(options?: OptionsOrId<ForumOptions>): Promise<RawSelectionBundle>;
    categoriesRaw(options?: OptionsOrId<ForumOptions>): Promise<RawSelectionBundle>;
    lookupRaw(options?: OptionsOrId<ForumOptions>): Promise<RawSelectionBundle>;
    searchRaw(options?: OptionsOrId<ForumOptions>): Promise<RawSelectionBundle>;
    postsRaw(options?: OptionsOrId<ForumOptions>): Promise<RawSelectionBundle>;
}
