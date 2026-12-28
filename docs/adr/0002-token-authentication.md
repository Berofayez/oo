# ADR-0002: Short-lived JWT access tokens + rotating refresh tokens

- Status: Accepted
- Date: 2026-12-28

## Context
Mobile clients need long sessions; safety features (ban, suspected compromise, "sign out
all devices") require revocation. Pure JWT sessions cannot be revoked.

## Decision
- 15-minute JWT access tokens, verified statelessly.
- 30-day opaque refresh tokens, stored hashed, rotated on every use, grouped into families;
  reuse of an already-rotated token revokes the family.
- Built in-house on Spring Security (no external identity provider for MVP).

## Consequences
- + Revocation within ≤ 15 minutes; immediate for refresh.
- + No third-party identity vendor holds user data.
- − We own the security-critical code: covered by dedicated tests and security review in Phase 7.
- Alternative considered: Keycloak — rejected for MVP due to operational weight.
