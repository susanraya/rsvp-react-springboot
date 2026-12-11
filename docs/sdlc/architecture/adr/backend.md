<!-- sdlc:auto:start adr -->
# ADR-0002: Use Spring Boot 4.1 for Backend

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Backend technology does the project use? Decided in architecture v1.

## Considered Options

- Spring Boot 4.1
- Node/Express
- Django

## Decision Outcome

Chosen option: Spring Boot 4.1, because Hosts the REST API, transactional capacity/duplicate enforcement via JPA and locking, opaque-token sessions, and SendGrid calls through the built-in HTTP client.

## Consequences

A JVM service uses more memory than a scripting runtime, but gives strong transactional guarantees and first-class PostgreSQL support at this small scale.
<!-- sdlc:auto:end adr -->