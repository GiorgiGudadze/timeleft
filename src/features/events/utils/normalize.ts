/**
 * Normalize text for accent- and case-insensitive matching:
 * decompose diacritics (e-acute becomes e), strip the combining marks, then
 * lowercase and trim. Uses the Unicode "Diacritic" property so the source
 * stays pure-ASCII (no invisible combining-mark literals in the regex).
 */
export function normalize(input: string): string {
  return input
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();
}
