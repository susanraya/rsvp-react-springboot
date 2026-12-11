# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### PLAN-EPIC-001 · approved · source: planning:EPIC-001

Organisers create an account and sign in with email and password, with email verification at signup and a password-reset flow; passwords stored hashed and sessions secured.

Assumption: email/password authentication with hashed passwords on a standard cloud-hosted web app; delivered as a responsive web app (no native mobile/desktop app).

**Related:** US-001, US-002, US-003, US-004

### PLAN-EPIC-002 · approved · source: planning:EPIC-002

Organisers create events with name, date, place and maximum guest count, and manage only their own events from a dashboard, including editing, cancelling and deleting.

Assumption: relational storage of organisers and events on standard cloud hosting at small scale.

**Related:** US-005, US-006, US-007, US-008

### PLAN-EPIC-003 · approved · source: planning:EPIC-003

For each event, organisers see a live guest list and running count, can remove an individual guest, and can export the guest list.

Assumption: the guest list is exported as a downloadable file such as CSV and is never shown on the public guest-facing page.

**Related:** US-009, US-010, US-011

### PLAN-EPIC-004 · approved · source: planning:EPIC-004

Each event has a public, unguessable link where guests RSVP without logging in; the server enforces the maximum guest count and refuses duplicate RSVPs for the same email/event, and the guest-facing page never shows other guests' details.

Assumption: the public link is an unguessable token; there is no waitlist, so a spot only reopens on withdrawal or organiser removal.

**Related:** US-012, US-013, US-014, US-015

### PLAN-EPIC-005 · approved · source: planning:EPIC-005

Every successful RSVP triggers a confirmation email with a withdrawal link; withdrawing frees a spot; guests are emailed when an organiser changes or cancels an event they RSVP'd to.

Assumption: all emails are sent through a transactional email provider (e.g. SendGrid) configured with an API key placeholder such as <sendgrid-api-key>; only email notifications are in scope (no SMS/text).

**Related:** US-016, US-017, US-018

### PLAN-EPIC-006 · approved · source: planning:EPIC-006

Guest personal data is handled to a GDPR-style standard: a privacy notice and explicit consent at RSVP, and the ability to delete guest data on request.

Assumption: right-to-erasure is handled on request and guest data (name, email) is stored on the server at small scale.

**Related:** US-019, US-020
<!-- sdlc:auto:end narrative -->
