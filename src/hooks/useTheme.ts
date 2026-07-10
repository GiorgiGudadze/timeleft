import {
  type ColorSchemeName,
  colors,
  fonts,
  fontWeights,
  radii,
  spacing,
  type ThemeColors,
  typography,
} from '@/constants/theme';
import { useThemeStore } from '@/stores/themeStore';

export interface AppTheme {
  scheme: ColorSchemeName;
  colors: ThemeColors;
  spacing: typeof spacing;
  radii: typeof radii;
  typography: typeof typography;
  fontWeights: typeof fontWeights;
  fonts: typeof fonts;
}

/** Returns fully-typed design tokens for the user-selected (persisted) scheme. */
export function useTheme(): AppTheme {
  const scheme = useThemeStore((s) => s.mode);
  return {
    scheme,
    colors: colors[scheme],
    spacing,
    radii,
    typography,
    fontWeights,
    fonts,
  };
}
