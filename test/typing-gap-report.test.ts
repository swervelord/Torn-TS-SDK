import { describe, expect, test } from 'bun:test';
import { fileURLToPath } from 'node:url';
import { buildTypingGapReport, classifyTyping, formatTypingGapReport, loadReport, typingClassLabel, specOnlyEscapes } from '../tools/typing-gap.ts';
import { defaultCapabilities } from '../src/capabilities.ts';

describe('Typing coverage report', () => {
  test('classifies every capability selection of the current spec', () => {
    const report = buildTypingGapReport();
    // Every helper with a spec schema returns the generated model; the four multi-endpoint helpers
    // (company.employees, company.profile, market.bazaar, torn.stocks) return manual models.
    expect(report.classCounts()).toEqual({ 'dynamic facade': 4, 'missing schema': 15, 'strict typed': 195 });
    expect(report.total_selections).toBe(214);
    expect(report.typed_helpers).toBe(214);
    expect(report.missingHelpers()).toEqual([]);
    expect(report.unexpectedRawHelpers()).toEqual([]);
    expect(Object.keys(report.resources)).toHaveLength(9);
    expect(report.selections.filter(selection => selection.class === 'dynamic-facade').map(selection => `${selection.resource}.${selection.selection}`)).toEqual(['company.employees', 'company.profile', 'market.bazaar', 'torn.stocks']);
    expect(report.selections.find(selection => selection.resource === 'torn' && selection.selection === 'elimination')!.schema_refs).toContain('#/components/schemas/TornEliminationTeamCaptain');
  });
  test('JSON output preserves public field names and serializes only report data', () => {
    const json = JSON.parse(JSON.stringify(buildTypingGapReport()));
    expect(Object.keys(json)).toEqual(['total_selections', 'typed_helpers', 'resources', 'selections']);
    expect(Object.keys(json.selections[0])).toEqual(['resource', 'selection', 'class', 'helper', 'return_type', 'schema_refs', 'missing_schema_refs', 'notes']);
  });
  test('load_report accepts the package root without reference source tooling', async () => {
    const report = await loadReport(fileURLToPath(new URL('..', import.meta.url)));
    expect(report.classCounts()).toEqual(buildTypingGapReport().classCounts());
  });
  test('classifier preserves all six classification precedence branches', () => {
    const model = { has_extra: false, has_dynamic: false, missing_model: false };
    expect(classifyTyping(undefined, ['schema'], [], model)).toBe('schema-exists-but-not-wired');
    expect(classifyTyping(undefined, [], [], model)).toBe('missing-schema');
    expect(classifyTyping({ return_type: 'RawSelectionBundle' }, [], [], model)).toBe('raw-only');
    expect(classifyTyping({ return_type: 'Typed' }, [], [], model)).toBe('missing-schema');
    expect(classifyTyping({ return_type: 'Typed' }, ['schema'], ['schema'], model)).toBe('missing-schema');
    expect(classifyTyping({ return_type: 'Typed' }, ['schema'], [], { ...model, missing_model: true })).toBe('schema-exists-but-not-wired');
    expect(classifyTyping({ return_type: 'Typed' }, ['schema'], [], { ...model, has_dynamic: true, has_extra: true })).toBe('dynamic-facade');
    expect(classifyTyping({ return_type: 'Typed' }, ['schema'], [], { ...model, has_extra: true })).toBe('typed-with-extra');
    expect(classifyTyping({ return_type: 'Typed' }, ['schema'], [], model)).toBe('strict-typed');
    expect(typingClassLabel('raw-only')).toBe('raw-only');
  });
  test('missing upstream component schemas are diagnosed from current inputs', () => {
    const report = buildTypingGapReport(defaultCapabilities, []);
    expect(report.selections.find(selection => selection.resource === 'user' && selection.selection === 'profile')!.class).toBe('missing-schema');
    expect(report.selections.find(selection => selection.resource === 'user' && selection.selection === 'profile')!.missing_schema_refs.length).toBeGreaterThan(0);
  });
  test('CLI JSON mode runs with Bun alone', async () => {
    const child = Bun.spawn([process.execPath, 'tools/typing-gap-report.ts', '--json'], { cwd: fileURLToPath(new URL('..', import.meta.url)), stdout: 'pipe', stderr: 'pipe' });
    const output = await new Response(child.stdout).text();
    expect(await child.exited).toBe(0);
    expect(JSON.parse(output).total_selections).toBe(214);
  });
  test('the report lists exactly the spec-only escapes, which are exactly the untyped JSON fields of the generated models', async () => {
    const escapes = specOnlyEscapes();
    expect(escapes).toEqual([{ schema: 'UserLog', property: 'data', reason: 'open map' }, { schema: 'UserLog', property: 'params', reason: 'open map' }]);
    const models = await Bun.file(new URL('../src/generated/models.ts', import.meta.url)).text();
    const untyped = models.split(String.fromCharCode(10)).filter(line => line.startsWith('export type ') && line.includes('JsonValue'));
    expect(untyped.map(line => line.split(' ')[2])).toEqual(['UserLog']);
    expect([...untyped[0]!.matchAll(/"(\w+)": Record<string, JsonValue>/g)].map(match => match[1])).toEqual(['data', 'params']);
    const current = formatTypingGapReport(buildTypingGapReport(), { apiVersion: '6.22.0', escapes });
    expect(current).toContain('| `UserLog.data` | open map |');
    expect(current).toContain('- Torn API: 6.22.0');
    expect(formatTypingGapReport(buildTypingGapReport())).toContain('- Torn API: 6.22.0');
  });
});
