import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { getLocales } from 'expo-localization';
import * as SecureStore from 'expo-secure-store';
import en from './locales/en.json';
import ar from './locales/ar.json';
import { DEFAULT_LANGUAGE, isSupportedLanguage, pickLanguage, type LanguageCode } from './languages';

export const LANGUAGE_STORAGE_KEY = 'oo.language';

export const resources = {
  en: { translation: en },
  ar: { translation: ar },
} as const;

/** Saved user choice wins; otherwise the first supported device language. */
export function resolveInitialLanguage(): LanguageCode {
  let saved: string | null = null;
  try {
    saved = SecureStore.getItem(LANGUAGE_STORAGE_KEY);
  } catch {
    // Storage unavailable (e.g. web); fall through to device language.
  }
  if (isSupportedLanguage(saved)) return saved;
  return pickLanguage(getLocales().map((l) => l.languageCode));
}

if (!i18n.isInitialized) {
  void i18n.use(initReactI18next).init({
    resources,
    lng: resolveInitialLanguage(),
    fallbackLng: DEFAULT_LANGUAGE,
    interpolation: { escapeValue: false }, // React already escapes
    returnNull: false,
  });
}

export default i18n;
