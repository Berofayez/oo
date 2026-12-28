# 06 — Privacy & Safety Threat Model

Status: **Draft v0.1** · To be formalized as a DPIA before beta.

## 1. Data classification

| Class | Examples | Who may see |
|---|---|---|
| **Restricted** | Date of birth, phone, email, verification records, church/parish, photos (pre-consent), reports | Owner; moderators only within a case |
| **Matches only** | Answers marked `MATCHES`, photos (post-mutual-consent) | Matched user |
| **Discovery** | First name, age, metro city, country, tradition, participation, intro, summary, `DISCOVERY` answers | Eligible members |
| **Operational** | Audit logs (no PII), metrics | Admins |

## 2. Threats & mitigations

| # | Threat | Mitigation | Req |
|---|---|---|---|
| T1 | Re-identification (name + age + parish + city) | Only tradition public; city at metro level; parish restricted | CHURCH-2 |
| T2 | Photo leak via single approval or URL sharing | Symmetric consent check per request; 5-min signed URLs; access log | PHOTO-3..6 |
| T3 | Stale photo access after revoke/unmatch/block | Every URL issuance re-checks; short TTL | PHOTO-5, SAFE-1 |
| T4 | Location leak via photo EXIF | Server-side metadata stripping | PHOTO-6 |
| T5 | Romance scams / fake profiles | Phone OTP, photo moderation, new-account limits, scam keyword flags, fast report SLA | AUTH-3, SAFE-2, SAFE-6 |
| T6 | Harassment continuing after block | Block enforced in discovery, matching, messaging, photo queries | SAFE-1 |
| T7 | Impersonated church representative | Admin-invite only, offline vetting, audited actions, no rep contact exposed | VERIF, ADMIN-3 |
| T8 | Account takeover | Argon2id, rate limits, refresh token reuse detection, sign out all devices | AUTH-4 |
| T9 | Admin/moderator overreach | Least privilege, case-scoped access, audit log, MFA | ADMIN-4 |
| T10 | DTO over-exposure (DOB, email in API) | Dedicated response DTOs; contract tests assert forbidden fields absent | ELIG-2 |
| T11 | Minors on platform | Age gate, "appears underage" report reason, immediate suspension | ELIG-1, SAFE-2 |
| T12 | Data retained after deletion | Scheduled purge jobs (DB + object storage); retention schedule | SAFE-4 |
| T13 | Religious data processed without valid basis | Explicit separate consent (GDPR Art. 9(2)(a)); withdrawal path | SAFE-7 |
| T14 | Push notification content visible on lock screen | No message text in push by default | NOTIF-2 |
| T15 | PII in logs | Log redaction; message bodies never logged | NFR-PRIV-2 |
| T16 | Screenshots of photos | `FLAG_SECURE` (Android), screenshot notification (iOS); honest disclosure | PHOTO |

## 3. Pre-launch checklist
- [ ] Privacy policy & terms (EN/AR), versioned, consent recorded
- [ ] DPIA completed
- [ ] Retention jobs implemented and tested
- [ ] Penetration test / security review
- [ ] Moderation playbook and response SLA
- [ ] Safety center content reviewed
