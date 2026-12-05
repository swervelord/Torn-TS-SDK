import type { TornClient } from '../client.js';
import type { HttpTransport } from '../transport.js';
import type { ExecutionOptions, RequestPlan } from '../types.js';
import { DecodeError } from '../errors.js';
import { type Schema, type ValidationIssue, type ValidationMode } from '../schema.js';
import type { AccessLevel } from './access-levels.js';
export interface OperationParameter {
    [annotation: string]: unknown;
    name: string;
    in: string;
    required?: boolean;
    schema?: Schema;
}
/** Where a paginated operation's items live (`items` paths in the spec's response; generic ops list every links-bearing branch). */
export interface OperationPagination {
    generic: boolean;
    items: string[][];
}
export interface OperationDefinition {
    path: string;
    parameters: OperationParameter[];
    response: string;
    text: boolean;
    camel: string;
    access: AccessLevel | null;
    summary: string | null; /** Upstream `x-stability` (e.g. `Stable`, `Unstable`). */
    stability: string | null; /** The response carries `_metadata.links`. */
    paginated: boolean;
    pagination?: OperationPagination;
}
export interface ModelValidationOptions {
    /** `tolerant` (default) or `strict`. */
    mode?: ValidationMode;
    /** Receives tolerant-mode warnings: unknown enum values, unknown properties, override-relaxed fields. */
    warnings?: ValidationIssue[];
}
export interface DecodeOptions extends ModelValidationOptions {
    /** Operation id or selection named in a DecodeError. */
    operation?: string;
    selection?: string;
}
/** Validate a value against a generated schema. Returns the errors; warnings go to `options.warnings`. */
export declare function validateModel(schemaName: string, value: unknown, options?: ModelValidationOptions): ValidationIssue[];
/** Build a decode error: operation/selection, JSON path, expected type, redacted excerpt, and the raw payload. */
export declare function decodeFailure(label: string, issues: ValidationIssue[], raw: unknown, options?: DecodeOptions & {
    schemaName?: string;
}): DecodeError;
/** Decode an API model using its pinned response schema. No scalar coercion is applied; tolerant by default. */
export declare function decodeModel<T>(schemaName: string, value: unknown, options?: DecodeOptions): T;
/** Decode and return the tolerant-mode warnings (unknown enum values / properties) alongside the value. */
export declare function decodeModelWithWarnings<T>(schemaName: string, value: unknown, options?: Omit<DecodeOptions, 'warnings'>): {
    value: T;
    warnings: ValidationIssue[];
};
export interface OperationPlanOptions {
    /** `strict` rejects unknown parameters and unknown enum values; `tolerant` (default) forwards them verbatim. */
    mode?: ValidationMode;
}
/** Build an exact v2 request. Exposed for inspection and deterministic transport tests. */
export declare function operationPlan(operationId: string, params: object, options?: OperationPlanOptions): RequestPlan;
/** The client's configured decode mode (`tolerant` unless configured `strict`). */
export declare function clientValidationMode(client: {
    executor?: {
        config?: {
            validation?: ValidationMode;
        };
    };
}): ValidationMode;
export declare function executeOperation<T>(client: TornClient<HttpTransport>, operationId: string, params: object, options?: ExecutionOptions): Promise<T>;
