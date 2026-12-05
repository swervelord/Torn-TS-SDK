import { defaultCapabilities, capabilitiesFromPath, type CapabilitiesDocument } from '../src/capabilities.ts';
import { componentSchemaNames, specificationVersion } from '../src/generated/operation-data.ts';
import { schemas as currentSchemas } from '../src/generated/schema-data.ts';
import type { Schema } from '../src/schema.ts';
import { manualModelMetadata } from '../src/models/manual-metadata.ts';
import { facadeManifest } from '../src/wrapper/manifest.ts';

export type TypingClass = 'strict-typed' | 'typed-with-extra' | 'dynamic-facade' | 'raw-only' | 'missing-schema' | 'schema-exists-but-not-wired';
export const typingClassLabel = (classification: TypingClass): string => classification === 'raw-only' ? 'raw-only' : classification.replaceAll('-', ' ');
export interface SelectionTyping {
  resource: string; selection: string; class: TypingClass;
  helper: string | null; return_type: string | null;
  schema_refs: string[]; missing_schema_refs: string[]; notes: string[];
}
export interface ResourceTypingSummary { total: number; typed_helpers: number; classes: Record<string, number> }
export class TypingGapReport {
  constructor(public total_selections: number, public typed_helpers: number, public resources: Record<string, ResourceTypingSummary>, public selections: SelectionTyping[]) {}
  classCounts(): Record<string, number> {
    const counts: Record<string, number> = {};
    for (const selection of this.selections) { const label = typingClassLabel(selection.class); counts[label] = (counts[label] ?? 0) + 1; }
    return Object.fromEntries(Object.entries(counts).sort(([a], [b]) => a.localeCompare(b)));
  }
  missingHelpers(): SelectionTyping[] { return this.selections.filter(selection => selection.helper === null); }
  unexpectedRawHelpers(): SelectionTyping[] { return this.selections.filter(selection => selection.class === 'raw-only' && selection.helper !== null && !selection.helper.endsWith('_raw')); }
}

type Method = { method: string; selection: string; returnType: string };
type Analysis = { has_extra: boolean; has_dynamic: boolean; missing_model: boolean };
const manualModels: Readonly<Record<string, unknown>> = manualModelMetadata;
export function classifyTyping(helper: { return_type: string } | undefined, schemaRefs: readonly string[], missingSchemaRefs: readonly string[], model: Analysis): TypingClass {
  if (!helper) return schemaRefs.length && !missingSchemaRefs.length ? 'schema-exists-but-not-wired' : 'missing-schema';
  if (helper.return_type === 'RawSelectionBundle') return 'raw-only';
  if (!schemaRefs.length || missingSchemaRefs.length) return 'missing-schema';
  if (model.missing_model) return 'schema-exists-but-not-wired';
  if (model.has_dynamic) return 'dynamic-facade';
  if (model.has_extra) return 'typed-with-extra';
  return 'strict-typed';
}

/**
 * Classifies every capability selection by how its facade helper is typed: generated spec models are strict; manual
 * models (used where the spec gives no schema or several endpoints are merged) are dynamic facades.
 */
export function buildTypingGapReport(capabilities: CapabilitiesDocument = defaultCapabilities, schemaNames: Iterable<string> = componentSchemaNames): TypingGapReport {
  const schemas = new Set(schemaNames);
  const selections: SelectionTyping[] = [];
  const resources: Record<string, ResourceTypingSummary> = {};
  for (const [resource, caps] of Object.entries(capabilities.resources).sort(([a], [b]) => a.localeCompare(b))) {
    const methods = (facadeManifest as unknown as Record<string, { methods: Method[] }>)[resource]?.methods ?? [];
    for (const capability of caps.selections ?? []) {
      const candidates = methods.filter(method => method.selection.toLowerCase() === capability.name.toLowerCase());
      const helper = candidates.find(method => method.method === capability.name) ?? candidates[0];
      const schemaRefs = [...(capability.response_schema_refs ?? [])].sort();
      const missingRefs = schemaRefs.filter(ref => !ref.startsWith('#/components/schemas/') || !schemas.has(ref.slice('#/components/schemas/'.length)));
      const manual = !!helper && Object.hasOwn(manualModels, helper.returnType);
      const known = !!helper && (manual || helper.returnType === 'RawSelectionBundle' || schemas.has(helper.returnType));
      // Manual models keep unknown fields in `extra` and hold open JSON values, so they count as dynamic facades.
      const model: Analysis = { has_extra: manual, has_dynamic: manual, missing_model: !!helper && !known };
      const classification = classifyTyping(helper ? { return_type: helper.returnType } : undefined, schemaRefs, missingRefs, model);
      const notes = [...(capability.notes ?? [])];
      if (model.has_extra) notes.push('manual model preserves unknown fields in extra');
      if (model.has_dynamic) notes.push('manual model contains dynamic JSON or open union fields');
      if (model.missing_model) notes.push('wrapper return type was not found in manual/generated models');
      if (missingRefs.length) notes.push('capability response schema reference is absent from OpenAPI components');
      if (!schemaRefs.length) notes.push('capability selection has no response schema reference');
      const selection: SelectionTyping = { resource, selection: capability.name, class: classification, helper: helper?.method ?? null, return_type: helper?.returnType ?? null, schema_refs: schemaRefs, missing_schema_refs: missingRefs, notes };
      selections.push(selection);
      const summary = resources[resource] ??= { total: 0, typed_helpers: 0, classes: {} };
      summary.total++;
      if (helper) summary.typed_helpers++;
      const label = typingClassLabel(classification); summary.classes[label] = (summary.classes[label] ?? 0) + 1;
    }
  }
  selections.sort((a, b) => `${a.resource}.${a.selection}`.localeCompare(`${b.resource}.${b.selection}`));
  for (const summary of Object.values(resources)) summary.classes = Object.fromEntries(Object.entries(summary.classes).sort(([a], [b]) => a.localeCompare(b)));
  return new TypingGapReport(selections.length, selections.filter(selection => selection.helper !== null).length, resources, selections);
}

export async function loadReport(root?: string): Promise<TypingGapReport> {
  if (!root) return buildTypingGapReport();
  const normalized = root.replace(/[\\/]+$/, '');
  const caps = await capabilitiesFromPath(`${normalized}/spec/capabilities.json`);
  const spec = await Bun.file(`${normalized}/spec/torn-openapi-current.json`).json();
  return buildTypingGapReport(caps, Object.keys(spec.components.schemas));
}

/** A generated model field typed as untyped JSON, allowed only where the spec gives no schema or an open map. */
export interface SpecOnlyEscape { schema: string; property: string; reason: 'no schema' | 'open map' }
const TYPING_KEYWORDS = ['$ref', 'type', 'enum', 'const', 'oneOf', 'anyOf', 'allOf', 'properties', 'items'] as const;
/** Every untyped-JSON field of the generated current models (component schemas, inline objects and allOf branches included). */
export function specOnlyEscapes(registry: Record<string, Schema> = currentSchemas, names: Iterable<string> = componentSchemaNames): SpecOnlyEscape[] {
  const out: SpecOnlyEscape[] = [];
  const visit = (schema: Schema, owner: string, depth: number): void => {
    if (depth > 20) return;
    for (const branch of schema.allOf ?? []) if (!branch.$ref) visit(branch, owner, depth + 1);
    for (const [property, value] of Object.entries(schema.properties ?? {})) {
      const name = `${owner}.${property}`;
      if (!TYPING_KEYWORDS.some(keyword => value[keyword] !== undefined) && typeof value.additionalProperties !== 'object' && value.additionalProperties === undefined) out.push({ schema: owner, property, reason: 'no schema' });
      else if (!value.$ref && !value.properties && value.additionalProperties !== undefined && typeof value.additionalProperties !== 'object' && value.additionalProperties !== false) out.push({ schema: owner, property, reason: 'open map' });
      else if (!value.$ref && value.type === 'object' && !value.properties && value.additionalProperties === undefined) out.push({ schema: owner, property, reason: 'open map' });
      if (!value.$ref) visit(value, name, depth + 1);
    }
  };
  for (const name of names) { const schema = registry[name]; if (schema) visit(schema, name, 0); }
  return out.sort((a, b) => `${a.schema}.${a.property}`.localeCompare(`${b.schema}.${b.property}`));
}
export interface TypingReportFormat {
  /** Torn API version of the report (shown in the header). */
  apiVersion?: string;
  /** Spec-only escapes to list (untyped JSON fields of the generated models). */
  escapes?: readonly SpecOnlyEscape[];
}
export function formatTypingGapReport(report: TypingGapReport, format: TypingReportFormat = { apiVersion: specificationVersion }): string {
  const lines = ['# Typing Gap Report', '', ...(format.apiVersion ? [`- Torn API: ${format.apiVersion}`] : []), `- Typed helper coverage: \`${report.typed_helpers}\` / \`${report.total_selections}\` capability selections`, '- Payload classification:'];
  for (const [label, count] of Object.entries(report.classCounts())) lines.push(`  - \`${label}\`: ${count}`);
  lines.push('', '## Resource Summary', '', '| Resource | Typed Helpers | Total | Classes |', '| --- | ---: | ---: | --- |');
  for (const [resource, summary] of Object.entries(report.resources)) lines.push(`| \`${resource}\` | ${summary.typed_helpers} | ${summary.total} | ${Object.entries(summary.classes).map(([label, count]) => `${label}: ${count}`).join(', ')} |`);
  lines.push('', '## Selection Detail', '', '| Selection | Class | Helper | Return Type | Schema Refs | Notes |', '| --- | --- | --- | --- | --- | --- |');
  for (const selection of report.selections) lines.push(`| \`${selection.resource}.${selection.selection}\` | ${typingClassLabel(selection.class)} | \`${selection.helper ?? '-'}\` | \`${selection.return_type ?? '-'}\` | ${selection.schema_refs.join('<br>') || '-'} | ${selection.notes.join('<br>') || '-'} |`);
  if (format.escapes) {
    lines.push('', '## Spec-only escapes', '', 'Generated model fields typed as untyped JSON because the spec gives them no schema or documents an open map.', '', '| Field | Reason |', '| --- | --- |');
    for (const escape of format.escapes) lines.push(`| \`${escape.schema}.${escape.property}\` | ${escape.reason} |`);
    if (!format.escapes.length) lines.push('| - | none |');
  }
  return lines.join('\n') + '\n';
}
