export function selectGeographicResources(resources, { country = '', region = '', city = '' } = {}) {
  const selectedCountry = country.trim().toLowerCase();
  const selectedRegion = region.trim().toLowerCase();
  const selectedCity = city.trim().toLowerCase();
  const countryMatches = (resource) => resource.countries?.includes(selectedCountry);
  return {
    national: resources.filter((resource) => countryMatches(resource) && !resource.regions),
    local: resources.filter((resource) =>
      countryMatches(resource) && resource.regions &&
      (!selectedRegion || resource.regions.includes(selectedRegion)) &&
      (!resource.cities || !selectedCity || resource.cities.includes(selectedCity))),
    international: resources.filter((resource) => !resource.countries),
  };
}
