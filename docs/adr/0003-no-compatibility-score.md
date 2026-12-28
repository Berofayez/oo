# ADR-0003: No compatibility percentage; filters + explanations

- Status: Accepted
- Date: 2026-12-28

## Context
The brief forbids implying scientific prediction of marital success and requires that
important incompatibilities not be hidden inside an average.

## Decision
- *Essential* criteria are mutual hard filters (both directions).
- *Strong* criteria influence ranking of the daily batch only.
- Users see a structured explanation: **shared values**, **similar expectations**,
  **differences worth discussing**. No numeric score is shown in the UI or returned by the API.

## Consequences
- + Honest, explainable, aligned with principles.
- − Ranking logic is internal and must be reviewed for fairness.
