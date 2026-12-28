import en from '../locales/en.json';
import ar from '../locales/ar.json';

type Tree = { [key: string]: string | Tree };

function flatten(tree: Tree, prefix = ''): Record<string, string> {
  return Object.entries(tree).reduce<Record<string, string>>((acc, [key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return typeof value === 'string' ? { ...acc, [path]: value } : { ...acc, ...flatten(value, path) };
  }, {});
}

describe('locale files', () => {
  const english = flatten(en);
  const arabic = flatten(ar);

  it('have exactly the same keys in English and Arabic', () => {
    expect(Object.keys(arabic).sort()).toEqual(Object.keys(english).sort());
  });

  it.each(Object.entries({ en: english, ar: arabic }))('%s has no empty strings', (_lang, strings) => {
    for (const [key, value] of Object.entries(strings)) {
      expect({ key, empty: value.trim() === '' }).toEqual({ key, empty: false });
    }
  });
});
