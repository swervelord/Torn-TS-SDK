/** The JSON Schema subset used by Torn's pinned OpenAPI specification. */
export interface Schema {
    [keyword: string]: unknown;
    $ref?: string;
    type?: string | string[];
    enum?: unknown[];
    const?: unknown;
    nullable?: boolean;
    properties?: Record<string, Schema>;
    required?: string[];
    items?: Schema;
    additionalProperties?: boolean | Schema;
    allOf?: Schema[];
    anyOf?: Schema[];
    oneOf?: Schema[];
    minimum?: number;
    maximum?: number;
    exclusiveMinimum?: boolean | number;
    exclusiveMaximum?: boolean | number;
    minLength?: number;
    maxLength?: number;
    pattern?: string;
    minItems?: number;
    maxItems?: number;
    uniqueItems?: boolean;
    description?: string;
    format?: string;
    default?: unknown;
    example?: unknown;
    deprecated?: boolean;
    discriminator?: unknown;
    title?: string;
    readOnly?: boolean;
    writeOnly?: boolean;
    xml?: unknown;
    externalDocs?: unknown;
    /** Properties made optional by `spec/shared/spec-overrides.json`. */
    "x-sdk-relaxed-required"?: string[];
    /** Spec property name -> name Torn actually sends (`wire_name` overrides). */
    "x-sdk-wire-names"?: Record<string, string>;
}
/** Why a validation issue was raised. Only `error` issues fail a tolerant decode. */
export type ValidationIssueKind = "error" | "unknown_enum" | "unknown_property" | "unknown_variant" | "relaxed_required";
export interface ValidationIssue {
    /** JSON path of the offending value, e.g. `$.profile.status.state`. */
    path: string;
    message: string;
    /** Absent means `error`. */
    kind?: ValidationIssueKind;
    /** The offending value (absent for missing properties). */
    value?: unknown;
}
/**
 * `tolerant` (default): unknown enum values, unknown properties and override-relaxed fields are accepted and reported
 * as warnings. `strict`: the same conditions are errors (the SDK's own tests and CI use it).
 */
export type ValidationMode = "tolerant" | "strict";
export interface SchemaValidationOptions {
    /** Torn response unions accept any matching variant. */
    exactOneOf?: boolean;
    /** Optional model fields accept explicit null as well as omission. */
    optionalNullable?: boolean;
    /** Validate additional schema constraints for input parameters. */
    constraints?: boolean;
    /** Defaults to `tolerant`. */
    mode?: ValidationMode;
    /** Receives tolerant-mode warnings (unknown enum values / properties, override-relaxed fields). */
    warnings?: ValidationIssue[];
}
/** Validate without coercion or dropping unknown response fields. Returns errors; tolerant findings go to `options.warnings`. */
export declare function validateSchema(schema: Schema, value: unknown, registry: Record<string, Schema>, options?: SchemaValidationOptions): ValidationIssue[];
/**
 * After a successful decode, expose `wire_name` override properties under both names. The wire name stays the
 * enumerable member, so `JSON.stringify` emits the wire name; the spec name is a non-enumerable getter. Mutates and
 * returns `value`.
 */
export declare function applySchemaAliases<T>(schema: Schema, value: T, registry: Record<string, Schema>): T;
