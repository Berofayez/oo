# ADR-0001: Modular monolith with Spring Modulith

- Status: Accepted
- Date: 2026-12-28

## Context
Small team, MVP stage, strong need for maintainability and clear ownership of sensitive
data (photos, religious data, messages). Microservices would add network, deployment and
consistency overhead without benefit at this scale.

## Decision
One deployable Spring Boot application, organized into domain modules. Spring Modulith
verifies at test time that modules only use each other's public API.

## Consequences
- + Simple deployment, local transactions, easy refactoring.
- + Boundaries are enforced by a test, so they don't erode.
- − Single scaling unit; acceptable until real load data says otherwise.
- Modules can be extracted later along the same boundaries.
