# 05 — Design System

Status: **Draft v0.1** · Source of truth in code: `apps/mobile/src/theme/`

## 1. Personality
Modern · elegant · trustworthy · mature · warm · faith-centered · international.
Not a church admin tool, not a swipe app. Calm pacing, generous whitespace, few but meaningful accents.

## 2. Brand mark (concept)
Two interlocking monoline rings forming an infinity shape, muted gold on forest green.
Optional: a small, simple point of light at the crossing (faith at the center of the union).
No tradition-specific cross as a brand element.

## 3. Color tokens

| Token | Light | Dark | Use |
|---|---|---|---|
| `primary` | #203C32 | #8DB5A2 | Primary actions, headings |
| `onPrimary` | #FFFFFF | #10201A | Text on primary |
| `background` | #F3EFE5 | #121A17 | App background |
| `surface` | #FFFFFF | #1B2622 | Cards, sheets |
| `surfaceMuted` | #FAF8F3 | #22302B | Inputs, secondary cards |
| `accent` | #B69B68 | #C9B083 | **Decorative only** (rings, dividers, icons) |
| `accentText` | #7A6338 | #D6C29B | Gold-toned text (AA on background) |
| `textPrimary` | #1C2421 | #EDE9DF | Body text |
| `textSecondary` | #5B6560 | #A9B2AD | Secondary text |
| `border` | #E2DCCD | #2E3B36 | Hairlines |
| `success` | #2F7A4F | #6FC495 | |
| `warning` | #A86A12 | #E0A64A | |
| `danger` | #A63A32 | #E5837A | Destructive actions |

Contrast: `primary` on `background` ≈ 10:1. `accent` on `background` ≈ 2.2:1, so it is never used for text.

## 4. Typography

| Role | Latin | Arabic |
|---|---|---|
| Display / headings | Fraunces (serif) | Noto Naskh Arabic |
| Body / UI | IBM Plex Sans | IBM Plex Sans Arabic |

Scale (pt): display 32 · h1 26 · h2 21 · h3 18 · body 16 · bodySmall 14 · caption 12.
Arabic line height +15%. Supports dynamic type.

## 5. Spacing, shape, elevation
- Spacing (4-pt): `xs 4 · sm 8 · md 12 · lg 16 · xl 24 · 2xl 32 · 3xl 48`
- Radius: `sm 8 · md 12 · lg 20 · pill 999`
- Elevation: one soft shadow level for cards; sheets use `lg` radius.

## 6. Layout & RTL
- Use logical properties only (`marginStart`, `paddingEnd`, `start`, `end`).
- Mirror directional icons (back, chevrons) in RTL; never mirror the brand mark or numbers.
- Test every screen in both `en` and `ar`.

## 7. Components (MVP)
Button (primary / secondary / ghost / destructive) · TextField · Select · ChipGroup ·
ScaleInput · QuestionCard · SituationalOptionCard · ExplanationField · ProgressStepper ·
ProfileCard (no photo) · MonogramAvatar (initial on patterned tile) · CompatibilityList
(shared / similar / discuss) · ConsentSheet · Badge · Toast · EmptyState · SafetyMenu.

## 8. Voice & tone
Calm, respectful, adult. "Take your time." not "Swipe now!". Explain *why* before asking
for sensitive information. Never shame a "Pass".
