# 03 — Data Model

Status: **Draft v0.1** · PostgreSQL 16 · migrations via Flyway (`backend/src/main/resources/db/migration`)

Conventions: UUID primary keys (`uuid`, generated in app as UUIDv7), `created_at` /
`updated_at` `timestamptz` on every table, enums stored as `text` + `CHECK` constraint
(easier to evolve than PG enums), i18n text as `jsonb` `{"en": "...", "ar": "..."}`.

## Entity relationship overview

```mermaid
erDiagram
  users ||--|| profiles : has
  users ||--o{ refresh_tokens : has
  users ||--o{ consents : gives
  users ||--o{ church_affiliations : has
  traditions ||--o{ churches : contains
  traditions ||--o{ dioceses : contains
  dioceses ||--o{ churches : contains
  churches ||--o{ church_affiliations : referenced_by
  churches ||--o{ church_representatives : has
  church_affiliations ||--o{ verification_requests : subject_of
  church_representatives ||--o{ verification_requests : decides
  questionnaires ||--o{ question_sections : has
  question_sections ||--o{ questions : has
  questions ||--o{ question_options : has
  questions ||--o{ answers : answered_by
  users ||--o{ answers : gives
  users ||--o{ partner_criteria : sets
  users ||--o{ interests : sends
  users ||--o{ matches : participates
  matches ||--o{ photo_reveal_consents : has
  matches ||--o{ messages : contains
  users ||--o{ photos : owns
  users ||--o{ blocks : creates
  users ||--o{ reports : files
  reports ||--o{ moderation_actions : results_in
```

## Tables

### Identity & auth (`auth`, `users`)

**users**
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| email | citext UNIQUE NOT NULL | |
| email_verified_at | timestamptz | |
| phone_e164 | text UNIQUE | nullable until verified |
| phone_verified_at | timestamptz | |
| password_hash | text NOT NULL | Argon2id |
| date_of_birth | date | **never exposed via public API** |
| status | text | `PENDING`, `ACTIVE`, `SUSPENDED`, `BANNED`, `DELETION_REQUESTED`, `DELETED` |
| role | text | `USER`, `MODERATOR`, `ADMIN`, `CHURCH_REP` |
| locale | text | `en`, `ar` |
| last_active_at | timestamptz | |
| deletion_scheduled_at | timestamptz | grace-period purge |

**refresh_tokens**: id, user_id FK, token_hash UNIQUE, family_id, device_label, expires_at, rotated_at, revoked_at.

**verification_codes**: id, user_id FK, channel (`EMAIL`/`SMS`), purpose (`VERIFY`/`RESET`), code_hash, attempts, expires_at, consumed_at.

**consents**: id, user_id FK, type (`TERMS`, `PRIVACY`, `RELIGIOUS_DATA`, `PUSH`, `MARKETING`), document_version, granted_at, withdrawn_at.

### Profiles (`profiles`)

**profiles** (PK = user_id)
first_name, gender (`MALE`/`FEMALE`), country_code (ISO-3166), city, education_level,
profession, marital_status (`NEVER_MARRIED`, `DIVORCED`, `WIDOWED`, `ANNULLED`),
has_children bool, children_count smallint, intro (≤ 600 chars),
state (`DRAFT`, `PENDING_REVIEW`, `PUBLISHED`, `PAUSED`, `HIDDEN`), onboarding_step, published_at.

**profile_languages**: PK(user_id, language_code).

**personality_summaries**: user_id PK, questionnaire_version, generated jsonb, user_text, approved_at.

### Churches & verification (`churches`, `verification`)

**traditions** (seeded): id, code UNIQUE (`COPTIC`, `SYRIAC`, `ARMENIAN`, `ETHIOPIAN`, `ERITREAN`, `MALANKARA`), names jsonb.
**dioceses**: id, tradition_id FK, name jsonb, country_code.
**churches**: id, tradition_id FK, diocese_id FK NULL, name, city, country_code, status (`USER_SUBMITTED`, `APPROVED`, `REJECTED`).

**church_affiliations**: id, user_id FK, tradition_id FK NOT NULL, church_id FK NULL,
church_name_text NULL, city, country_code, participation_level
(`WEEKLY_OR_MORE`, `MONTHLY`, `MAJOR_FEASTS`, `RARELY`), involvement_text, is_primary.
Constraint: partial unique index `(user_id) WHERE is_primary`.
Visibility: only `tradition_id` and `participation_level` may appear in discovery.

**church_representatives**: id, user_id FK UNIQUE, church_id FK, title, status
(`INVITED`, `ACTIVE`, `REVOKED`), vetted_by FK users, vetted_at.

**verification_requests**: id, user_id FK, affiliation_id FK, representative_id FK, status
(`REQUESTED`, `CONFIRMED`, `DECLINED`, `EXPIRED`, `WITHDRAWN`), decided_at, expires_at, purge_after.
Constraint: one open request per user (partial unique index on `status = 'REQUESTED'`).

### Questionnaire (`questionnaire`)

**questionnaires**: id, code (`PERSONALITY`, `MARRIAGE`), version int, status (`DRAFT`, `ACTIVE`, `RETIRED`). UNIQUE(code, version).
**question_sections**: id, questionnaire_id FK, dimension, position, titles jsonb.
**questions**: id, section_id FK, key UNIQUE, type (`SINGLE`, `MULTI`, `SCALE`, `SITUATIONAL`, `TEXT`),
required bool, sensitive bool, allows_explanation bool, matchable bool, tradition_code NULL, texts jsonb, position.
**question_options**: id, question_id FK, key, position, texts jsonb. UNIQUE(question_id, key).
**answers**: id, user_id FK, question_id FK, option_keys text[], scale_value smallint, text_value,
explanation, visibility (`DISCOVERY`, `MATCHES`, `PRIVATE`). **UNIQUE(user_id, question_id)**.
Constraint: `sensitive` questions can never be `required` (CHECK).

### Preferences (`preferences`)

**partner_criteria**: id, user_id FK, criterion_key (`AGE_RANGE`, `TRADITION`, `MARITAL_STATUS`,
`HAS_CHILDREN`, `WANTS_CHILDREN`, `RELOCATION`, `COUNTRY`, `LANGUAGE`, …), value jsonb,
strength (`ESSENTIAL`, `STRONG`, `FLEXIBLE`). UNIQUE(user_id, criterion_key).

### Discovery & matching (`discovery`, `matching`)

**discovery_batches**: id, user_id FK, batch_date date, candidate_ids uuid[]. UNIQUE(user_id, batch_date).
**interests**: id, from_user_id FK, to_user_id FK, kind (`INTEREST`, `PASS`), created_at.
UNIQUE(from_user_id, to_user_id), CHECK(from_user_id <> to_user_id).
**matches**: id, user_a_id FK, user_b_id FK, status (`ACTIVE`, `UNMATCHED`, `CLOSED_BY_BLOCK`, `CLOSED_BY_MODERATION`),
ended_by FK NULL, ended_at. **CHECK(user_a_id < user_b_id)**, UNIQUE(user_a_id, user_b_id).

### Photos (`photos`)

**photos**: id, user_id FK, storage_key UNIQUE, position smallint, status
(`UPLOADING`, `PENDING_MODERATION`, `APPROVED`, `REJECTED`), rejection_reason, width, height, deleted_at.
**photo_reveal_consents**: PK(match_id, user_id), state (`REQUESTED`, `GRANTED`, `DECLINED`, `REVOKED`), changed_at.
**photo_access_log**: id, viewer_id, owner_id, photo_id, issued_at.

### Messaging (`messaging`)

**messages**: id, match_id FK, sender_id FK, body (≤ 2000), client_message_id, read_at, deleted_at,
moderation_flag. UNIQUE(sender_id, client_message_id). Index (match_id, created_at DESC).

### Notifications (`notifications`)

**devices**: id, user_id FK, expo_push_token UNIQUE, platform, last_seen_at.
**notification_preferences**: PK(user_id, type), enabled.

### Safety & admin (`safety`, `admin`, `audit`)

**blocks**: PK(blocker_id, blocked_id), created_at. CHECK(blocker_id <> blocked_id).
**reports**: id, reporter_id FK, reported_user_id FK, match_id NULL, message_id NULL, reason
(`SCAM`, `HARASSMENT`, `INAPPROPRIATE_CONTENT`, `FAKE_PROFILE`, `APPEARS_UNDERAGE`, `IMPERSONATION`, `OTHER`),
details, status (`OPEN`, `IN_REVIEW`, `ACTIONED`, `DISMISSED`), assigned_to FK NULL, resolution.
**moderation_actions**: id, moderator_id FK, target_user_id FK, action (`WARN`, `HIDE_PHOTO`, `HIDE_PROFILE`,
`SUSPEND`, `BAN`, `RESTORE`), reason, report_id NULL, expires_at NULL.
**audit_log** (append-only; no UPDATE/DELETE grants): id, actor_id, action, target_type, target_id, metadata jsonb (no PII), created_at.
**data_requests**: id, user_id FK, type (`EXPORT`, `DELETE`), status, requested_at, completed_at.

## Retention (initial proposal)

| Data | Retention |
|---|---|
| Account & profile | Until deletion + 30-day grace |
| Messages | Until either user deletes account (then removed for both after grace) |
| Verification requests | 12 months after decision, then purged |
| Reports & moderation actions | 3 years, reporter/target pseudonymized after account deletion |
| Audit log | 3 years |
| Photo access log | 90 days |
| Verification codes | 24 hours after expiry |
