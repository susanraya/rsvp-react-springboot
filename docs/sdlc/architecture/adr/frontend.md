<!-- sdlc:auto:start adr -->
# ADR-0001: Use React 19 for Frontend

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Frontend technology does the project use? Decided in architecture v1.

## Considered Options

- React 19
- Vue
- Svelte

## Decision Outcome

Chosen option: React 19, because Delivers the organiser dashboard and the single public RSVP page as a responsive SPA served from S3/CloudFront; the public page is reached by unguessable token so SSR for SEO adds no value here.

## Consequences

A client-rendered SPA needs an explicit auth flow: it stores the opaque session token and sends it as Authorization: Bearer because cookies do not cross the SPA/API origins.
<!-- sdlc:auto:end adr -->