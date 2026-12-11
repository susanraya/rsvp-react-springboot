<!-- sdlc:auto:start adr -->
# ADR-0003: Use PostgreSQL 16 for Database

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Database technology does the project use? Decided in architecture v1.

## Considered Options

- PostgreSQL 16
- MySQL
- SQLite

## Decision Outcome

Chosen option: PostgreSQL 16, because A unique (event_id, guest_email) constraint plus a row-locking transaction guarantees no event is oversold and no email RSVPs twice, even under simultaneous submissions.

## Consequences

Relational modelling is deliberate overhead for a handful of tables, but the exact concurrency guarantee the capacity rule needs comes for free.
<!-- sdlc:auto:end adr -->