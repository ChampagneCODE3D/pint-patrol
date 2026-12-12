import regionNames from './regionNames.json';

const countryCodes = {
  Australia: 'AU', Austria: 'AT', Belgium: 'BE', Canada: 'CA',
  England: 'GB', Scotland: 'GB', Finland: 'FI', France: 'FR',
  Germany: 'DE', Ireland: 'IE', 'Isle of Man': 'IM', Italy: 'IT',
  Japan: 'JP', Netherlands: 'NL', 'New Zealand': 'NZ', Poland: 'PL',
  Portugal: 'PT', Singapore: 'SG', 'South Africa': 'ZA',
  'South Korea': 'KR', Sweden: 'SE', Ukraine: 'UA', 'United States': 'US',
};

const englishAliases = {
  AT: {
    Carinthia: '2', 'Lower Austria': '3', 'Upper Austria': '4',
    Styria: '6', Tyrol: '7', Vienna: '9',
  },
  DE: {
    Bavaria: 'BY', Hesse: 'HE', 'Lower Saxony': 'NI',
    'Mecklenburg-Western Pomerania': 'MV', 'North Rhine-Westphalia': 'NW',
    'Rhineland-Palatinate': 'RP', Saxony: 'SN', 'Saxony-Anhalt': 'ST', Thuringia: 'TH',
  },
};

function normalize(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[\s._(),\u2013\u2014-]/g, '');
}

function findRegion(country, value) {
  const countryCode = countryCodes[country];
  const regions = regionNames[countryCode];
  if (!regions || !value) return undefined;
  const raw = value.trim();
  const shortValue = raw.toUpperCase().startsWith(`${countryCode}-`)
    ? raw.slice(countryCode.length + 1) : raw;
  const normalized = normalize(shortValue);
  const match = Object.entries(regions).find(
    ([code, name]) => normalize(code) === normalized || normalize(name) === normalized,
  );
  if (match) return { countryCode, code: match[0], name: match[1] };
  const alias = Object.entries(englishAliases[countryCode] ?? {}).find(
    ([name]) => normalize(name) === normalized,
  );
  return alias ? { countryCode, code: alias[1], name: raw } : undefined;
}

export function formatRegionLabel(country, value) {
  const region = findRegion(country, value);
  return region ? `${region.name} (${region.code})` : value;
}

export function getRegionFlagKey(country, value) {
  const region = findRegion(country, value);
  return region ? `${region.countryCode}-${region.code}` : undefined;
}

export function getRegionInitials(country, value) {
  if (!value) return '';
  const name = findRegion(country, value)?.name ?? value;
  return name.split(/[\s-]+/).filter(Boolean).map((word) => word[0])
    .join('').slice(0, 3).toUpperCase();
}

export function getRegionShortLabel(country, value) {
  const code = findRegion(country, value)?.code;
  return code && /^[A-Z]{2,4}$/.test(code) ? code : getRegionInitials(country, value);
}
