# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Organisers can create an account, verify their email, log in/out, and reset a forgotten password.

Goal: organisers create an account and sign in with email and password; signup includes email verification and a password-reset flow lets an organiser regain access; passwords stored hashed and sessions secured. Assumption stated in input: email/password authentication with hashed passwords on a standard cloud-hosted web app, delivered as a responsive web app (no native mobile/desktop app).

**Related:** US-001, US-002, US-003, US-004

### EPIC-002 · approved · source: planning:EPIC-002

Organisers create events with name/date/place/max guests, manage only their own events, edit details, and cancel or delete events.

Goal: organisers create events and manage only their own events from a dashboard, including editing event details and cancelling/deleting an event. Assumption stated in input: relational storage of organisers and events on standard cloud hosting at small scale.

**Related:** US-005, US-006, US-007, US-008

### EPIC-003 · approved · source: planning:EPIC-003

Organisers see a live guest list and count per event, can remove an individual guest, and can export the guest list.

Goal: for each event, organisers see a live guest list and running count, can remove a guest, and can export the list. Assumption stated in input: the guest list is exported as a downloadable file such as CSV and is never shown on the public guest-facing page.

**Related:** US-009, US-010, US-011

### EPIC-004 · approved · source: planning:EPIC-004

Guests RSVP via an unguessable public link without logging in; the server enforces max capacity and blocks duplicate RSVPs per email per event.

Goal: each event has a public, unguessable link where guests RSVP without logging in by entering name and email; the server enforces the maximum guest count and refuses a duplicate RSVP for the same email on the same event; the guest-facing page shows event details and remaining capacity but never other guests' details. Assumption stated in input: the public link is an unguessable token; there is no waitlist, so a spot only reopens on withdrawal or organiser removal.

**Related:** US-012, US-013, US-014, US-015

### EPIC-005 · approved · source: planning:EPIC-005

Guests get a confirmation email with a withdrawal link after RSVP, can withdraw to free their spot, and are emailed on event changes or cancellation.

Goal: every successful RSVP triggers a confirmation email containing a withdrawal link; withdrawing frees a spot; guests are emailed when an organiser changes or cancels an event they RSVP'd to. Assumption stated in input: all emails are sent through a transactional email provider (e.g. SendGrid) configured with an API key placeholder such as <sendgrid-api-key>; only email notifications are in scope (no SMS/text).

**Related:** US-016, US-017, US-018

### EPIC-006 · approved · source: planning:EPIC-006

Guest personal data is handled to a GDPR-style standard, with a privacy notice and explicit consent at RSVP and the ability to delete guest data on request.

Goal: because the audience is global and mixed, guest personal data is handled to a GDPR-style standard: a privacy notice and explicit consent at RSVP, and the ability to delete guest data on request. Assumption stated in input: right-to-erasure is handled on request and guest data (name, email) is stored on the server at small scale.

**Related:** US-019, US-020

### SPRINT-1 · approved · source: plan:Sprint 1

Sprint 1 delivers organiser authentication: signup, email verification, login/logout, and password reset.

Goal: organiser authentication: signup, email verification, login/logout, password reset. Capacity: 20 points. Items mapped to this sprint's goal: US-001 (5pt, backend-agent), US-002 (5pt, backend-agent), US-003 (5pt, backend-agent), US-004 (5pt, backend-agent) -- all under EPIC-001. Plan status: approved, version 1.

**Related:** US-001, US-002, US-003, US-004

### SPRINT-2 · approved · source: plan:Sprint 2

Sprint 2 delivers event management (create, list, edit, cancel/delete) and the guest-facing event page.

Goal: event management: create, list, edit, cancel/delete events, and the guest-facing event page. Capacity: 20 points. Items mapped to this sprint's goal: US-005 (3pt, backend-agent), US-006 (2pt, frontend-agent), US-007 (5pt, backend-agent), US-008 (5pt, backend-agent) from EPIC-002, plus US-015 (3pt, frontend-agent) from EPIC-004 covering the guest-facing page. Plan status: approved, version 1.

**Related:** US-005, US-006, US-007, US-008, US-015

### SPRINT-3 · approved · source: plan:Sprint 3

Sprint 3 delivers the public RSVP flow with capacity enforcement, duplicate-email prevention, and the organiser's live guest list.

Goal: public RSVP flow with capacity enforcement, duplicate prevention, and the organiser's live guest list. Capacity: 20 points. Items mapped to this sprint's goal: US-012 (5pt, backend-agent), US-013 (8pt, backend-agent) with sub-tasks US-013-T1 (transactional/row-locking capacity safeguard, backend-agent), US-013-T2 (capacity guard in RSVP endpoint, backend-agent), US-013-T3 (full-event state on guest-facing page, frontend-agent), US-013-T4 (concurrency test at capacity boundary, qa-agent), and US-014 (3pt, backend-agent) from EPIC-004, plus US-009 (3pt, frontend-agent) from EPIC-003 for the live guest list. Plan status: approved, version 1.

**Related:** US-009, US-012, US-013, US-013-T1, US-013-T2, US-013-T3, US-013-T4, US-014

### SPRINT-4 · approved · source: plan:Sprint 4

Sprint 4 delivers guest confirmation and withdrawal emails, guest removal, CSV export, and privacy consent.

Goal: guest confirmation and withdrawal emails, guest removal, CSV export, and privacy consent. Capacity: 20 points. Items mapped to this sprint's goal: US-016 (5pt, integration-agent) and US-017 (3pt, backend-agent) from EPIC-005; US-010 (3pt, backend-agent) and US-011 (2pt, backend-agent) from EPIC-003; US-019 (2pt, frontend-agent) from EPIC-006. Plan status: approved, version 1.

**Related:** US-016, US-017, US-010, US-011, US-019

### SPRINT-5 · approved · source: plan:Sprint 5

Sprint 5 delivers change/cancellation notification emails and GDPR-style guest data erasure.

Goal: change/cancellation notifications and GDPR-style guest data erasure. Capacity: 20 points. Items mapped to this sprint's goal: US-018 (3pt, integration-agent) from EPIC-005; US-020 (3pt, backend-agent) from EPIC-006. Plan status: approved, version 1.

**Related:** US-018, US-020
<!-- sdlc:auto:end narrative -->
