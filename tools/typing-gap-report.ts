import { formatTypingGapReport, loadReport, specOnlyEscapes } from './typing-gap.ts';
import { specificationVersion } from '../src/generated/operation-data.ts';

const args = process.argv.slice(2);
const rootIndex = args.indexOf('--root');
if (rootIndex !== -1 && !args[rootIndex + 1]) throw new Error('--root requires a directory');
const report = await loadReport(rootIndex === -1 ? undefined : args[rootIndex + 1]);
// The current report lists the spec-only escapes; `--root` reports on another checkout without them.
const escapes = rootIndex === -1 ? specOnlyEscapes() : undefined;
console.log(args.includes('--json') ? JSON.stringify({ ...report, ...(escapes ? { spec_only_escapes: escapes } : {}) }, null, 2) : formatTypingGapReport(report, { apiVersion: rootIndex === -1 ? specificationVersion : 'from --root', ...(escapes ? { escapes } : {}) }).trimEnd());
