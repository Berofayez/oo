# oo mobile

Expo SDK 58 · React Native 0.88 · TypeScript · Expo Router · i18next (EN/AR, RTL)

Requires **Node.js ≥ 22.13**.

## Run

```bash
npm install
npx expo start          # press i (iOS simulator) or a (Android emulator)
```

Switching between English and Arabic flips the layout direction, which needs an app
reload. That works in a development build (`npx expo run:ios` / `run:android`). In Expo Go
the app asks you to restart manually.

## Check

```bash
npm run typecheck
npm test
npx expo-doctor
```

## Structure

```
src/
├── app/          # routes only (Expo Router); _layout.tsx = root navigator
├── components/   # shared UI components (use theme tokens only)
├── config/       # brand.json / brand.ts: the only place brand values live
├── i18n/         # i18next setup, languages, RTL switching, locales/*.json
└── theme/        # design tokens + useTheme()
```

Rules:
- No user-facing string outside `src/i18n/locales/*.json`. EN/AR key parity is enforced by a test.
- Use logical layout properties (`marginStart`, `paddingEnd`, `start`, `end`), never `left`/`right`.
- No brand value outside `src/config/brand.json`.
