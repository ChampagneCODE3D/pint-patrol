import { create } from 'axios';

const client = create({
  baseURL: 'https://api.openbrewerydb.org/v1',
  timeout: 15000,
});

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
  return response.data;
}

export async function getRandomBrewery() {
  const response = await client.get('/breweries/random');
  return Array.isArray(response.data) ? response.data[0] : response.data;
}
