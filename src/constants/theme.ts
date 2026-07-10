import { Platform, type TextStyle } from 'react-native';

/**
 * Design tokens — the single source of truth for styling.
 * Components consume these; no raw color/size literals in component styles.
 */

// ---------------------------------------------------------------------------
// Colors
// ---------------------------------------------------------------------------

const light = {
  primary: '#E9573F', // warm coral — brand accent / CTAs
  primaryMuted: '#FCE9E4', // tinted backgrounds, selected chips
  onPrimary: '#FFFFFF',

  background: '#FFFFFF',
  surface: '#F5F5F7', // grouped screen background
  card: '#FFFFFF',

  text: '#141416',
  textMuted: '#6B7280',
  textInverse: '#FFFFFF',

  border: '#ECECEF',
  overlay: 'rgba(0, 0, 0, 0.45)',
  skeleton: '#ECECEE',

  // Lavender header wash behind the title/search/filters
  headerBg: '#ECEAFB',

  // Dark "Events at a glance" card
  statsCardBg: '#17181D',
  statsCardText: '#FFFFFF',
  statsCardMuted: '#9CA3AF',
  statsCardDivider: 'rgba(255, 255, 255, 0.12)',

  // Event status (text/number color)
  statusUpcoming: '#16A34A',
  statusLive: '#E8833A',
  statusPast: '#6B7280',
  // Event status badge backgrounds (tints)
  statusUpcomingBg: '#DCFCE7',
  statusLiveBg: '#FCE7D3',
  statusPastBg: '#EEF0F2',

  // Availability progress bar
  progressTrack: '#EAECEF',
  progressFill: '#22C55E',

  // Feedback
  success: '#16A34A',
  warning: '#D97706',
  danger: '#DC2626',
} as const;

// `satisfies` guarantees dark declares the exact same keys as light.
const dark = {
  primary: '#FF7A5C',
  primaryMuted: '#3A211B',
  onPrimary: '#141416',

  background: '#0B0B0C',
  surface: '#0B0B0C',
  card: '#1A1A1E',

  text: '#F5F5F6',
  textMuted: '#9CA3AF',
  textInverse: '#0B0B0C',

  border: '#2A2A2E',
  overlay: 'rgba(0, 0, 0, 0.6)',
  skeleton: '#26262A',

  headerBg: '#17151F',

  statsCardBg: '#111114',
  statsCardText: '#FFFFFF',
  statsCardMuted: '#9CA3AF',
  statsCardDivider: 'rgba(255, 255, 255, 0.12)',

  statusUpcoming: '#4ADE80',
  statusLive: '#FBB36A',
  statusPast: '#9CA3AF',
  statusUpcomingBg: 'rgba(74, 222, 128, 0.16)',
  statusLiveBg: 'rgba(251, 179, 106, 0.16)',
  statusPastBg: 'rgba(156, 163, 175, 0.16)',

  progressTrack: '#2A2A2E',
  progressFill: '#22C55E',

  success: '#4ADE80',
  warning: '#FBBF24',
  danger: '#F87171',
} satisfies Record<keyof typeof light, string>;

export const colors = { light, dark } as const;

export type ColorSchemeName = keyof typeof colors; // 'light' | 'dark'
/** Same key shape for both schemes; values typed as `string` (not literals). */
export type ThemeColors = Record<keyof typeof light, string>;

/**
 * Category (event `type`) label colors. Types are open-ended, so unknown types
 * hash into this palette deterministically (see `getTypeVisual`).
 */
export const categoryPalette = {
  light: ['#E9573F', '#7C3AED', '#2563EB', '#DB2777', '#0D9488', '#D97706'],
  dark: ['#FF7A5C', '#A78BFA', '#60A5FA', '#F472B6', '#2DD4BF', '#FBBF24'],
} as const;

// ---------------------------------------------------------------------------
// Spacing (4pt scale)
// ---------------------------------------------------------------------------

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

// ---------------------------------------------------------------------------
// Radii
// ---------------------------------------------------------------------------

export const radii = {
  sm: 6,
  md: 10,
  lg: 16,
  xl: 24,
  pill: 999,
} as const;

// ---------------------------------------------------------------------------
// Typography
// ---------------------------------------------------------------------------

export const typography = {
  xs: { fontSize: 12, lineHeight: 16 },
  sm: { fontSize: 14, lineHeight: 20 },
  md: { fontSize: 16, lineHeight: 22 },
  lg: { fontSize: 20, lineHeight: 26 },
  xl: { fontSize: 24, lineHeight: 30 },
  xxl: { fontSize: 32, lineHeight: 38 },
} satisfies Record<string, TextStyle>;

export const fontWeights = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} satisfies Record<string, TextStyle['fontWeight']>;

/**
 * Platform-appropriate font families. Uses system fonts (San Francisco on iOS,
 * Roboto on Android) — no custom font bundling. `default` covers other targets.
 */
export const fonts = Platform.select({
  ios: {
    regular: 'System',
    medium: 'System',
    semibold: 'System',
    bold: 'System',
  },
  android: {
    regular: 'sans-serif',
    medium: 'sans-serif-medium',
    semibold: 'sans-serif-medium',
    bold: 'sans-serif',
  },
  default: {
    regular: 'System',
    medium: 'System',
    semibold: 'System',
    bold: 'System',
  },
});

// ---------------------------------------------------------------------------
// Aggregate
// ---------------------------------------------------------------------------

export const theme = {
  colors,
  categoryPalette,
  spacing,
  radii,
  typography,
  fontWeights,
  fonts,
} as const;

export type Theme = typeof theme;
