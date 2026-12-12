import { selectGeographicResources } from './geographicResources.js';

export const communityResources = [
  { id: 'pflag-canada', name: 'pflag Canada', location: 'Canada', countries: ['canada'], description: 'Peer support, education, and community connections for 2SLGBTQIA+ people and their families.', url: 'https://pflagcanada.ca/' },
  { id: 'pflag-us', name: 'PFLAG', location: 'United States', countries: ['united states'], description: 'Support, education, advocacy, and a network of local chapters across the United States.', url: 'https://pflag.org/' },
  { id: 'stonewall', name: 'Stonewall', location: 'United Kingdom', countries: ['united kingdom', 'england', 'scotland', 'wales', 'northern ireland'], description: 'LGBTQ+ equality information, campaigns, and community resources.', url: 'https://stonewall.org.uk/' },
  { id: 'qlife', name: 'QLife', location: 'Australia', countries: ['australia'], description: 'LGBTQ+ peer support and referrals. Check the website for current availability.', url: 'https://qlife.org.au/' },
  { id: 'skipping-stone', name: 'Skipping Stone', location: 'Alberta, Canada', countries: ['canada'], regions: ['alberta', 'ab'], description: 'Alberta-based support and community programs for Two-Spirit, trans, and gender-diverse people and families.', url: 'https://www.skippingstone.ca/' },
  { id: 'qmunity', name: 'QMUNITY', location: 'British Columbia, Canada (Vancouver-based)', countries: ['canada'], regions: ['british columbia', 'bc'], description: 'Community connections and programs for queer, trans, and Two-Spirit people.', url: 'https://www.qmunity.ca/' },
  { id: 'rainbow-health-ontario', name: 'Rainbow Health Ontario', location: 'Ontario, Canada', countries: ['canada'], regions: ['ontario', 'on'], description: 'Affirming health-information resources and provider education; not an emergency-care service.', url: 'https://www.rainbowhealthontario.ca/' },
  { id: 'centre-for-sexuality', name: 'Centre for Sexuality', location: 'Calgary, Alberta, Canada', countries: ['canada'], regions: ['alberta', 'ab'], cities: ['calgary'], description: 'Calgary-based education, counselling, and community programs. Check individual program eligibility.', url: 'https://www.centreforsexuality.ca/' },
  { id: 'acon', name: 'ACON', location: 'New South Wales, Australia', countries: ['australia'], regions: ['new south wales', 'nsw'], description: 'LGBTQ+ community health, inclusion, and support resources in New South Wales.', url: 'https://www.acon.org.au/' },
  { id: 'ilga', name: 'ILGA World', location: 'International', description: 'A worldwide LGBTI human-rights network. Its member organisations can help identify further regional resources.', url: 'https://ilga.org/' },
  { id: 'aven', name: 'AVEN', location: 'International / online', description: 'The Asexual Visibility and Education Network: community discussions and information about asexuality.', url: 'https://www.asexuality.org/' },
  { id: 'aurea', name: 'AUREA', location: 'International / online', description: 'The Aromantic-spectrum Union for Recognition, Education, and Advocacy: aromantic community information and resources.', url: 'https://www.aromanticism.org/' },
];

export function selectCommunityResources(filters) {
  return selectGeographicResources(communityResources, filters);
}
