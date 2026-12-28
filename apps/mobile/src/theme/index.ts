import { useColorScheme } from 'react-native';
import { useTranslation } from 'react-i18next';
import { colors, fontSize, lineHeightFactor, radius, spacing, type ColorTokens } from './tokens';
import { isRtlLanguage } from '@/i18n/languages';

export { colors, fontSize, radius, spacing };
export type { ColorTokens };

export type Theme = {
  colors: ColorTokens;
  spacing: typeof spacing;
  radius: typeof radius;
  fontSize: typeof fontSize;
  /** Line height for a given font size in the current script. */
  lineHeight: (size: number) => number;
  isDark: boolean;
};

export function useTheme(): Theme {
  const isDark = useColorScheme() === 'dark';
  const { i18n } = useTranslation();
  const factor = isRtlLanguage(i18n.language) ? lineHeightFactor.arabic : lineHeightFactor.latin;
  return {
    colors: isDark ? colors.dark : colors.light,
    spacing,
    radius,
    fontSize,
    lineHeight: (size) => Math.round(size * factor),
    isDark,
  };
}
