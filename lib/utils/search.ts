/**
 * Normalizes a search term so it's accent-insensitive.
 * Matches Postgres `unaccent` for Latin scripts (ō → o, é → e, etc.)
 */
export function normalizeSearchTerm(term: string): string {
  return term
    .normalize('NFD')                  // decompose accents
    .replace(/[\u0300-\u036f]/g, '')   // strip combining marks
    .toLowerCase()
    .trim();
}
