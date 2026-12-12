import assert from 'node:assert/strict';
import test from 'node:test';
import { selectCommunityResources } from '../src/data/communityResources.js';

test('national and provincial results follow the selected Canadian province', () => {
  const result = selectCommunityResources({ country: ' Canada ', region: 'BC', city: 'Vancouver' });
  assert.deepEqual(result.national.map((item) => item.id), ['pflag-canada']);
  assert.deepEqual(result.local.map((item) => item.id), ['qmunity']);
  assert.ok(result.international.length > 0);
});

test('city-specific services are not presented as local to a different city', () => {
  const calgary = selectCommunityResources({ country: 'Canada', region: 'Alberta', city: 'Calgary' });
  const edmonton = selectCommunityResources({ country: 'Canada', region: 'AB', city: 'Edmonton' });
  assert.ok(calgary.local.some((item) => item.id === 'centre-for-sexuality'));
  assert.deepEqual(edmonton.local.map((item) => item.id), ['skipping-stone']);
});

test('regional codes and UK country aliases match their national coverage', () => {
  assert.deepEqual(selectCommunityResources({ country: 'Australia', region: 'NSW' }).local.map((item) => item.id), ['acon']);
  assert.deepEqual(selectCommunityResources({ country: 'England' }).national.map((item) => item.id), ['stonewall']);
});

test('blank and unsupported countries retain international resources without unrelated local entries', () => {
  for (const country of ['', 'Belgium']) {
    const result = selectCommunityResources({ country, region: 'Alberta' });
    assert.deepEqual(result.national, []);
    assert.deepEqual(result.local, []);
    assert.ok(result.international.length > 0);
  }
});
