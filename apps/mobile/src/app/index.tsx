import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { BrandMark } from '@/components/BrandMark';
import { Button } from '@/components/Button';
import { LanguageSelector } from '@/components/LanguageSelector';
import { useTheme } from '@/theme';

/** Screen 1 — Welcome (docs/04-user-journey.md). Auth flows arrive in Phase 2. */
export default function WelcomeScreen() {
  const { t } = useTranslation();
  const { colors, spacing, fontSize, lineHeight } = useTheme();

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.background, padding: spacing.xl }]}>
      <View style={[styles.hero, { gap: spacing.lg }]}>
        <BrandMark />
        <Text style={{ color: colors.accentText, fontSize: fontSize.bodySmall, letterSpacing: 1 }}>
          {t('brand.tagline')}
        </Text>
        <Text
          accessibilityRole="header"
          style={[styles.center, { color: colors.textPrimary, fontSize: fontSize.h1, lineHeight: lineHeight(fontSize.h1), marginTop: spacing.xl }]}
        >
          {t('welcome.title')}
        </Text>
        <Text style={[styles.center, { color: colors.textSecondary, fontSize: fontSize.body, lineHeight: lineHeight(fontSize.body) }]}>
          {t('welcome.body')}
        </Text>
      </View>

      <View style={{ gap: spacing.md }}>
        <Button label={t('welcome.createAccount')} disabled accessibilityHint={t('welcome.comingSoon')} />
        <Button label={t('welcome.signIn')} variant="ghost" disabled accessibilityHint={t('welcome.comingSoon')} />
        <View style={{ marginTop: spacing.lg }}>
          <LanguageSelector />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'space-between' },
  hero: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  center: { textAlign: 'center' },
});
