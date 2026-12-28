# 02 — Architecture

Status: **Draft v0.1**

## 1. System context

```
┌──────────────────────┐    ┌──────────────────────┐
│ Mobile app           │    │ Admin web            │
│ Expo · RN · TS       │    │ React · Vite · TS    │
└─────────┬────────────┘    └──────────┬───────────┘
          │ HTTPS JSON (REST /api/v1) + WebSocket (chat)
          ▼                            ▼
┌─────────────────────────────────────────────────────┐
│ Backend — Spring Boot 4 · Java 25 · modular monolith│
│ (Spring Modulith verifies module boundaries)        │
└───┬─────────────────┬─────────────────┬─────────────┘
    ▼                 ▼                 ▼
PostgreSQL 16     Private object     External: Expo Push → FCM/APNs,
(Flyway)          storage (S3 API)   email (SMTP/SES), SMS OTP
```

## 2. Backend modules

Each module is a top-level package under `org.oo.app` (working package name). Only the
module's root package is public API; sub-packages are internal. Modules communicate via
public service interfaces or Spring application events.

| Module | Responsibility | Req IDs |
|---|---|---|
| `auth` | Registration, login, tokens, OTP, password reset | AUTH |
| `users` | Account lifecycle, status, eligibility, deletion | ELIG, SAFE-4 |
| `profiles` | Personal info, profile state, review | PROF |
| `churches` | Traditions, dioceses, churches, affiliations | CHURCH |
| `verification` | Representatives, verification requests | VERIF |
| `questionnaire` | Questionnaires, questions, answers, summaries | QUEST, MARR-1 |
| `preferences` | Partner criteria and strengths | MARR-2/3 |
| `discovery` | Candidate selection, daily batches, explanations | DISC |
| `matching` | Interests, matches, unmatch | MATCH |
| `photos` | Upload, processing, moderation state, reveal consent, signed access | PHOTO |
| `messaging` | Messages, real-time delivery | MSG |
| `notifications` | Devices, preferences, push dispatch | NOTIF |
| `safety` | Blocks, reports, moderation actions | SAFE |
| `admin` | Admin-facing APIs and authorization | ADMIN |
| `audit` | Append-only audit log | ADMIN-4 |
| `shared` | Cross-cutting: errors, time, IDs, config (no domain logic) | — |

Key cross-module rule: **`safety` publishes `UserBlocked` events** that `matching`,
`photos`, `messaging` and `discovery` react to. Discovery also queries the block list
directly so a block is enforced even before events are processed.

## 3. Request pipeline

1. TLS termination at load balancer.
2. Rate limiter (Bucket4j) — per IP for anonymous, per user for authenticated.
3. Spring Security: JWT access token validation (resource server).
4. Controller → validated request DTO (Jakarta Validation).
5. Application service (transaction boundary, authorization checks).
6. Repository (JPA / native SQL).
7. Response DTO — entities are **never** serialized.
8. Errors as RFC 7807 `application/problem+json` with stable `code` field.

## 4. Authentication

- Access token: JWT, 15 min, signed with asymmetric key (rotatable `kid`).
- Refresh token: opaque random 256-bit, 30 days, stored as SHA-256 hash, rotated on each use;
  reuse of a rotated token revokes the whole token family.
- Passwords: Argon2id.
- Mobile stores tokens in `expo-secure-store` only.
- Admin: same issuer, `ADMIN`/`MODERATOR` roles, MFA (TOTP) required.

## 5. Photo access

```
upload:  app → POST /photos (intent) → backend returns pre-signed PUT (5 min)
         app → PUT bytes to storage
         storage/app → POST /photos/{id}/complete → backend strips EXIF, resizes, queues moderation
view:    app → GET /matches/{id}/photos → backend checks:
           match ACTIVE ∧ consent(A)=GRANTED ∧ consent(B)=GRANTED ∧ no block ∧ photo APPROVED
         → returns pre-signed GET URLs (5 min) + logs access
```

## 6. Messaging

- Send via `POST /matches/{id}/messages` with `clientMessageId` (idempotent).
- Live delivery via WebSocket (STOMP) topic per user; push notification when offline.
- History via cursor pagination.
- No broker in MVP; single instance or sticky sessions. Revisit with Redis pub/sub when scaling horizontally.

## 7. Mobile architecture

| Concern | Choice |
|---|---|
| Navigation | Expo Router (file-based) |
| Server state | TanStack Query |
| Local state | Zustand |
| Forms | React Hook Form + Zod |
| i18n | i18next + expo-localization; RTL via `I18nManager` + reload |
| API client | Generated from backend OpenAPI |
| Styling | Theme tokens (`src/theme`) + logical properties (`marginStart` etc.) |
| Brand | `src/config/brand.ts` |
| Testing | Jest + React Native Testing Library; Maestro for E2E |

## 8. Environments

| Env | Purpose | Config |
|---|---|---|
| `local` | Developer machine; docker-compose (Postgres, MinIO, Mailpit) | `application-local.yml` |
| `test` | CI; Testcontainers | `application-test.yml` |
| `staging` | Pre-release, production-like | env vars / secret manager |
| `prod` | Production (planned AWS eu-central-1) | env vars / secret manager |

## 9. Decisions

See [adr/](adr/).
