# 01 — Requirements Specification

Status: **Draft v0.1** · Owner: product · Working assumptions: [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md)

## 1. Vision

A modern, elegant, faith-centered marriage platform for single adult Oriental Orthodox
Christians who intend to marry. Users discover compatibility through faith, character,
communication, family values, marriage expectations, and life goals — **before appearance**.

## 2. Product principles

1. Character before appearance.
2. Faith is foundational.
3. Marriage is the intention.
4. Trust without intrusion.
5. Mutual consent at every important step.
6. Respect for each Oriental Orthodox tradition's distinct identity and practice.
7. Privacy and safety by design.

**Non-goal:** claiming an algorithm predicts marital success. No compatibility percentages.

## 3. Users & roles

| Role | Description |
|---|---|
| Member | Adult (≥ configurable min age) of one of the six traditions seeking marriage |
| Church representative | Vetted, admin-invited person who may confirm community membership only |
| Moderator | Reviews reports and photos; sees only content relevant to a case |
| Admin | Manages reps, moderators, configuration |

Traditions: Coptic Orthodox · Syriac Orthodox · Armenian Apostolic · Ethiopian Orthodox
Tewahedo · Eritrean Orthodox Tewahedo · Malankara Orthodox Syrian.

## 4. Functional requirements

IDs are referenced from code, tests, and commits.

### AUTH — Accounts
- **AUTH-1** Register with email + password; password policy ≥ 10 chars, breached-password check.
- **AUTH-2** Verify email via one-time code before profile creation.
- **AUTH-3** Verify phone via SMS OTP (Q7).
- **AUTH-4** Sign in / sign out; sessions revocable per device.
- **AUTH-5** Password reset via email code.
- **AUTH-6** Choose language (English / Arabic) at any time; layout switches to RTL for Arabic.

### ELIG — Eligibility
- **ELIG-1** Collect date of birth; reject if under configured minimum age.
- **ELIG-2** Full date of birth is never shown to other users; only age.

### PROF — Profile
- **PROF-1** Personal info: first name, gender, country, city, education, profession, languages, marital status, children, short introduction.
- **PROF-2** Profile states: Draft → Pending review → Published ⇄ Paused; Hidden by moderation.
- **PROF-3** Onboarding is resumable from the last completed step.
- **PROF-4** User can review the exact view others will see before publishing.

### CHURCH — Faith background
- **CHURCH-1** Select tradition (required) from seeded list.
- **CHURCH-2** Church/parish (from list or free text), diocese, country, city — **private by default**.
- **CHURCH-3** Participation level and community involvement.
- **CHURCH-4** Affiliation never implies verification or endorsement.

### VERIF — Optional community verification
- **VERIF-1** User may request confirmation of community membership from a vetted representative.
- **VERIF-2** Representative confirms only "known member of this community" — never character or suitability.
- **VERIF-3** No confession details, spiritual conversations, or representative contact info collected or shown.
- **VERIF-4** Before requesting, user sees what is collected, who sees it, and retention period.
- **VERIF-5** User may withdraw; records purge after the retention window.

### QUEST — Personality & character questionnaire
- **QUEST-1** Data-driven, versioned questionnaire; content changes without an app release.
- **QUEST-2** Dimensions: emotional maturity, communication, family values, faith & spiritual life, responsibility & character, lifestyle & future.
- **QUEST-3** Question types: single choice, multiple choice, scale, situational, short text reflection.
- **QUEST-4** Any choice answer may include an optional explanation.
- **QUEST-5** No forced disclosure of trauma, medical, or deeply private information; every sensitive question is optional.
- **QUEST-6** Per-answer visibility: discovery / matches only / private.
- **QUEST-7** Generated personality summary which the user reviews and edits before it is shown.
- **QUEST-8** Wording may vary per tradition where practices differ.

### MARR — Marriage expectations & partner criteria
- **MARR-1** Intention, timeline, children, family involvement, career, household, finances, relocation, religious expectations, lifestyle, boundaries.
- **MARR-2** Each partner criterion has a strength: **Essential**, **Strong**, **Flexible**.
- **MARR-3** Essential criteria are mutual hard filters; never averaged into a score.

### PHOTO — Photos & consent
- **PHOTO-1** Profile can be published with no photos.
- **PHOTO-2** Photos stored privately; moderation before visibility.
- **PHOTO-3** Reveal is per match and symmetric: visible only when **both** users have granted consent (Q6).
- **PHOTO-4** A single approval never exposes either user's photos.
- **PHOTO-5** Either user may revoke at any time; access stops immediately.
- **PHOTO-6** Access via short-lived signed URLs only; metadata (EXIF/GPS) stripped.

### DISC — Discovery
- **DISC-1** Daily curated batch of personality-focused profiles (no photos).
- **DISC-2** Only candidates passing **both** users' Essential criteria are shown.
- **DISC-3** Actions: pass, express interest, view compatibility details.
- **DISC-4** Compatibility details list shared values, similar expectations, and differences worth discussing.

### MATCH — Matching
- **MATCH-1** A match is created only on mutual interest.
- **MATCH-2** Unmatch at any time; ends conversation and photo access.

### MSG — Messaging
- **MSG-1** Text messaging between matched users only.
- **MSG-2** Conversation starters derived from shared answers.
- **MSG-3** Timestamps; read status only if both opt in (Q8).
- **MSG-4** Block, report, unmatch reachable from every conversation.

### NOTIF — Notifications
- **NOTIF-1** Push for new match, new message, reveal request / decision.
- **NOTIF-2** Per-type notification settings. Push content never includes message text by default.

### SAFE — Safety & privacy
- **SAFE-1** Block: mutual invisibility everywhere, ends match, revokes photo access.
- **SAFE-2** Report with reason categories (incl. scam, harassment, appears underage, impersonation).
- **SAFE-3** Profile visibility controls; pause profile.
- **SAFE-4** Account deletion with 30-day grace, then permanent purge.
- **SAFE-5** Data export (machine-readable).
- **SAFE-6** Rate limiting and abuse prevention on auth, interest, messaging, report endpoints.
- **SAFE-7** Separate explicit consent for religious data processing.
- **SAFE-8** Safety center with guidance and support resources.

### ADMIN — Administration
- **ADMIN-1** Report queue, case view, actions (warn, hide photo, suspend, ban, restore).
- **ADMIN-2** Photo moderation queue.
- **ADMIN-3** Church representative invitation and revocation.
- **ADMIN-4** All admin access to private data is audit-logged; admins require MFA.

### BRAND — Branding
- **BRAND-1** Name, tagline, logo, colors in a single config per app; no hard-coded brand strings.

## 5. Non-functional requirements

| ID | Requirement |
|---|---|
| NFR-SEC-1 | OWASP ASVS L2 as baseline; TLS everywhere; secrets via environment/secret manager |
| NFR-SEC-2 | Passwords hashed with Argon2id; refresh tokens stored hashed with rotation and reuse detection |
| NFR-PRIV-1 | GDPR-ready (religion is Art. 9 special category data); DPIA before beta |
| NFR-PRIV-2 | Data minimization; logs never contain PII or message bodies |
| NFR-I18N-1 | All user-facing strings externalized; full RTL support; new languages addable without code changes |
| NFR-A11Y-1 | WCAG 2.1 AA contrast; screen reader labels; dynamic type |
| NFR-PERF-1 | p95 API latency < 300 ms at beta load |
| NFR-REL-1 | Daily DB backups, point-in-time recovery in production |
| NFR-TEST-1 | CI runs unit, integration and API tests on every push |
| NFR-MAINT-1 | Modular monolith with enforced module boundaries |

## 6. MVP scope

**In:** AUTH 1–6, ELIG, PROF, CHURCH, QUEST, MARR, PHOTO, DISC, MATCH, MSG, NOTIF, SAFE, ADMIN, BRAND; English + Arabic.
**Data model only (feature may slip to v1.1):** VERIF.
**Out:** social login, ID/selfie verification, voice/video, media messages, AI summaries,
additional languages, family/guardian participation, paid features.

## 7. Roadmap

Vertical slices (backend + mobile + tests per feature). Estimates for one developer.

| Phase | Scope | Estimate |
|---|---|---|
| 1. Foundation | Docs, repo, CI, local infra, backend & mobile skeletons, schema v1 | 2–3 wks |
| 2. Auth + Onboarding | AUTH, ELIG, PROF, CHURCH, design-system components | 4–5 wks |
| 3. Questionnaire + Preferences | QUEST, MARR, seeded EN/AR content (community-reviewed) | 3–4 wks |
| 4. Discovery + Matching | DISC, MATCH | 3 wks |
| 5. Photos, Messaging, Safety | PHOTO, MSG, NOTIF, SAFE | 4–5 wks |
| 6. Admin + Compliance | ADMIN, VERIF, export/deletion, privacy policy, DPIA | 3 wks |
| 7. Hardening + Beta | Security review, E2E tests, store submission, private beta | 3–4 wks |
