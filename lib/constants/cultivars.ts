import { getAllCultivars } from './cultivars-data';

// ✅ Derived from the main cultivar database (always in sync, always alphabetical)
export const CULTIVARS = [
  ...getAllCultivars().map((c) => ({ value: c.id, label: c.name })),
  { value: 'unknown', label: 'Unknown' },
].sort((a, b) => a.label.localeCompare(b.label, 'en'));

export type CultivarValue = string;
