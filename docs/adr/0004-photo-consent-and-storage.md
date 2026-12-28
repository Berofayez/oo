# ADR-0004: Symmetric per-match photo consent; private storage with signed URLs

- Status: Accepted
- Date: 2026-12-28

## Decision
- Photos live in a private bucket; keys stored in DB, never URLs.
- Reveal state is per match, one consent row per user. Photos of **both** users are visible
  to each other only when both rows are `GRANTED`, the match is `ACTIVE`, and no block exists.
- Access is checked on every request and served as 5-minute pre-signed GET URLs.
- EXIF/GPS metadata stripped server-side; resized variants generated.
- Android `FLAG_SECURE` on photo screens; iOS screenshot detection notifies the owner.

## Consequences
- + A single approval can never expose anyone.
- + Revocation takes effect within the URL TTL (≤ 5 minutes) and immediately for new requests.
- − Screenshots cannot be fully prevented; communicated honestly to users.
