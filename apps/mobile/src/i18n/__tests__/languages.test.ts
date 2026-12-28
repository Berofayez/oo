import { isRtlLanguage, isSupportedLanguage, pickLanguage } from '../languages';

describe('languages', () => {
  it('recognises supported languages only', () => {
    expect(isSupportedLanguage('en')).toBe(true);
    expect(isSupportedLanguage('ar')).toBe(true);
    expect(isSupportedLanguage('fr')).toBe(false);
    expect(isSupportedLanguage(null)).toBe(false);
    expect(isSupportedLanguage('constructor')).toBe(false);
  });

  it('marks Arabic as right-to-left', () => {
    expect(isRtlLanguage('ar')).toBe(true);
    expect(isRtlLanguage('en')).toBe(false);
  });

  it('picks the first supported device language', () => {
    expect(pickLanguage(['fr', 'ar', 'en'])).toBe('ar');
  });

  it('falls back to English when nothing is supported', () => {
    expect(pickLanguage(['fr', null, 'am'])).toBe('en');
    expect(pickLanguage([])).toBe('en');
  });
});
