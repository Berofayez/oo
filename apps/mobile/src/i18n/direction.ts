import { I18nManager, Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import * as Updates from 'expo-updates';
import i18n, { LANGUAGE_STORAGE_KEY } from './index';
import { isRtlLanguage, type LanguageCode } from './languages';

export type ChangeLanguageResult = 'applied' | 'reloading' | 'restart-required';

/**
 * Keeps the native layout direction in sync with the current language. Call once at
 * startup: after a reload the saved language and the native direction must agree.
 */
export function syncNativeDirection(language: string): boolean {
  const shouldBeRtl = isRtlLanguage(language);
  if (Platform.OS === 'web' || I18nManager.isRTL === shouldBeRtl) return false;
  I18nManager.allowRTL(shouldBeRtl);
  I18nManager.forceRTL(shouldBeRtl);
  return true;
}

/**
 * Switches language. Text updates immediately; if the layout direction changes, the
 * native layer needs a reload (not possible in Expo Go, so we report restart-required).
 */
export async function changeLanguage(language: LanguageCode): Promise<ChangeLanguageResult> {
  await SecureStore.setItemAsync(LANGUAGE_STORAGE_KEY, language);
  await i18n.changeLanguage(language);

  if (!syncNativeDirection(language)) return 'applied';

  try {
    await Updates.reloadAsync();
    return 'reloading';
  } catch {
    return 'restart-required';
  }
}
