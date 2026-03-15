export const CULTIVARS = [
  { value: 'yabukita', label: 'Yabukita' },
  { value: 'samidori', label: 'Samidori' },
  { value: 'okumidori', label: 'Okumidori' },
  { value: 'asahi', label: 'Asahi' },
  { value: 'gokou', label: 'Gokō' },
  { value: 'saemidori', label: 'Saemidori' },
  { value: 'asatsuyu', label: 'Asatsuyu' },
  { value: 'kanayamidori', label: 'Kanayamidori' },
  { value: 'ujihikari', label: 'Ujihikari' },
  { value: 'yutakamidori', label: 'Yutakamidori' },
  { value: 'unknown', label: 'Unknown' },
] as const;

export type CultivarValue = typeof CULTIVARS[number]['value'];
