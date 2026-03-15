export const ORIGIN_COUNTRIES = [
  { value: 'japan', label: 'Japan' },
  { value: 'china', label: 'China' },
  { value: 'taiwan', label: 'Taiwan' },
  { value: 'south-korea', label: 'South Korea' },
  { value: 'vietnam', label: 'Vietnam' },
  { value: 'other', label: 'Other' },
] as const;

export const JAPANESE_REGIONS = [
  'Uji (Kyoto)',
  'Nishio (Aichi)',
  'Shizuoka',
  'Kagoshima',
  'Mie',
  'Fukuoka',
  'Miyazaki',
  'Saitama',
  'Other',
] as const;

export type OriginCountry = typeof ORIGIN_COUNTRIES[number]['value'];
export type JapaneseRegion = typeof JAPANESE_REGIONS[number];
