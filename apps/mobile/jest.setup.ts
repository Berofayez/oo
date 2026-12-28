// In-memory stand-ins for native modules that are not available under Jest.
// Jest only allows mock factories to reference variables prefixed with `mock`.
const mockStore = new Map<string, string>();

jest.mock('expo-secure-store', () => ({
  getItem: (key: string) => mockStore.get(key) ?? null,
  setItem: (key: string, value: string) => void mockStore.set(key, value),
  getItemAsync: async (key: string) => mockStore.get(key) ?? null,
  setItemAsync: async (key: string, value: string) => void mockStore.set(key, value),
  deleteItemAsync: async (key: string) => void mockStore.delete(key),
}));

jest.mock('expo-updates', () => ({
  reloadAsync: jest.fn(async () => {
    throw new Error('reload unavailable in tests');
  }),
}));

jest.mock('expo-localization', () => ({
  getLocales: () => [{ languageCode: 'en', languageTag: 'en-US', textDirection: 'ltr' }],
}));
