# 04 — User Journey & Screen Map

Status: **Draft v0.1**

## 1. Journey

```mermaid
flowchart TD
  W[Welcome + language] --> CA[Create account]
  W --> SI[Sign in]
  CA --> VE[Verify email] --> VP[Verify phone] --> AG[Age gate]
  AG -->|under min age| X[Not eligible]
  AG --> S1

  subgraph S1[Stage 1 · Who you are · required to browse]
    OI[Onboarding intro] --> PI[Personal info] --> CH[Church tradition & participation] --> AM[About me]
  end

  S1 --> S2
  subgraph S2[Stage 2 · How you think · required to send interest]
    QI[Questionnaire intro] --> QS[Sections: emotional, communication, family, faith, character, lifestyle] --> RF[Reflections] --> PS[Personality summary review]
  end

  S2 --> S3
  subgraph S3[Stage 3 · What you're looking for · required to publish]
    MI[Marriage intentions] --> FC[Family & children] --> LS[Lifestyle] --> PP[Partner criteria]
  end

  S3 --> PH[Private photos · optional] --> PR[Profile review] --> PUB[Publish]
  PUB --> D[Discover · daily batch]
  D --> PV[Personality profile] --> CD[Compatibility details]
  PV -->|Pass| D
  PV -->|Interest| WAIT{Mutual?}
  WAIT -->|yes| M[It's a match]
  M --> C[Conversation]
  C --> RR[Photo reveal request] --> RA{Other user approves?}
  RA -->|yes| RV[Both see photos · revocable]
  RA -->|no| C
  C --> UM[Unmatch / block / report]
  C --> SX[We're moving forward · close accounts]
```

## 2. Gating

| Capability | Requires |
|---|---|
| Browse discovery | Stage 1 complete + verified email & phone |
| Send interest | Stage 2 complete |
| Appear in others' discovery | Stage 3 complete + profile published |
| Request photo reveal | Active match + at least one approved photo |

Rationale: short path to first value (≈5 min), while ensuring visible profiles are complete.

## 3. Navigation

Bottom tabs: **Discover · Matches · Profile**.
Profile → Settings (privacy, notifications, language, account), Safety center, Verification.
Every conversation header → Safety menu (unmatch, block, report).

## 4. Screen map (vs. brief)

| # | Screen | Route | Brief # |
|---|---|---|---|
| 1 | Welcome | `/(auth)/welcome` | 1 |
| 2 | Create account | `/(auth)/register` | 2 |
| 3 | Verify email | `/(auth)/verify-email` | 2 |
| 4 | Verify phone | `/(auth)/verify-phone` | 2 |
| 5 | Sign in | `/(auth)/sign-in` | 3 |
| 6 | Age gate | `/(onboarding)/age` | 4 |
| 7 | Onboarding intro | `/(onboarding)/intro` | 5 |
| 8 | Personal info | `/(onboarding)/personal` | 6 |
| 9 | Church (tradition + participation, merged) | `/(onboarding)/church` | 7, 8 |
| 10 | About me | `/(onboarding)/about` | 10 |
| 11 | Questionnaire intro | `/(onboarding)/questionnaire` | 12 |
| 12 | Questionnaire section (engine) | `/(onboarding)/questionnaire/[section]` | 13, 14 |
| 13 | Reflections | `/(onboarding)/reflections` | 15 |
| 14 | Personality summary | `/(onboarding)/summary` | 16 |
| 15 | Marriage intentions | `/(onboarding)/marriage` | 17 |
| 16 | Family & children | `/(onboarding)/family` | 18 |
| 17 | Lifestyle | `/(onboarding)/lifestyle` | 19 |
| 18 | Partner criteria | `/(onboarding)/criteria` | 20 |
| 19 | Private photos | `/(onboarding)/photos` | 11 |
| 20 | Profile review | `/(onboarding)/review` | 21 |
| 21 | Discover | `/(tabs)/discover` | 22 |
| 22 | Personality profile | `/profile/[id]` | 23 |
| 23 | Compatibility details | `/profile/[id]/compatibility` | 24 |
| 24 | It's a match | `/match/[id]/new` | 25 |
| 25 | Matches list | `/(tabs)/matches` | — (added) |
| 26 | Conversation | `/match/[id]` | 27 |
| 27 | Photo reveal | `/match/[id]/photos` | 26 |
| 28 | My profile | `/(tabs)/profile` | 28 |
| 29 | Privacy settings | `/settings/privacy` | 29 |
| 30 | Notifications | `/settings/notifications` | 30 |
| 31 | Safety center | `/safety` | 31 |
| 32 | General settings | `/settings` | 32 |
| 33 | Community verification | `/verification` | 9 (moved out of onboarding) |
| 34 | Report flow | `/report/[userId]` | — (added) |
