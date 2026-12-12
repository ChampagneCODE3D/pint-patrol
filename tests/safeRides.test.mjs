import assert from 'node:assert/strict';
import test from 'node:test';
import { safeRidesForBrewery } from '../src/data/safeRides.js';

test('local services match the brewery country, region and city', () => {
  const braddon = { country: 'Australia', state_province: ' ACT ', city: 'Braddon' };
  assert.deepEqual(safeRidesForBrewery(braddon).map((service) => service.name), ['ACT Cabs', 'Limoz: We Drive Your Car']);
  const anderlecht = { country: 'Belgium', state_province: 'Brussels Capital Region', city: 'Anderlecht' };
  assert.deepEqual(safeRidesForBrewery(anderlecht).map((service) => service.name), ['Taxi Official Brussels']);
});

test('unknown or incomplete brewery locations never receive unrelated services', () => {
  assert.deepEqual(safeRidesForBrewery({ country: 'Canada', state_province: 'Alberta', city: 'Calgary' }), []);
  assert.deepEqual(safeRidesForBrewery({ country: 'Australia', state_province: 'ACT', city: 'Sydney' }), []);
  assert.deepEqual(safeRidesForBrewery({ country: 'Australia', state_province: '', city: 'Braddon' }), []);
  assert.deepEqual(safeRidesForBrewery(null), []);
});
