import type { ExpoConfig } from 'expo/config';
import brand from './src/config/brand.json';

const config: ExpoConfig = {
  name: brand.displayName,
  slug: brand.slug,
  scheme: brand.scheme,
  version: '0.1.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'automatic',
  backgroundColor: brand.colors.background,
  ios: {
    bundleIdentifier: brand.bundleIdentifier,
    supportsTablet: false,
  },
  android: {
    package: brand.androidPackage,
    adaptiveIcon: {
      backgroundColor: brand.colors.primary,
      foregroundImage: './assets/android-icon-foreground.png',
      backgroundImage: './assets/android-icon-background.png',
      monochromeImage: './assets/android-icon-monochrome.png',
    },
    predictiveBackGestureEnabled: false,
  },
  web: { favicon: './assets/favicon.png' },
  plugins: [
    'expo-router',
    'expo-secure-store',
    ['expo-localization', { supportsRTL: true, forcesRTL: false, supportedLocales: ['en', 'ar'] }],
  ],
  experiments: { typedRoutes: true },
};

export default config;
