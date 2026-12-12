export const supportResourcesReviewedOn = '2026-12-12';

export const supportCountries = [
  'Australia', 'Austria', 'Belgium', 'Canada', 'England', 'Finland',
  'France', 'Germany', 'Ireland', 'Isle of Man', 'Italy', 'Japan',
  'Netherlands', 'New Zealand', 'Poland', 'Portugal', 'Scotland',
  'Singapore', 'South Africa', 'South Korea', 'Sweden', 'Ukraine',
  'United States',
];

const ukResources = [
  {
    title: 'NHS alcohol support',
    description: 'Information about treatment, local services, and support for families. Drinkline is available weekdays 9am-8pm and weekends 11am-4pm, UK time.',
    phone: { label: 'Drinkline', display: '0300 123 1110', dial: '+443001231110' },
    url: 'https://www.nhs.uk/live-well/alcohol-advice/alcohol-support/',
  },
];

export const nationalAlcoholResources = {
  Canada: [
    {
      title: 'Health Canada: get help with substance use',
      description: 'Canada-wide, provincial, and territorial services, including alcohol support and peer support for families.',
      url: 'https://www.canada.ca/en/health-canada/services/substance-use/get-help-with-substance-use.html',
    },
  ],
  England: ukResources,
  Scotland: ukResources,
  'United States': [
    {
      title: 'SAMHSA National Helpline',
      description: 'Free, confidential treatment referrals for individuals and families, available 24/7 in English and Spanish. Not an emergency service.',
      phone: { label: 'SAMHSA National Helpline', display: '1-800-662-4357', dial: '+18006624357' },
      url: 'https://www.samhsa.gov/find-help/helplines/national-helpline',
    },
  ],
};

export const internationalAlcoholResources = [
  {
    title: 'SMART Recovery: international meetings',
    description: 'Evidence-based recovery support. Find online and in-person meetings; country and language coverage varies. Peer support does not replace medical care.',
    url: 'https://meetings.smartrecoveryglobal.org/',
  },
  {
    title: 'SMART Recovery Family & Friends',
    description: 'Support for people affected by a loved one\'s addictive behavior, including communication skills, coping strategies, and free support meetings.',
    url: 'https://smartrecovery.org/family',
  },
  {
    title: 'NIAAA: understanding alcohol use disorder',
    description: 'Medical information about alcohol use disorder and evidence-based treatment options.',
    url: 'https://www.niaaa.nih.gov/publications/brochures-and-fact-sheets/understanding-alcohol-use-disorder',
  },
];
