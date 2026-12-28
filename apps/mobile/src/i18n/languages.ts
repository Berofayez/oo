/**
 * Supported languages. Adding a language = add an entry here + a locale JSON file.
 */
export const LANGUAGES = {
  en: { nativeName: 'English', direction: 'ltr' },
  ar: { nativeName: 'العربية', direction: 'rtl' },
} as const;

export type LanguageCode = keyof typeof LANGUAGES;

export const DEFAULT_LANGUAGE: LanguageCode = 'en';

export function isSupportedLanguage(code: string | null | undefined): code is LanguageCode {
  return !!code && Object.prototype.hasOwnProperty.call(LANGUAGES, code);
}

export function isRtlLanguage(code: string | null | undefined): boolean {
  return isSupportedLanguage(code) && LANGUAGES[code].direction === 'rtl';
}

/** First supported language from the device's preference list, else the default. */
export function pickLanguage(preferred: readonly (string | null | undefined)[]): LanguageCode {
  return preferred.find(isSupportedLanguage) ?? DEFAULT_LANGUAGE;
}
