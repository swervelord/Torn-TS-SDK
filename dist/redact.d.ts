/** Remove `key=` query values and URL userinfo (credentials) from free text. */
export declare function sanitizeErrorMessage(message: string): string;
/** Truncated, redacted JSON excerpt of a value for decode diagnostics. */
export declare function valueExcerpt(value: unknown, max?: number): string;
