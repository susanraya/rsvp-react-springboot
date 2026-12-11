# Traceability Matrix

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start legend -->
Built from recorded links, not written by a model: requirement key → plan item (`source_stable_key`) → development ticket (`stable_key`) → the ticket's test steps → the last live deployment that started after the work finished. **AC tests** counts the story's acceptance criteria that have a test case, and those whose test cases all passed in the latest finished E2E run. **Tests** counts the tests written for the story, and **Result** how many last passed, how many failed and when, as of this page's generation; the Documentation tab shows them live.
<!-- sdlc:auto:end legend -->

<!-- sdlc:auto:start matrix -->
| Requirement | Epic | Title | Plan items | Sprint | Design | Code | Commits | Ticket | Test step | Tests | Result | AC tests | Deployed |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| US-001 | EPIC-001 | Organiser signs up with email and password | US-001 | 1 | POST /auth/signup, api, db, organisers, web | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-002 | EPIC-001 | Organiser verifies email at signup | US-002 | 1 | POST /auth/resend-verification, POST /auth/verify-email, api, db, email, email_verification_tokens, organisers | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-003 | EPIC-001 | Organiser logs in and out | US-003 | 1 | POST /auth/login, POST /auth/logout, api, db, organisers, sessions | — | — | not started | not run | 0 | No tests | 0/4 tested · 0/4 passing | — |
| US-004 | EPIC-001 | Organiser resets a forgotten password | US-004 | 1 | POST /auth/password-reset/confirm, POST /auth/password-reset/request, api, db, email, organisers, password_reset_tokens, sessions | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-005 | EPIC-002 | Organiser creates an event | US-005 | 2 | POST /events, api, db, events, web | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-006 | EPIC-002 | Organiser views only their own events | US-006 | 2 | GET /events, api, events, web | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-007 | EPIC-002 | Organiser edits event details | US-007 | 2 | PUT /events/{id}, api, db, email, events, rsvps, web | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-008 | EPIC-002 | Organiser cancels or deletes an event | US-008 | 2 | DELETE /events/{id}, api, db, email, events, rsvps | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-009 | EPIC-003 | Organiser views the live guest list and count | US-009 | 3 | GET /events/{id}, api, events, rsvps, web | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-010 | EPIC-003 | Organiser removes an individual guest | US-010 | 4 | DELETE /events/{id}/guests/{rsvpId}, api, db, events, rsvps | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-011 | EPIC-003 | Organiser exports the guest list | US-011 | 4 | GET /events/{id}/guests/export, api, rsvps | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-012 | EPIC-004 | Guest RSVPs via the public link | US-012 | 3 | GET /public/events/{token}, POST /public/events/{token}/rsvps, api, db, events, rsvps, web | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-013 | EPIC-004 | Server enforces capacity and shows the event as full | US-013, US-013-T1, US-013-T2, US-013-T3, US-013-T4 | 3 | GET /public/events/{token}, POST /public/events/{token}/rsvps, api, db, events, rsvps, web | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-014 | EPIC-004 | Server prevents duplicate RSVPs for the same email | US-014 | 3 | POST /public/events/{token}/rsvps, api, db, rsvps | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-015 | EPIC-004 | Guest-facing page shows details and remaining capacity only | US-015 | 2 | GET /public/events/{token}, api, events, web | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-016 | EPIC-005 | Guest receives a confirmation email after RSVP | US-016 | 4 | POST /public/events/{token}/rsvps, api, email, events, rsvps | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-017 | EPIC-005 | Guest withdraws their RSVP | US-017 | 4 | POST /public/rsvps/withdraw, api, db, rsvps | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-018 | EPIC-005 | Guest is notified when an event is changed or cancelled | US-018 | 5 | DELETE /events/{id}, PUT /events/{id}, api, email, events, rsvps | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-019 | EPIC-006 | Guest sees a privacy notice and gives consent at RSVP | US-019 | 4 | POST /public/events/{token}/rsvps, api, rsvps, web | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-020 | EPIC-006 | Guest data is deleted on request | US-020 | 5 | DELETE /events/{id}/guests/{rsvpId}/data, api, db, rsvps | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
<!-- sdlc:auto:end matrix -->
