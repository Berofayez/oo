# oo backend

Java 25 · Spring Boot 4.2 · Spring Modulith · PostgreSQL 16 · Flyway

## Run locally

```bash
# 1. Start dependencies (from repo root)
cp infra/.env.example infra/.env
docker compose -f infra/docker-compose.yml --env-file infra/.env up -d

# 2. Run the app (profile "local" is the default)
cd backend
./mvnw spring-boot:run
```

Or run without docker-compose. Testcontainers starts Postgres for you:

```bash
./mvnw spring-boot:test-run
```

Try it:

```bash
curl localhost:8080/actuator/health
curl localhost:8080/api/v1/meta
curl -H 'Accept-Language: ar' localhost:8080/api/v1/traditions
open http://localhost:8080/swagger-ui.html     # API docs (disabled in prod)
```

## Test

```bash
./mvnw verify      # unit + module boundary + integration tests (Docker required)
```

## Structure

```
org.oo.app
├── shared/        open module: config, web (errors, locale), security
└── churches/      public API: TraditionCatalog, TraditionView
    └── internal/  entity, repository, service, controller (module-private)
```

Rules:
- A module's root package is its public API. `internal` is private (verified by `ModularityTests`).
- Entities are never returned from controllers; use response records.
- Schema changes only via new Flyway migrations (`V<n>__description.sql`); never edit an applied one.
- Errors are RFC 7807 `problem+json` with a stable `code` property.
