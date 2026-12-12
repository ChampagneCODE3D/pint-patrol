import { create } from 'axios';

const client = create({
  baseURL: 'https://api.openbrewerydb.org/v1',
  timeout: 15000,
});

function removeDuplicateBreweries(breweries) {
  const seen = new Set();
  const text = (value) => typeof value === 'string'
    ? value.normalize('NFKC').trim().toLowerCase().replace(/\s+/g, ' ') : '';
  return breweries.filter((brewery) => {
    if (!brewery.name || !brewery.address_1 || !brewery.city
      || !brewery.state_province || !brewery.country
      || !(brewery.phone || brewery.website_url)) return true;
    const name = text(brewery.name).replace(/&/g, ' and ')
      .replace(/[.,'"\u2019()]/g, '').replace(/\bco$/, 'company')
      .replace(/\s+(?:llc|ltd|limited|inc|incorporated|plc)$/, '')
      .replace(/\s+/g, ' ').trim();
    const website = (brewery.website_url ?? '').trim()
      .replace(/^https?:\/\//i, '').replace(/^www\./i, '').replace(/\/$/, '');
    const key = JSON.stringify([
      name,
      ...['address_1', 'address_2', 'address_3', 'city', 'state_province',
        'postal_code', 'country', 'brewery_type']
        .map((field) => text(brewery[field]).replace(/\./g, '')),
      text(brewery.phone).replace(/[()\s.-]/g, ''),
      website,
    ]);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export async function getMeta() {
  const response = await client.get('/breweries/meta');
  return response.data;
}

export async function getBreweries(filters = {}) {
  const params = {
    per_page: 200,
    page: 1,
  };

  if (filters.country) params.by_country = filters.country;
  if (filters.state) params.by_state = filters.state;
  if (filters.city) params.by_city = filters.city;

  const response = await client.get('/breweries', { params });
  return removeDuplicateBreweries(response.data);
}

export async function getRandomBrewery() {
  const response = await client.get('/breweries/random');
  return Array.isArray(response.data) ? response.data[0] : response.data;
}
