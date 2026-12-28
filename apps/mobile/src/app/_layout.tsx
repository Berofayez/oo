import '@/i18n';
import { LocaleProvider, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useTranslation } from 'react-i18next';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { syncNativeDirection } from '@/i18n/direction';
import { isRtlLanguage } from '@/i18n/languages';
import i18n from '@/i18n';
import { useTheme } from '@/theme';

// Align native direction with the saved language before the first frame.
syncNativeDirection(i18n.language);

export default function RootLayout() {
  const { i18n: instance } = useTranslation();
  const theme = useTheme();
  const direction = isRtlLanguage(instance.language) ? 'rtl' : 'ltr';

  return (
    <SafeAreaProvider>
      <LocaleProvider direction={direction}>
        <StatusBar style={theme.isDark ? 'light' : 'dark'} />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: theme.colors.background },
          }}
        />
      </LocaleProvider>
    </SafeAreaProvider>
  );
}
