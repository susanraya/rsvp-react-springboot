<!-- sdlc:auto:start adr -->
# ADR-0004: Use AWS for Cloud

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Cloud technology does the project use? Decided in architecture v1.

## Considered Options

- AWS
- Azure
- GCP

## Decision Outcome

Chosen option: AWS, because Provides compute, managed PostgreSQL (RDS) with encryption at rest, and HTTPS egress to SendGrid in one place, cheap at hundreds of organisers with room to grow.

## Consequences

Managed services carry a baseline cost, but remove database and TLS operations at this scale.
<!-- sdlc:auto:end adr -->