/** Torn key access levels, least to most privileged (`custom` keys are checked by Torn itself). */
export declare const accessLevelOrder: readonly ["public", "minimal", "limited", "full", "custom"];
export type AccessLevel = typeof accessLevelOrder[number];
/** Required key access level per operationId. */
export declare const operationAccessLevels: Readonly<Record<string, AccessLevel>>;
/** Required key access level per resource selection (least restrictive endpoint serving it). */
export declare const selectionAccessLevels: Readonly<Record<string, Readonly<Record<string, AccessLevel>>>>;
/** True when a key of level `have` may call something requiring `need`. Custom keys are never refused client-side. */
export declare function accessLevelSatisfies(have: AccessLevel, need: AccessLevel): boolean;
