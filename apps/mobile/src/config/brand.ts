/**
 * Single source of truth for branding (ADR-0005). Values live in brand.json so that
 * app.config.ts (evaluated by Node at build time) and the app share them.
 *
 * - name: short mark shown in the UI
 * - displayName: store / home-screen name (descriptor still open, OPEN-QUESTIONS Q14)
 * - tagline: working tagline; localized copy lives in i18n under `brand.tagline`
 * - bundleIdentifier / androidPackage: must move to an owned domain before store submission
 *
 * Never hard-code brand values elsewhere.
 */
import brandJson from './brand.json';

export type Brand = {
  readonly name: string;
  readonly displayName: string;
  readonly tagline: string;
  readonly slug: string;
  readonly scheme: string;
  readonly bundleIdentifier: string;
  readonly androidPackage: string;
  readonly colors: { readonly primary: string; readonly background: string; readonly accent: string };
};

export const brand: Brand = Object.freeze(brandJson);
