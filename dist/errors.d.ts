import type { JsonValue } from "./types.js";
import { type TornErrorCodeInfo } from "./generated/error-codes.js";
import type { AccessLevel } from "./generated/access-levels.js";
import type { ValidationIssue } from "./schema.js";
/** Stable, coarse error kind. The same names are used by every Torn SDK. */
export type ErrorKind = "api" | "http" | "transport" | "decode" | "validation" | "no_usable_keys" | "timeout" | "cancelled";
declare const INSPECT: unique symbol;
/** At most `***` plus the last four characters of a key are ever shown. */
export declare function keyHint(key: string | undefined): string | undefined;
/**
 * Base class. Every subclass declares its `name` literally so bundlers that rename classes (`ApiError2`) cannot change
 * what `error.name` reports.
 */
export declare class SdkError extends Error {
    name: string;
    readonly details: Record<string, unknown>;
    constructor(message: string, details?: Record<string, unknown>, options?: ErrorOptions);
    /** Stable, coarse kind: `api`, `http`, `transport`, `decode`, `validation`, `no_usable_keys`, `timeout` or `cancelled`. */
    get errorKind(): ErrorKind;
}
export declare class ValidationError extends SdkError {
    name: string;
    readonly issues: ValidationIssue[];
    constructor(message: string, details?: Record<string, unknown>, options?: ErrorOptions);
}
/** The configured key's access level is known to be too low; nothing was sent. */
export declare class AccessLevelError extends ValidationError {
    name: string;
    readonly requiredAccess: AccessLevel;
    readonly keyAccess: AccessLevel;
    readonly target: string;
    constructor(target: string, requiredAccess: AccessLevel, keyAccess: AccessLevel);
}
export interface DecodeErrorDetails {
    [key: string]: unknown;
    /** Generated operationId for `openapi()` calls. */
    operation?: string;
    /** Selection(s) being decoded for facade/batch calls. */
    selection?: string;
    schemaName?: string;
    /** JSON path of the first failing value, e.g. `$.territorywars[0].result`. */
    jsonPath?: string;
    /** What the schema expected at `jsonPath`. */
    expected?: string;
    /** Truncated, key-redacted excerpt of the offending value. */
    excerpt?: string;
    issues?: ValidationIssue[];
    /** The undecodable response body text (non-JSON responses); exposed as `rawBody`. */
    rawText?: string;
    /** The complete decoded-JSON payload; never lost on a decode failure. */
    raw?: JsonValue;
    /** Successfully decoded selections of a multi-selection batch. */
    partial?: Record<string, unknown>;
}
/** A response did not match the expected model. The full payload stays available through `raw` / `rawBody`. */
export declare class DecodeError extends SdkError {
    name: string;
    readonly operation?: string;
    readonly selection?: string;
    readonly schemaName?: string;
    readonly jsonPath?: string;
    readonly expected?: string;
    readonly excerpt?: string;
    readonly issues: ValidationIssue[];
    constructor(message: string, details?: DecodeErrorDetails, options?: ErrorOptions);
    readonly raw: JsonValue | undefined;
    readonly partial: Record<string, unknown> | undefined;
    readonly rawText: string | undefined;
    /** The response body: the original text for non-JSON bodies, else the payload re-serialized losslessly (bigints stay exact). */
    get rawBody(): string | undefined;
    get errorKind(): ErrorKind;
}
export declare class PlannerError extends SdkError {
    name: string;
    readonly kind: string;
    constructor(message: string, kind?: string, details?: Record<string, unknown>);
    get errorKind(): ErrorKind;
}
export declare class EnvConfigError extends SdkError {
    name: string;
    get errorKind(): ErrorKind;
}
/** Network failure (DNS, connection, TLS, reset). Retried with backoff. */
export declare class TransportError extends SdkError {
    name: string;
    get errorKind(): ErrorKind;
}
/** A single HTTP send exceeded its per-send timeout (`timeoutMs` / `requestTimeoutMs`). Retried like any other network error. */
export declare class TimeoutError extends TransportError {
    name: string;
}
/**
 * Kind `timeout`: the call's overall deadline (`ExecutionOptions.deadlineMs`) passed, or a rate-limit
 * or backoff wait would have ended after it. Distinct from {@link TimeoutError} (one send). Never retried.
 */
export declare class DeadlineExceededError extends SdkError {
    name: string;
    readonly deadlineMs: number;
    constructor(deadlineMs: number, cause?: unknown);
    get errorKind(): ErrorKind;
}
export declare class ExecutorError extends SdkError {
    name: string;
    get errorKind(): ErrorKind;
}
export declare class ClientError extends SdkError {
    name: string;
}
/** The caller's AbortSignal fired. `cause` is the signal's reason. */
export declare class CancelledError extends SdkError {
    name: string;
    constructor(reason: unknown);
    get errorKind(): ErrorKind;
}
export interface ApiErrorOptions {
    path: string;
    status: number;
    code?: number;
    keyUsed?: string;
    operation?: string;
}
/** Torn returned `{"error":{"code":N,"error":"..."}}` (or an HTTP error status with such an envelope). */
export declare class ApiError extends ExecutorError {
    #private;
    name: string;
    readonly path: string;
    readonly status: number;
    readonly code?: number;
    /** Planner selections or operationId of the failed request. */
    readonly operation?: string;
    constructor(message: string, options: ApiErrorOptions);
    /** The full key, for programmatic use only; never printed by toJSON/inspect/toString. */
    get keyUsed(): string | undefined;
    /** `***` + last four characters of the key that received the error. */
    get keyHint(): string | undefined;
    /** Policy row from `error-codes.json`, or undefined for HTTP errors and codes newer than the SDK. */
    get info(): TornErrorCodeInfo | undefined;
    get errorKind(): ErrorKind;
    toJSON(): object;
    [INSPECT](): object;
}
/** HTTP error status without a Torn error envelope. */
export declare class HttpError extends ApiError {
    name: string;
    get errorKind(): ErrorKind;
}
/** Every configured key is disabled (or exhausted for this request). `last` is the final API error. */
export declare class NoUsableKeysError extends ExecutorError {
    name: string;
    readonly last?: ApiError;
    constructor(last?: ApiError);
    /** Torn code of the last error. */
    get code(): number | undefined;
    get errorKind(): ErrorKind;
    toJSON(): object;
    [INSPECT](): object;
}
/** Stable, coarse kind of any thrown value (non-SDK aborts map to `cancelled`, other values to `undefined`). */
export declare function errorKind(error: unknown): ErrorKind | undefined;
/** Torn error code of an API (or no-usable-keys) error. */
export declare function errorCode(error: unknown): number | undefined;
/** Error classification helpers. Classification uses codes and statuses only, never message text. */
export declare function isRetryable(error: unknown): boolean;
export declare function isKeyError(error: unknown): boolean;
export declare function isRateLimit(error: unknown): boolean;
export declare function isAccessError(error: unknown): boolean;
export declare function isTransient(error: unknown): boolean;
export declare function isJsonObject(value: unknown): value is Record<string, JsonValue>;
export {};
