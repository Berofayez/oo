import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { changeLanguage } from '@/i18n/direction';
import { LANGUAGES, type LanguageCode } from '@/i18n/languages';
import { useTheme } from '@/theme';

export function LanguageSelector() {
  const { t, i18n } = useTranslation();
  const { colors, spacing, radius, fontSize } = useTheme();

  const select = async (code: LanguageCode) => {
    if (code === i18n.language) return;
    const result = await changeLanguage(code);
    if (result === 'restart-required') {
      Alert.alert(t('language.restartNotice'));
    }
  };

  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={t('welcome.language')} style={[styles.row, { gap: spacing.sm }]}>
      {(Object.keys(LANGUAGES) as LanguageCode[]).map((code) => {
        const selected = i18n.language === code;
        return (
          <Pressable
            key={code}
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            onPress={() => void select(code)}
            style={{
              paddingVertical: spacing.sm,
              paddingHorizontal: spacing.lg,
              borderRadius: radius.pill,
              borderWidth: 1,
              borderColor: selected ? colors.primary : colors.border,
              backgroundColor: selected ? colors.primary : 'transparent',
            }}
          >
            <Text style={{ color: selected ? colors.onPrimary : colors.textPrimary, fontSize: fontSize.bodySmall }}>
              {LANGUAGES[code].nativeName}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'center' },
});
