# Product Requirements

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Summary

### REQ-TECH-001 · approved · source: requirements:technology-stack

Product owner approved an exact technology stack: Spring Boot backend, AWS cloud, PostgreSQL database, React frontend.

- Backend: Spring Boot 4.1.
- Cloud: AWS -- standard, widely-supported host for a small web app and database, room to grow, runs cheaply at this scale, and provides compute, managed PostgreSQL and outbound email in one place.
- Database: PostgreSQL 16 -- data is a handful of related tables (organisers, events, RSVPs); capacity and duplicate-email rules must hold under simultaneous RSVPs, which PostgreSQL enforces via a unique constraint plus a transaction.
- Frontend: React 19 -- two surfaces (organiser dashboard, public RSVP page); public page reached via unguessable token rather than search/Google, so no benefit from server-side rendering; React keeps the build simple at this scale.
Design must be against exactly these choices; no substitutions.

### REQ-SVC-001 · approved · source: requirements:services

SendGrid is the approved transactional email service, required for RSVP confirmations, withdrawal links, change/cancellation notices, and organiser signup verification/password reset.

- Email: SendGrid (SaaS), env var SENDGRID_API_KEY.
- Rationale: every RSVP triggers a confirmation email with a withdrawal link; guests are emailed on organiser cancel/change; organiser signup verification and password reset also use it. SendGrid chosen for reliable inbox delivery.
- Required API key: SENDGRID_API_KEY (value must be set as a secret, never hard-coded; placeholder only, e.g. <sendgrid-api-key>).

### REQ-SCOPE-001 · approved · source: requirements:scope

Delivery scope is lightweight, requirements version 1, approved. Scope covers organiser account/event management and public guest RSVP; native apps and SMS are explicitly excluded.

In scope:
- Organiser signup and login with email and password
- Create event with name, date, place and maximum guest count
- Public unguessable event link
- Guest RSVP with name and email, no login
- Capacity enforcement that blocks RSVPs and shows the event as full
- Duplicate RSVP prevention for the same email on an event
- Guest-facing event page showing details and remaining capacity only
- Organiser dashboard limited to their own events
- Live guest list and count per event
- Edit event details
- Cancel or delete an event
- Remove an individual guest from an event
- Privacy notice and consent at RSVP
- No waitlist: a full event only reopens on withdrawal or removal
- Guest-facing page hides other guests' names and emails

Out of scope:
- Native mobile/desktop apps -- delivered as a responsive web app instead
- SMS/text reminders -- only email notifications are in scope

### REQ-FEAT-001 · approved · source: requirements:sign-in-accounts

Covers organiser signup, email verification, login/logout and session expiry, and password reset.

- Organiser signup with email and password: creates account if email not already registered and details are valid; otherwise rejected with a clear message; account creation prompts email verification.
- Verify email at signup: a verification email with a unique link is sent; opening a valid link marks the email verified and unlocks the dashboard; unverified organisers are blocked from creating/managing events and can resend the verification email.
- Log in and log out: verified organiser logs in and is taken to dashboard; can log out; idle session expires after a configured lifetime and requires re-login.
- Reset a forgotten password: organiser requests reset; if email matches an account, a unique time-limited link is sent; submitting a valid new password updates it; expired or used links are refused with an invitation to request a new one.

### REQ-FEAT-002 · approved · source: requirements:managing-events

Covers event creation, the owner-scoped dashboard, editing event details, and cancelling/deleting events.

- Create an event: signed-in, verified organiser creates an event with name, date, place and maximum guest count (at least one); event is owned by them with its own public link; missing fields or invalid guest count rejected with validation message.
- Dashboard of own events: organiser sees only events they created, each showing name, date, place, current guest count and maximum; other organisers' events are not shown or actionable.
- Edit event details: organiser edits name, date, place or maximum to valid values; lowering maximum at/below current count keeps existing RSVPs but shows event as full; saving a change emails each guest who has RSVP'd.
- Cancel or delete an event: organiser cancels/deletes an owned event to stop collecting RSVPs; each guest who RSVP'd is emailed that the event is cancelled; public link then tells visitors it's unavailable; deleted event is removed from the dashboard.

### REQ-FEAT-003 · approved · source: requirements:guest-list

Covers the organiser-facing live guest list/count, removing a guest, and exporting the guest list.

- Live guest list and count: organiser sees current guest names/emails and a count of RSVPs against the maximum for each event; reflects current state on next load/refresh.
- Remove an individual guest: organiser removes a single guest, taking them off the list and lowering the count by one, freeing a spot; if the event was full it reopens and accepts new RSVPs up to the maximum.
- Export the guest list: organiser exports an event's guest list as a downloadable file (e.g. CSV) containing names and emails of current guests only; an event with no RSVPs exports a file with headers and no guest rows.

### REQ-FEAT-004 · approved · source: requirements:public-rsvp-page

Covers the guest-facing RSVP flow: submitting an RSVP, capacity enforcement, duplicate prevention, and what guests see.

- Guest RSVP via public link: guest opens an event's public link and RSVPs with a valid name, email and required consent, no account needed; RSVP recorded, count increases by one, confirmation shown; blank/invalid entries or missing consent rejected with a message.
- Capacity enforcement and full event: server blocks RSVPs once maximum is reached and shows event as full with no RSVP form; when a spot frees up (withdrawal/removal) the remaining capacity is shown and the form becomes available again; no waitlist.
- Prevent duplicate RSVPs per event: server refuses a second RSVP using an email already RSVP'd to the same event, count unchanged, guest told the email has already RSVP'd; same email may RSVP to a different event (rule is per event).
- Guest-facing event details: public page shows event name, date, place and remaining capacity only; no other guest's name or email is shown or returned anywhere.

### REQ-FEAT-005 · approved · source: requirements:guest-emails-withdrawal

Covers the confirmation email sent after RSVP, guest-initiated withdrawal, and change/cancellation notices.

- RSVP confirmation email: after a successful RSVP, guest receives a confirmation email with event name, date, place and a unique withdrawal link, sent via the transactional email provider.
- Guest withdraws their RSVP: guest uses the withdrawal link to remove their RSVP, lowering the event's count by one and freeing a spot; using the link when there is nothing to withdraw tells the guest so with no further change.
- Change and cancellation notices: each guest who RSVP'd is emailed when the organiser saves a change to the event (describing the change), and emailed when the organiser cancels/deletes the event.

### REQ-FEAT-006 · approved · source: requirements:privacy-data

Covers the privacy notice and consent shown at RSVP, and deletion of guest data on request.

- Privacy notice and consent at RSVP: public RSVP form shows a privacy notice explaining what guest data is collected and why, with a required consent action; without consent the RSVP is not recorded and the guest is prompted to consent before continuing.
- Delete guest data on request: when a guest asks for their data to be deleted, their name, email and RSVP records are removed from the server, the event's count reflects the removal, and the guest no longer appears in the organiser's guest list or export.

### REQ-NFR-001 · approved · source: requirements:NFR-001

[security] Organiser passwords must always be stored hashed, never in plain text.

Applies both at account creation and at password reset.

### REQ-NFR-002 · approved · source: requirements:NFR-002

[security] Sessions must end when they should: on logout, on idle timeout beyond a configured lifetime, and on password reset completion (all existing sessions ended).

After any of these events, access must be re-established by logging in again.

### REQ-NFR-003 · approved · source: requirements:NFR-003

[security] Login and password-reset flows must not leak information about account existence.

A failed login shows a generic error that does not reveal whether the email or password was wrong; the password-reset request message does not reveal whether an email address is registered.

### REQ-NFR-004 · approved · source: requirements:NFR-004

[privacy] Organisers can view and act only on events they own.

Any attempt to open or act on another organiser's event is refused and that event is not shown to them.

### REQ-NFR-005 · approved · source: requirements:NFR-005

[privacy] The guest-facing event page never shows or returns any other guest's name or email.

Guests see only the event details and the remaining capacity, nowhere else on the page is other guest data exposed.

### REQ-NFR-006 · approved · source: requirements:NFR-006

[security] Each event is reached through an unguessable private link.

A link that does not match any event shows an "event cannot be found" message with no RSVP form offered.

### REQ-NFR-007 · approved · source: requirements:NFR-007

[compliance] Guest personal data handled to a GDPR-style standard.

A privacy notice and explicit consent action are shown at RSVP; a guest's name, email and RSVP records are deleted from the server on request, so they no longer appear in any guest list or export. Note: this is traceability for a human to confirm, not legal advice.

### REQ-NFR-008 · approved · source: requirements:NFR-008

[scalability] Capacity and duplicate-email rules must hold under simultaneous RSVPs.

When two or more guests submit at the same instant, the server accepts RSVPs only up to the maximum guest count and refuses the rest; it never records the same email twice for the same event, so an event is never overbooked or double-booked.

### REQ-NFR-009 · approved · source: requirements:NFR-009

[availability] Email send failures must be logged, not silently lost.

When a confirmation, change or cancellation email cannot be sent, the failure is logged and the underlying RSVP or change is not silently lost.

### REQ-NFR-010 · approved · source: requirements:NFR-010

[compatibility] Delivered as a responsive web app across phone, tablet and desktop browsers.

No native mobile or desktop app is in scope.

### REQ-NFR-011 · approved · source: requirements:NFR-011

[scalability] Built for small scale: hundreds of organisers/events, up to a few hundred guests per event.

Target: hundreds of organisers and events, with up to a few hundred guests per event.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start summary -->
**Requirements version:** v1  
**Delivery scope:** lightweight  
**Approved:** 2026-12-11

**Capabilities in scope:** Organiser signup and login with email and password, Create event with name, date, place and maximum guest count, Public unguessable event link, Guest RSVP with name and email, no login, Capacity enforcement that blocks RSVPs and shows the event as full, Duplicate RSVP prevention for the same email on an event, Guest-facing event page showing details and remaining capacity only, Organiser dashboard limited to their own events, Live guest list and count per event, Edit event details, Cancel or delete an event, Remove an individual guest from an event, Privacy notice and consent at RSVP, No waitlist: a full event only reopens on withdrawal or removal, Guest-facing page hides other guests' names and emails

**Approved technology stack:**

| Layer | Choice | Rationale |
|---|---|---|
| backend | Spring Boot | — |
| cloud | AWS | A standard, widely-supported host for a small web app and database, with room to grow if the number of organisers climbs. At your stated small scale it runs cheaply, and every service your app needs (compute, a managed PostgreSQL, outbound email) is available in one place. |
| database | PostgreSQL | Your data is a handful of clearly related tables — organisers, events, and RSVPs — and the capacity rule (block the RSVP that would exceed max guests, and reject a duplicate email for the same event) must hold even when two people RSVP at the same instant. PostgreSQL enforces that with a unique constraint and a transaction, so you never oversell an event or record the same guest twice. |
| frontend | React | Your product is two straightforward web surfaces: an organiser dashboard (log in, create and edit events, view live guest counts, export CSV) and a simple public RSVP page. React handles both well, and because the public page is reached through an unguessable private token rather than via Google, you gain nothing from server-side rendering for search engines. React keeps the build simple at your stated small scale. |
<!-- sdlc:auto:end summary -->

<!-- sdlc:auto:start epics -->
## EPIC-001: Organiser Account and Authentication

Organisers create an account and sign in with email and password. Signup includes email verification to confirm identity, and a password-reset flow lets an organiser regain access. Passwords are stored hashed and sessions are secured as outcomes. Assumption: email/password authentication with hashed passwords on a standard cloud-hosted web app; delivered as a responsive web app (no native mobile/desktop app).

### US-001: Organiser signs up with email and password

**Priority:** critical

> As a prospective organiser, I want to create an account using my email address and a password, so that I can log in and manage my own events.

| ID | Given | When | Then |
|---|---|---|---|
| AC-001 | I am on the signup page and have not registered before | I submit a valid email address and a password that meets the stated requirements | my account is created, my password is stored hashed (never in plain text), and I am prompted to verify my email before I can manage events |
| AC-002 | I am on the signup page | I submit an email that already has an account | the account is not duplicated and I am told the email is already registered |
| AC-003 | I am on the signup page | I submit an invalid email format or a password that fails the stated requirements | the account is not created and I see a validation message explaining what to fix |

### US-002: Organiser verifies email at signup

**Priority:** high

> As a newly registered organiser, I want to verify my email address via a link sent to me, so that the product can confirm my identity before I use my account.

| ID | Given | When | Then |
|---|---|---|---|
| AC-004 | I have just signed up | my account is created | a verification email containing a unique verification link is sent to my address |
| AC-005 | I have received the verification email | I open the valid verification link | my email is marked verified and I can access the organiser dashboard |
| AC-006 | I have an unverified account | I attempt to create or manage events | I am prevented and prompted to verify my email first, with the option to resend the verification email |

### US-003: Organiser logs in and out

**Priority:** critical

> As a registered organiser, I want to log in with my email and password and log out when finished, so that I can securely access and then end access to my events.

| ID | Given | When | Then |
|---|---|---|---|
| AC-007 | I have a verified account | I enter my correct email and password | I am signed in and taken to my dashboard |
| AC-008 | I am on the login page | I enter an incorrect email or password | I am not signed in and see a generic error that does not reveal which field was wrong |
| AC-009 | I am signed in | I choose to log out | my session ends and I must log in again to access my events |
| AC-010 | I am signed in and leave the session idle beyond the configured lifetime | the session expires | I am treated as signed out and must log in again to continue |

### US-004: Organiser resets a forgotten password

**Priority:** high

> As a registered organiser who forgot my password, I want to reset my password via a link sent to my email, so that I can regain access to my account.

| ID | Given | When | Then |
|---|---|---|---|
| AC-011 | I am on the password-reset request page | I submit the email for an existing account | a password-reset email with a unique, time-limited link is sent, and the on-screen message does not reveal whether the email is registered |
| AC-012 | I have opened a valid, unexpired reset link | I submit a new password that meets the stated requirements | my password is updated and stored hashed, any existing sessions are ended, and I can log in with the new password |
| AC-013 | I have a reset link that has expired or already been used | I attempt to use it | the reset is refused and I am invited to request a new link |

## EPIC-002: Event Creation and Management

Organisers create events with a name, date, place and maximum guest count, and manage only their own events from a dashboard. They can edit event details, and cancel or delete an event. Assumption: relational storage of organisers and events on standard cloud hosting at small scale.

### US-005: Organiser creates an event

**Priority:** critical

> As a signed-in organiser, I want to create an event with a name, date, place and maximum guest count, so that I can start collecting RSVPs for it.

| ID | Given | When | Then |
|---|---|---|---|
| AC-014 | I am a verified, signed-in organiser | I submit an event with a name, a date, a place and a maximum guest count of at least one | the event is created, owned by me, and given its own public link |
| AC-015 | I am creating an event | I leave a required field blank or enter a maximum guest count that is not a positive whole number | the event is not created and I see a validation message identifying the problem |

### US-006: Organiser views only their own events

**Priority:** high

> As a signed-in organiser, I want a dashboard listing the events I created, so that I can see and manage my events without seeing anyone else's.

| ID | Given | When | Then |
|---|---|---|---|
| AC-016 | I am signed in and have created events | I open my dashboard | I see a list of only the events I own, each showing its name, date, place, current guest count and maximum |
| AC-017 | I am signed in | I try to open or act on an event owned by another organiser | access is refused and the event is not shown to me |

### US-007: Organiser edits event details

**Priority:** high

> As a signed-in organiser, I want to edit an event's name, date, place or maximum guest count, so that I can keep the event information accurate.

| ID | Given | When | Then |
|---|---|---|---|
| AC-018 | I own an event | I change its name, date, place or maximum guest count to valid values and save | the updated details are stored and shown on the event's public page |
| AC-019 | I own an event that already has guests | I lower the maximum guest count to a number at or below the current guest count | the change is saved, no existing RSVPs are removed, and the event is shown as full so no further RSVPs are accepted until a spot reopens |
| AC-020 | I own an event with at least one guest | I save a change to the event's details | each guest who RSVP'd is emailed about the change |

### US-008: Organiser cancels or deletes an event

**Priority:** high

> As a signed-in organiser, I want to cancel or delete an event I own, so that I can stop collecting RSVPs and notify guests when the event is off.

| ID | Given | When | Then |
|---|---|---|---|
| AC-021 | I own an event with at least one guest | I cancel or delete the event | each guest who RSVP'd is emailed that the event is cancelled |
| AC-022 | I have cancelled or deleted an event | a guest opens its public link afterwards | they are told the event is no longer available and cannot RSVP |
| AC-023 | I have deleted an event | I return to my dashboard | the event no longer appears in my list |

## EPIC-003: Guest List Management

For each of their events, organisers see a live guest list and running count, can remove an individual guest, and can export the guest list. Assumption: the guest list is exported as a downloadable file such as CSV and is never shown on the public guest-facing page.

### US-009: Organiser views the live guest list and count

**Priority:** high

> As a signed-in organiser, I want to see the current guest list and count for each of my events, so that I know who is attending and how many spots remain.

| ID | Given | When | Then |
|---|---|---|---|
| AC-024 | I own an event with RSVPs | I open the event | I see each guest's name and email and a count of RSVPs against the maximum |
| AC-025 | I am viewing an event's guest list | a guest RSVPs or withdraws | the list and count reflect the current state when I next load or refresh the view |

### US-010: Organiser removes an individual guest

**Priority:** medium

> As a signed-in organiser, I want to remove a single guest from an event, so that I can correct the list and free up a spot.

| ID | Given | When | Then |
|---|---|---|---|
| AC-026 | I own an event with a guest on the list | I remove that guest | the guest is taken off the list, the count decreases by one, and a spot is freed for a new RSVP |
| AC-027 | an event was full | I remove a guest | the event is no longer shown as full and new RSVPs are accepted up to the maximum |

### US-011: Organiser exports the guest list

**Priority:** low

> As a signed-in organiser, I want to export an event's guest list to a file, so that I can use the attendee details outside the app.

| ID | Given | When | Then |
|---|---|---|---|
| AC-028 | I own an event with RSVPs | I choose to export the guest list | I receive a downloadable file (e.g. CSV) containing the names and emails of the current guests for that event only |
| AC-029 | I own an event with no RSVPs | I choose to export the guest list | I receive a file with the column headers and no guest rows |

## EPIC-004: Public RSVP and Capacity Control

Each event has a public, unguessable link where guests RSVP without logging in by entering name and email. The server enforces the maximum guest count and refuses a duplicate RSVP for the same email on the same event. The guest-facing page shows event details and remaining capacity but never other guests' details. Assumption: the public link is an unguessable token; there is no waitlist, so a spot only reopens on withdrawal or organiser removal.

### US-012: Guest RSVPs via the public link

**Priority:** critical

> As a guest with an event's public link, I want to RSVP by entering my name and email without creating an account, so that I can confirm my attendance quickly.

| ID | Given | When | Then |
|---|---|---|---|
| AC-030 | I open the public link of an event that is not full and not cancelled | I submit a valid name and email and give the required consent | my RSVP is recorded, the guest count increases by one, and I see a confirmation on screen |
| AC-031 | I am on the public RSVP form | I submit a blank name, an invalid email, or without giving consent | my RSVP is not recorded and I see a validation message explaining what is needed |
| AC-032 | I open an unguessable event link that does not correspond to any event | the page loads | I am shown that the event cannot be found and no RSVP form is offered |

### US-013: Server enforces capacity and shows the event as full

**Priority:** critical

> As a event organiser, I want the server to block RSVPs once the maximum guest count is reached, so that the event is never overbooked.

| ID | Given | When | Then |
|---|---|---|---|
| AC-033 | an event has reached its maximum guest count | a guest opens the public link | the page shows the event as full and offers no RSVP form |
| AC-034 | an event reaches its maximum at the moment two guests submit at once | the submissions are processed | the server accepts RSVPs only up to the maximum and refuses the rest, informing those guests that the event is full |
| AC-035 | a full event's spot is freed by a withdrawal or organiser removal | a guest opens the public link | the remaining capacity is shown and the RSVP form is available again (no waitlist is offered) |

### US-014: Server prevents duplicate RSVPs for the same email

**Priority:** high

> As a event organiser, I want the server to refuse a second RSVP with the same email for the same event, so that one person cannot take more than one spot.

| ID | Given | When | Then |
|---|---|---|---|
| AC-036 | an email has already RSVP'd to an event | the same email is submitted again for that event | the server refuses the duplicate, the count does not change, and the guest is told that email has already RSVP'd |
| AC-037 | an email has RSVP'd to one event | the same email RSVPs to a different event that is not full | the RSVP is accepted, since the rule applies per event |

### US-015: Guest-facing page shows details and remaining capacity only

**Priority:** high

> As a guest viewing a public event link, I want to see the event details and how many spots remain without seeing other guests, so that I have the information I need while others' personal data stays private.

| ID | Given | When | Then |
|---|---|---|---|
| AC-038 | I open an event's public link | the page loads | I see the event name, date, place and remaining capacity |
| AC-039 | I open an event's public link or inspect its responses | the page loads | no other guest's name or email is shown or returned anywhere on the guest-facing page |

## EPIC-005: Guest Confirmation, Withdrawal and Change Notifications

Every successful RSVP triggers a confirmation email containing a withdrawal link; withdrawing frees a spot. Guests are emailed when an organiser changes or cancels an event they RSVP'd to. Assumption: all emails are sent through a transactional email provider (e.g. SendGrid) configured with an API key placeholder such as <sendgrid-api-key>; only email notifications are in scope (no SMS/text).

### US-016: Guest receives a confirmation email after RSVP

**Priority:** high

> As a guest who successfully RSVP'd, I want to receive a confirmation email with the event details and a withdrawal link, so that I have a record of my RSVP and can cancel it if needed.

| ID | Given | When | Then |
|---|---|---|---|
| AC-040 | I have successfully RSVP'd to an event | my RSVP is recorded | a confirmation email is sent to my address containing the event name, date, place and a unique withdrawal link |
| AC-041 | the transactional email provider is configured with its API key | a confirmation email is triggered | the email is dispatched via that provider, and a failure to send is logged without silently losing the RSVP |

### US-017: Guest withdraws their RSVP

**Priority:** high

> As a guest who has RSVP'd, I want to withdraw my RSVP using the link in my confirmation email, so that I can give up my spot if I can no longer attend.

| ID | Given | When | Then |
|---|---|---|---|
| AC-042 | I have a valid withdrawal link for my RSVP | I open it and confirm the withdrawal | my RSVP is removed, the event's guest count decreases by one, and a spot is freed |
| AC-043 | I have already withdrawn or the RSVP no longer exists | I open the withdrawal link again | I am told there is nothing to withdraw and no further change is made |

### US-018: Guest is notified when an event is changed or cancelled

**Priority:** medium

> As a guest who RSVP'd to an event, I want to be emailed when the organiser changes or cancels the event, so that I stay informed about events I plan to attend.

| ID | Given | When | Then |
|---|---|---|---|
| AC-044 | I have RSVP'd to an event | the organiser saves a change to the event's details | I receive an email describing the change |
| AC-045 | I have RSVP'd to an event | the organiser cancels or deletes the event | I receive an email telling me the event is cancelled |

## EPIC-006: Privacy and Data Protection

Because the audience is global and mixed, guest personal data is handled to a GDPR-style standard: a privacy notice and explicit consent at RSVP, and the ability to delete guest data on request. Assumption: right-to-erasure is handled on request and guest data (name, email) is stored on the server at small scale.

### US-019: Guest sees a privacy notice and gives consent at RSVP

**Priority:** high

> As a guest about to RSVP, I want to see a privacy notice and give explicit consent before submitting my details, so that I understand and agree to how my personal data is used.

| ID | Given | When | Then |
|---|---|---|---|
| AC-046 | I am on the public RSVP form | the page loads | a privacy notice explaining what data is collected and why is visible, with a consent action I must take |
| AC-047 | I fill in my name and email but do not give the required consent | I try to submit the RSVP | the RSVP is not recorded and I am prompted to give consent before continuing |

### US-020: Guest data is deleted on request

**Priority:** medium

> As a guest whose data is held, I want my personal data to be deletable on request, so that I can exercise my right to erasure.

| ID | Given | When | Then |
|---|---|---|---|
| AC-048 | a guest asks for their data to be deleted | the request is actioned | that guest's name, email and RSVP records are removed from the server and the event's count reflects the removal |
| AC-049 | a guest's data has been deleted | an organiser views the event's guest list or export | the deleted guest no longer appears |
<!-- sdlc:auto:end epics -->
