# ADR-0005: Configurable branding

- Status: Accepted
- Date: 2026-12-28

## Decision
Working name **oo** (Oriental Orthodox; two joined lives; ∞ lifelong commitment), logo
concept: interlocking rings forming an infinity shape. All brand values live in:
- Mobile: `apps/mobile/src/config/brand.ts`
- Backend: `oo.brand.*` properties (emails, notifications)
- Admin: `apps/admin/src/config/brand.ts` (later)

Backend Java package is `org.oo.app`, an internal identifier that does not appear in the UI.

## Consequences
Renaming requires editing configuration and assets only, plus store listings.
