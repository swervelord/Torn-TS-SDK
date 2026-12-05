/** The README's version numbers and headline counts are checked against the package and the generated inventory. */
import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { operationIds, specificationVersion } from '../src/generated/operation-data.ts';
import { operation, requiredAccess } from '../src/access.ts';
import { SDK_VERSION } from '../src/config.ts';

const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
const changelog = readFileSync(new URL('../CHANGELOG.md', import.meta.url), 'utf8');

test('README names the supported Torn API version and endpoint count', () => {
  expect(readme).toContain(`**Supports Torn API v2 ${specificationVersion}** (all ${operationIds.length} endpoints)`);
});

test('README install commands and CHANGELOG use the package version', () => {
  expect(readme).toContain(`npm install github:swervelord/Torn-TS-SDK#v${SDK_VERSION}`);
  expect(readme).toContain(`bun add github:swervelord/Torn-TS-SDK#v${SDK_VERSION}`);
  expect(readme).toContain(`releases/download/v${SDK_VERSION}/torn-ts-sdk-${SDK_VERSION}.tgz`);
  expect(changelog).toContain(`## ${SDK_VERSION}`);
  expect(changelog).toContain(`Torn API v2 ${specificationVersion}`);
});

test('README access-level examples match the generated access levels', () => {
  expect(operation('getMyAttacks')?.access).toBe('limited');
  expect(requiredAccess('user', ['profile', 'bars', 'log'])).toBe('full');
  expect(requiredAccess('user', ['profile'])).toBe('public');
  expect(requiredAccess('user', ['bars'])).toBe('minimal');
  expect(requiredAccess('user', ['money'])).toBe('limited');
  expect(requiredAccess('faction', ['news'])).toBe('minimal');
});
