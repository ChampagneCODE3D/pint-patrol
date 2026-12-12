const rideServices = [
  {
    name: 'ACT Cabs',
    description: 'Taxi service in Canberra.',
    url: 'https://www.actcabs.com.au/',
    country: 'australia',
    regions: ['act', 'australian capital territory'],
    cities: ['braddon'],
  },
  {
    name: 'Limoz: We Drive Your Car',
    description: 'Chauffeur service that can drive your own car in the ACT.',
    url: 'https://limoz.com.au/we-drive-your-car/',
    country: 'australia',
    regions: ['act', 'australian capital territory'],
    cities: ['braddon'],
  },
  {
    name: 'Taxi Official Brussels',
    description: 'Taxi service listing Anderlecht among its service areas.',
    url: 'https://www.taxiofficial.com/en/taxi-anderlecht/',
    country: 'belgium',
    regions: ['brussels capital region'],
    cities: ['anderlecht'],
  },
];

export function safeRidesForBrewery(brewery) {
  const normalize = (value) => typeof value === 'string' ? value.trim().toLowerCase() : '';
  const country = normalize(brewery?.country);
  const region = normalize(brewery?.state_province);
  const city = normalize(brewery?.city);
  if (!country || !region || !city) return [];
  return rideServices.filter((service) =>
    service.country === country && service.regions.includes(region) && service.cities.includes(city)
  );
}
