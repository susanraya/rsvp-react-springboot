# Architecture

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Overview

### ARCH-SUMMARY · approved · source: architecture:summary

Approved (v1) architecture for a small event RSVP app: React 19 SPA + Spring Boot 4.1 API + PostgreSQL 16 + SendGrid, hosted on AWS. Organisers authenticate with opaque session tokens and manage only their own events; guests RSVP via an unguessable public token without an account.

Stack approved by the product owner. Capacity and duplicate-RSVP-per-email enforcement is done atomically via a PostgreSQL unique constraint inside a transaction so an event is never overbooked or double-booked under simultaneous submissions. Confirmation, change, and cancellation emails are sent via SendGrid. GDPR-style consent is captured at RSVP time and erasure is available on request.

**Related:** ARCH-COMP-WEB, ARCH-COMP-API, ARCH-COMP-DB, ARCH-COMP-EMAIL, ARCH-TECH-FRONTEND, ARCH-TECH-BACKEND, ARCH-TECH-DB, ARCH-TECH-CLOUD

### ARCH-COMP-WEB · approved · source: architecture:components.web

React 19 single-page app serving both the organiser dashboard and the public guest RSVP page.

Organiser side: login, create/edit events, live guest list, CSV export. Public side: RSVP page reached by per-event token, no account needed. Stores the opaque session token client-side and sends it as `Authorization: Bearer <token>` on API calls.

**Related:** ARCH-COMP-API, ARCH-CP-LOGIN

### ARCH-COMP-API · approved · source: architecture:components.api

Spring Boot 4.1 REST API: authentication, owner-scoped event CRUD, transactional capacity/duplicate enforcement, guest-list/CSV export, email triggering, and GDPR erasure.

Implements opaque session-token authentication, enforces event ownership on all organiser-facing routes, performs capacity and duplicate-RSVP checks transactionally, exports guest lists as CSV, dispatches emails via SendGrid, and supports per-guest GDPR erasure.

**Related:** ARCH-COMP-WEB, ARCH-COMP-DB, ARCH-COMP-EMAIL, ARCH-CP-RSVP, ARCH-CP-LOGIN, ARCH-CP-EDIT

### ARCH-COMP-DB · approved · source: architecture:components.db

PostgreSQL 16 persists organisers, sessions, verification/reset tokens, events, and RSVPs.

Enforces a per-event unique email constraint and a capacity-check transaction so no event can be oversold or double-booked by the same guest email.

**Related:** ARCH-COMP-API, ARCH-DATA-MODEL, ARCH-CP-RSVP

### ARCH-COMP-EMAIL · approved · source: architecture:components.email

SendGrid sends all transactional email: organiser verification and password-reset, and guest confirmation, change, and cancellation messages.

Each email includes the relevant action link (verification link, reset link, or RSVP-related link).

**Related:** ARCH-COMP-API, ARCH-CP-RSVP, ARCH-CP-EDIT

### ARCH-CP-RSVP · approved · source: architecture:critical_paths.0

Guest RSVP with capacity and duplicate enforcement: guest submits name, email, consent; the API transactionally checks capacity and uniqueness before committing and emailing confirmation.

Steps: (1) guest submits name, email, consent on public page; (2) API opens a transaction, counts live RSVPs under a row lock on the event to verify it is open and not full; (3) inserts the RSVP, relying on a unique (event_id, lower(guest_email)) constraint to reject duplicates; (4) commits; (5) dispatches a confirmation email. Two simultaneous submissions are serialised so at most max_guests RSVPs succeed.

**Related:** ARCH-COMP-API, ARCH-COMP-DB, ARCH-COMP-EMAIL, ARCH-DATA-MODEL

### ARCH-CP-LOGIN · approved · source: architecture:critical_paths.1

Organiser login with opaque session token: credentials are verified against a BCrypt hash, requiring a verified email, before a session token is issued.

Steps: organiser submits email and password; API loads the organiser, verifies the BCrypt password hash, requires email_verified, creates a session row with a random opaque token and expiry, and returns the token in the response body. The frontend stores it and sends it as a bearer token on subsequent requests.

**Related:** ARCH-COMP-API, ARCH-COMP-WEB, ARCH-DATA-MODEL

### ARCH-CP-EDIT · approved · source: architecture:critical_paths.2

Organiser edits event and notifies guests: ownership and value checks precede save, then all current guests are emailed about the change.

Steps: owner updates event fields; API checks ownership, validates values (lowering max_guests at or below current count marks the event full without removing existing RSVPs), saves, then emails each current guest about the change.

**Related:** ARCH-COMP-API, ARCH-COMP-EMAIL, ARCH-DATA-MODEL

### ARCH-DATA-MODEL · approved · source: architecture:entities

Six-table relational data model covering organisers, sessions, auth tokens, events, and RSVPs.

organisers(id, email, password_hash, email_verified, created_at); sessions(id, organiser_id, token, created_at, expires_at, revoked_at); email_verification_tokens(id, organiser_id, token, expires_at, used_at); password_reset_tokens(id, organiser_id, token, expires_at, used_at); events(id, organiser_id, name, event_date, place, max_guests, public_token, status, created_at); rsvps(id, event_id, guest_name, guest_email, withdrawal_token, consent_given, consent_at, created_at).

**Related:** ARCH-COMP-DB, ARCH-CP-RSVP, ARCH-CP-LOGIN

### ARCH-API-AUTH · approved · source: architecture:endpoints (auth group)

Auth endpoints cover signup, email verification, login/logout, and password reset.

POST /auth/signup - create organiser account, send verification email. POST /auth/verify-email - mark email verified from a link token. POST /auth/resend-verification - resend verification email for an unverified account. POST /auth/login - authenticate, return opaque session token in body. POST /auth/logout - revoke current session token. POST /auth/password-reset/request - send time-limited reset link if email matches an account. POST /auth/password-reset/confirm - set new hashed password and revoke all existing sessions.

**Related:** ARCH-COMP-API, ARCH-CP-LOGIN, ARCH-DATA-MODEL

### ARCH-API-EVENTS · approved · source: architecture:endpoints (organiser events group)

Owner-scoped endpoints for creating, listing, editing, deleting events, and managing guests.

POST /events - create event owned by signed-in organiser with its own public link. GET /events - list only the signed-in organiser's events with current count and maximum. GET /events/{id} - get one owned event with guest list and count. PUT /events/{id} - edit event details and email current guests about the change. DELETE /events/{id} - cancel/delete an owned event and email guests it is cancelled. DELETE /events/{id}/guests/{rsvpId} - remove a single guest, lowering count and freeing a spot. GET /events/{id}/guests/export - download current guest list as CSV for that event only. DELETE /events/{id}/guests/{rsvpId}/data - erase a guest's personal data on request (GDPR right to erasure).

**Related:** ARCH-COMP-API, ARCH-CP-EDIT, ARCH-DATA-MODEL

### ARCH-API-PUBLIC · approved · source: architecture:endpoints (public group)

Unauthenticated public endpoints for viewing event capacity, submitting an RSVP, and withdrawing one.

GET /public/events/{token} - public event details and remaining capacity only; never other guests' data. POST /public/events/{token}/rsvps - record a guest RSVP with consent, enforcing capacity and per-event email uniqueness. POST /public/rsvps/withdraw - withdraw an RSVP via its withdrawal token, freeing a spot.

**Related:** ARCH-COMP-API, ARCH-CP-RSVP, ARCH-DATA-MODEL

### ARCH-DEPLOY-TOPOLOGY · approved · source: architecture:deployment_nodes

Four-node deployment topology on AWS: static SPA host, API service, managed database, and an external SaaS email provider.

SPA Host: React static site on S3 + CloudFront (static assets). API Service: Spring Boot API on Elastic Beanstalk / ECS, running on JVM (Java 21). Database: Amazon RDS for PostgreSQL 16. Email Provider: SendGrid, accessed as a SaaS HTTPS API.

**Related:** ARCH-COMP-WEB, ARCH-COMP-API, ARCH-COMP-DB, ARCH-COMP-EMAIL, ARCH-TECH-CLOUD

### ARCH-TECH-FRONTEND · approved · source: architecture:technology_decisions.frontend

Frontend chosen: React 19, over Vue and Svelte.

Delivers the organiser dashboard and the single public RSVP page as a responsive SPA served from S3/CloudFront. Rationale: the public page is reached by an unguessable token, so SSR for SEO adds no value here.

**Related:** ARCH-COMP-WEB

### ARCH-TECH-BACKEND · approved · source: architecture:technology_decisions.backend

Backend chosen: Spring Boot 4.1, over Node/Express and Django.

Hosts the REST API, transactional capacity/duplicate enforcement via JPA and locking, opaque-token sessions, and SendGrid calls through the built-in HTTP client.

**Related:** ARCH-COMP-API

### ARCH-TECH-DB · approved · source: architecture:technology_decisions.database

Database chosen: PostgreSQL 16, over MySQL and SQLite.

A unique (event_id, guest_email) constraint plus a row-locking transaction guarantees no event is oversold and no email RSVPs twice, even under simultaneous submissions.

**Related:** ARCH-COMP-DB, ARCH-CP-RSVP

### ARCH-TECH-CLOUD · approved · source: architecture:technology_decisions.cloud

Cloud chosen: AWS, over Azure and GCP.

Provides compute, managed PostgreSQL (RDS) with encryption at rest, and HTTPS egress to SendGrid in one place; cheap at hundreds of organisers with room to grow.

**Related:** ARCH-DEPLOY-TOPOLOGY
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start building-blocks -->
## Building Block View

| ID | Name | Technology | Responsibility | Depends on |
|---|---|---|---|---|
| web | Organiser & Guest Web App | React 19 | React SPA serving the organiser dashboard (login, create/edit events, live guest list, CSV export) and the public RSVP page reached by token; stores the session token and sends it as Authorization: Bearer on API calls. | api |
| api | RSVP Backend API | Spring Boot 4.1 | Spring Boot REST API: authentication with opaque session tokens, event CRUD scoped to the owner, transactional capacity and duplicate-RSVP enforcement, guest-list and CSV export, triggering emails, and GDPR erasure. | db, email |
| db | Relational Database | PostgreSQL 16 | Persists organisers, sessions, verification/reset tokens, events, and RSVPs; enforces the per-event unique email constraint and capacity transaction so no event is oversold. | — |
| email | Transactional Email | SendGrid | Sends organiser verification and password-reset emails and guest confirmation, change and cancellation emails, each with the needed link. | — |

```mermaid
graph TD
  c_web["Organiser & Guest Web App"]
  c_api["RSVP Backend API"]
  c_db["Relational Database"]
  c_email["Transactional Email"]
  c_web --> c_api
  c_api --> c_db
  c_api --> c_email
```
<!-- sdlc:auto:end building-blocks -->

<!-- sdlc:auto:start runtime -->
## Runtime View

### Guest RSVP with capacity and duplicate enforcement

A guest submits name, email and consent on the public page. The API opens a transaction, verifies the event is open and not full by counting live RSVPs under a row lock on the event, inserts the RSVP (the unique (event_id, lower(guest_email)) constraint rejects duplicates), commits, then dispatches a confirmation email. Two simultaneous submissions are serialised so only up to max_guests succeed.

- **Components:** web, api, db, email
- **Modules:** PublicRsvpController, RsvpService, EventRepository, RsvpRepository, EmailService
- **Key functions:** createRsvp(publicToken, name, email, consent), lockEventForUpdate(eventId), countLiveRsvps(eventId), insertRsvp(eventId, name, email), sendConfirmationEmail(rsvp)

```mermaid
sequenceDiagram
  participant G as Guest (web)
  participant A as API
  participant D as PostgreSQL
  participant E as SendGrid
  G->>A: POST /public/events/{token}/rsvps
  A->>D: BEGIN and SELECT event FOR UPDATE
  A->>D: count live rsvps
  alt full or cancelled
    A-->>G: 409 event full or unavailable
  else capacity available
    A->>D: INSERT rsvp with unique email constraint
    alt duplicate email
      D-->>A: unique violation
      A-->>G: 409 email already RSVPd
    else inserted
      A->>D: COMMIT
      A->>E: send confirmation with withdrawal link
      A-->>G: 201 confirmed
    end
  end
```

### Organiser login with opaque session token

Organiser submits email and password. The API loads the organiser, verifies the BCrypt hash, requires a verified email, then creates a session row with a random opaque token and expiry and returns the token in the response body. The frontend stores it and sends it as a bearer token.

- **Components:** web, api, db
- **Modules:** AuthController, AuthService, SessionRepository, OrganiserRepository
- **Key functions:** login(email, password), verifyPassword(raw, hash), createSession(organiserId), generateOpaqueToken()

```mermaid
sequenceDiagram
  participant O as Organiser (web)
  participant A as API
  participant D as PostgreSQL
  O->>A: POST /auth/login email and password
  A->>D: load organiser by email
  A->>A: verify BCrypt hash and check email verified
  alt invalid or unverified
    A-->>O: 401 generic error
  else valid
    A->>D: INSERT session token with expiry
    A-->>O: 200 token in body
    O->>O: store token and send Bearer on calls
  end
```

### Organiser edits event and notifies guests

An owner updates event fields. The API checks ownership, validates values (including lowering max_guests at or below current count which marks the event full without removing RSVPs), saves, then emails each current guest about the change.

- **Components:** web, api, db, email
- **Modules:** EventController, EventService, EventRepository, RsvpRepository, EmailService
- **Key functions:** updateEvent(organiserId, eventId, changes), assertOwner(organiserId, eventId), notifyGuestsOfChange(eventId)

```mermaid
sequenceDiagram
  participant O as Organiser (web)
  participant A as API
  participant D as PostgreSQL
  participant E as SendGrid
  O->>A: PUT /events/{id} with Bearer token
  A->>D: load event and assert owner
  alt not owner
    A-->>O: 404 not found
  else owner
    A->>D: validate and UPDATE event
    A->>D: list current guests
    A->>E: email each guest about the change
    A-->>O: 200 updated
  end
```
<!-- sdlc:auto:end runtime -->

<!-- sdlc:auto:start deployment-view -->
## Deployment View

| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| SPA Host | React static site (S3 + CloudFront) | Static assets | CDN edge | dev |
| API Service | Spring Boot API (Elastic Beanstalk / ECS) | JVM (Java 21) | 1 instance at dev scale, horizontal headroom | dev |
| Database | Amazon RDS for PostgreSQL 16 | PostgreSQL 16 | Single instance with encryption at rest | dev |
| Email Provider | SendGrid | SaaS HTTPS API | Provider-managed | dev |

| Source | Target | Protocol |
|---|---|---|
| SPA Host | API Service | HTTPS |
| API Service | Database | TLS (PostgreSQL) |
| API Service | Email Provider | HTTPS |

```mermaid
graph LR
  n_SPA_Host["SPA Host<br/>React static site (S3 + CloudFront)"]
  n_API_Service["API Service<br/>Spring Boot API (Elastic Beanstalk / ECS)"]
  n_Database["Database<br/>Amazon RDS for PostgreSQL 16"]
  n_Email_Provider["Email Provider<br/>SendGrid"]
  n_SPA_Host -->|"HTTPS"| n_API_Service
  n_API_Service -->|"TLS (PostgreSQL)"| n_Database
  n_API_Service -->|"HTTPS"| n_Email_Provider
```
<!-- sdlc:auto:end deployment-view -->

<!-- sdlc:auto:start decisions -->
## Architecture Decisions

| Layer | Choice | ADR |
|---|---|---|
| Frontend | React 19 | [ADR-0001](adr/frontend.md) |
| Backend | Spring Boot 4.1 | [ADR-0002](adr/backend.md) |
| Database | PostgreSQL 16 | [ADR-0003](adr/database.md) |
| Cloud | AWS | [ADR-0004](adr/cloud.md) |
<!-- sdlc:auto:end decisions -->

<!-- sdlc:auto:start links -->
## Related Documents

- [Data Model](data-model.md)
- [API Specification](api/openapi.yaml)
- [Architecture Decision Records](adr/README.md)
<!-- sdlc:auto:end links -->
