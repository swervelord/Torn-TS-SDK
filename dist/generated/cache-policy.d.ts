/** Default response-cache TTL (ms) per operationId, parsed from the upstream "Cached selection" notes. */
export declare const operationCacheTtlMs: Readonly<Record<string, number>>;
/** Default response-cache TTL (ms) per resource selection (shortest TTL among the endpoints serving it). */
export declare const selectionCacheTtlMs: Readonly<Record<string, Readonly<Record<string, number>>>>;
