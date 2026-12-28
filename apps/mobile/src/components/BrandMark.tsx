import { StyleSheet, Text, View } from 'react-native';
import { brand } from '@/config/brand';
import { useTheme } from '@/theme';

/**
 * Placeholder brand mark: infinity glyph above the wordmark. Replaced by the
 * interlocking-rings SVG once the logo is designed. Never mirrored in RTL.
 */
export function BrandMark() {
  const { colors, fontSize } = useTheme();
  return (
    <View style={styles.container} accessible accessibilityRole="header" accessibilityLabel={brand.name}>
      <Text style={[styles.symbol, { color: colors.accent }]} importantForAccessibility="no">
        ∞
      </Text>
      <Text style={[styles.wordmark, { color: colors.primary, fontSize: fontSize.display }]}>{brand.name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', direction: 'ltr' },
  symbol: { fontSize: 64, lineHeight: 72 },
  wordmark: { fontWeight: '300', letterSpacing: 4 },
});
