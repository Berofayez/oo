/**
 * Design tokens — see docs/05-design-system.md. Components must use these, never raw values.
 */
import { brand } from '@/config/brand';

const light = {
  primary: brand.colors.primary,
  onPrimary: '#FFFFFF',
  background: brand.colors.background,
  surface: '#FFFFFF',
  surfaceMuted: '#FAF8F3',
  /** Decorative only — fails text contrast on background. Use `accentText` for text. */
  accent: brand.colors.accent,
  accentText: '#7A6338',
  textPrimary: '#1C2421',
  textSecondary: '#5B6560',
  border: '#E2DCCD',
  success: '#2F7A4F',
  warning: '#A86A12',
  danger: '#A63A32',
} as const;

export type ColorTokens = { [K in keyof typeof light]: string };

const dark: ColorTokens = {
  primary: '#8DB5A2',
  onPrimary: '#10201A',
  background: '#121A17',
  surface: '#1B2622',
  surfaceMuted: '#22302B',
  accent: '#C9B083',
  accentText: '#D6C29B',
  textPrimary: '#EDE9DF',
  textSecondary: '#A9B2AD',
  border: '#2E3B36',
  success: '#6FC495',
  warning: '#E0A64A',
  danger: '#E5837A',
};

export const colors = { light: light as ColorTokens, dark };

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, '2xl': 32, '3xl': 48 } as const;

export const radius = { sm: 8, md: 12, lg: 20, pill: 999 } as const;

export const fontSize = {
  display: 32,
  h1: 26,
  h2: 21,
  h3: 18,
  body: 16,
  bodySmall: 14,
  caption: 12,
} as const;

/** Arabic script needs more vertical room than Latin at the same size. */
export const lineHeightFactor = { latin: 1.4, arabic: 1.6 } as const;
