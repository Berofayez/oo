# oo

> Working brand. **oo** = Oriental Orthodox · two lives joined · ∞ lifelong commitment.
> Name, tagline, and logo are configurable and not final (see [docs/OPEN-QUESTIONS.md](docs/OPEN-QUESTIONS.md)).

A faith-centered marriage platform for single adult Oriental Orthodox Christians
(Coptic, Syriac, Armenian Apostolic, Ethiopian Tewahedo, Eritrean Tewahedo, Malankara).

**Core idea: understand the person before seeing their appearance.**

## Repository layout

```
oo/
├── apps/
│   ├── mobile/        # React Native + Expo + TypeScript (iOS & Android)
│   └── admin/         # Web admin dashboard (planned, Phase 6)
├── backend/           # Java 21 + Spring Boot modular monolith
├── infra/             # docker-compose for local dev, deployment configs
└── docs/              # Requirements, design, ADRs, progress tracking
```

## Development lifecycle

We follow a standard SDLC, one small reviewed commit at a time:

| Stage | Artifacts |
|---|---|
| 1. Requirements | [docs/01-requirements.md](docs/01-requirements.md) |
| 2. Design | [docs/02-architecture.md](docs/02-architecture.md), [docs/03-data-model.md](docs/03-data-model.md), [docs/04-user-journey.md](docs/04-user-journey.md), [docs/05-design-system.md](docs/05-design-system.md), [docs/06-privacy-safety.md](docs/06-privacy-safety.md), [docs/adr/](docs/adr/) |
| 3. Implementation | `backend/`, `apps/` |
| 4. Testing | Unit, integration (Testcontainers), API, UI tests, CI |
| 5. Deployment | Docker, environment configs |
| 6. Maintenance | [docs/PROGRESS.md](docs/PROGRESS.md), issues |

## Status

See [docs/PROGRESS.md](docs/PROGRESS.md).
