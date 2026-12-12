import assert from 'node:assert/strict';
import test from 'node:test';
import { selectDisabilityResources } from '../src/data/disabilityResources.js';

test('Canadian disability resources exclude other countries and retain international resources', () => {
  const groups = selectDisabilityResources({ country: ' Canada ', region: 'Alberta', city: 'Calgary' });
  assert.deepEqual(groups.national.map((item) => item.id), ['canada-disability']);
  assert.deepEqual(groups.international.map((item) => item.id), ['ida']);
  assert.deepEqual(groups.local, []);
});

test('Scope is not presented as a verified Scotland-specific service', () => {
  assert.deepEqual(selectDisabilityResources({ country: 'England' }).national.map((item) => item.id), ['scope']);
  assert.deepEqual(selectDisabilityResources({ country: 'Scotland' }).national, []);
});

test('unsupported and blank countries show international coverage without invented national matches', () => {
  for (const country of ['', 'Belgium']) {
    const groups = selectDisabilityResources({ country });
    assert.deepEqual(groups.national, []);
    assert.deepEqual(groups.international.map((item) => item.id), ['ida']);
  }
});
