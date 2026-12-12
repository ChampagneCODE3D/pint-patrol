import { selectGeographicResources } from './geographicResources.js';

export const disabilityResources = [
  { id: 'canada-disability', name: 'Government of Canada disability benefits', location: 'Canada', countries: ['canada'], description: 'Official information about disability benefits and related programs. Eligibility and application requirements vary by program.', url: 'https://www.canada.ca/en/services/benefits/disability.html' },
  { id: 'ada-network', name: 'ADA National Network', location: 'United States', countries: ['united states'], description: 'Information, guidance, and training about the Americans with Disabilities Act, with regional centres.', url: 'https://adata.org/' },
  { id: 'scope', name: 'Scope', location: 'England and Wales, United Kingdom', countries: ['england', 'wales', 'united kingdom'], description: 'Disability equality information and support. Check each service area and eligibility; benefit rules differ across the UK.', url: 'https://www.scope.org.uk/' },
  { id: 'pwda', name: 'People with Disability Australia', location: 'Australia', countries: ['australia'], description: 'Disability rights, information, referrals, advocacy, and support. Check service availability and eligibility.', url: 'https://pwd.org.au/' },
  { id: 'ida', name: 'International Disability Alliance', location: 'International', description: 'A global alliance of organisations of persons with disabilities, with rights and inclusion resources and member networks.', url: 'https://www.internationaldisabilityalliance.org/' },
];

export function selectDisabilityResources(filters) {
  return selectGeographicResources(disabilityResources, filters);
}
