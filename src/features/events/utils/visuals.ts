import { type ColorSchemeName, categoryPalette } from '@/constants/theme';

import type { EventItem } from '../types';

import { normalize } from './normalize';

/** Stable non-negative hash for deterministic palette/image selection. */
function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

interface TypeMeta {
  emoji: string;
  keyword: string; // image search keyword
  paletteIndex: number;
}

const KNOWN_TYPES: Record<string, TypeMeta> = {
  coffee: { emoji: '☕️', keyword: 'coffee', paletteIndex: 0 },
  dinner: { emoji: '🍝', keyword: 'dinner', paletteIndex: 1 },
  drink: { emoji: '🍸', keyword: 'cocktail', paletteIndex: 2 },
  drinks: { emoji: '🍸', keyword: 'cocktail', paletteIndex: 2 },
  brunch: { emoji: '🥐', keyword: 'brunch', paletteIndex: 3 },
  lunch: { emoji: '🥗', keyword: 'lunch', paletteIndex: 4 },
  breakfast: { emoji: '🍳', keyword: 'breakfast', paletteIndex: 4 },
  party: { emoji: '🎉', keyword: 'party', paletteIndex: 5 },
};

export interface TypeVisual {
  label: string; // Title-cased category label
  emoji: string;
  color: string; // scheme-aware category color
  keyword: string;
}

const titleCase = (value: string): string =>
  value ? value[0].toUpperCase() + value.slice(1).toLowerCase() : '';

/** Resolves the category color/emoji/keyword for an event type (open-ended). */
export function getTypeVisual(type: string, scheme: ColorSchemeName): TypeVisual {
  const key = normalize(type);
  const palette = categoryPalette[scheme];
  const known = KNOWN_TYPES[key];
  const index = known ? known.paletteIndex : hashString(key) % palette.length;
  return {
    label: titleCase(type) || 'Event',
    emoji: known?.emoji ?? '🍽️',
    color: palette[index],
    keyword: known?.keyword ?? 'food',
  };
}

/** No name in the API — derive a display title from type + zone ("Coffee in 11th"). */
export function eventTitle(event: EventItem): string {
  return `${titleCase(event.type) || 'Event'} in ${event.zone.name}`;
}

/** "11th, Paris" */
export function eventLocation(event: EventItem): string {
  return `${event.zone.name}, ${event.zone.city.name}`;
}

/**
 * No image in the API — derive a stable stock photo per event. Picsum is a plain
 * CDN (reliable under bursts, unlike keyword proxies); `seed` pins one image per
 * event so it never changes. `EventImage` shows a branded fallback if it misses.
 */
export function eventImageUrl(event: EventItem, size = 240): string {
  return `https://picsum.photos/seed/${encodeURIComponent(event.id)}/${size}/${size}`;
}
