# Sprint Plan

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start sprints -->
## Sprint 1: Sprint 1

Organiser authentication: signup, email verification, login/logout, password reset

Capacity: 20 points · Committed: 20

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-001 | Story | Organiser signs up with email and password | 5 | backend-agent | — |
| US-002 | Story | Organiser verifies email at signup | 5 | backend-agent | US-001 |
| US-003 | Story | Organiser logs in and out | 5 | backend-agent | US-001, US-002 |
| US-004 | Story | Organiser resets a forgotten password | 5 | backend-agent | US-001 |

## Sprint 2: Sprint 2

Event management: create, list, edit, cancel/delete events, and the guest-facing event page

Capacity: 20 points · Committed: 18

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-005 | Story | Organiser creates an event | 3 | backend-agent | US-002, US-003 |
| US-006 | Story | Organiser views only their own events | 2 | frontend-agent | US-005 |
| US-007 | Story | Organiser edits event details | 5 | backend-agent | US-005 |
| US-008 | Story | Organiser cancels or deletes an event | 5 | backend-agent | US-005 |
| US-015 | Story | Guest-facing page shows details and remaining capacity only | 3 | frontend-agent | US-005 |

## Sprint 3: Sprint 3

Public RSVP flow with capacity enforcement, duplicate prevention, and the organiser's live guest list

Capacity: 20 points · Committed: 19

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-009 | Story | Organiser views the live guest list and count | 3 | frontend-agent | US-005, US-012 |
| US-012 | Story | Guest RSVPs via the public link | 5 | backend-agent | US-015 |
| US-013 | Story | Server enforces capacity and shows the event as full | 8 | backend-agent | US-012 |
| ↳ US-013-T1 | Task | Add transactional/row-locking capacity safeguard on RSVP insert | — | backend-agent | — |
| ↳ US-013-T2 | Task | Implement capacity guard in RSVP submission endpoint | — | backend-agent | — |
| ↳ US-013-T3 | Task | Show full-event state on the guest-facing page | — | frontend-agent | — |
| ↳ US-013-T4 | Task | Add concurrency test for simultaneous RSVPs at the capacity boundary | — | qa-agent | — |
| US-014 | Story | Server prevents duplicate RSVPs for the same email | 3 | backend-agent | US-012 |

## Sprint 4: Sprint 4

Guest confirmation and withdrawal emails, guest removal, CSV export, and privacy consent

Capacity: 20 points · Committed: 15

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-010 | Story | Organiser removes an individual guest | 3 | backend-agent | US-009 |
| US-011 | Story | Organiser exports the guest list | 2 | backend-agent | US-009 |
| US-016 | Story | Guest receives a confirmation email after RSVP | 5 | integration-agent | US-012 |
| US-017 | Story | Guest withdraws their RSVP | 3 | backend-agent | US-016 |
| US-019 | Story | Guest sees a privacy notice and gives consent at RSVP | 2 | frontend-agent | US-012 |

## Sprint 5: Sprint 5

Change/cancellation notifications and GDPR-style guest data erasure

Capacity: 20 points · Committed: 6

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-018 | Story | Guest is notified when an event is changed or cancelled | 3 | integration-agent | US-007, US-008, US-016 |
| US-020 | Story | Guest data is deleted on request | 3 | backend-agent | US-009, US-012 |

## Unscheduled

_Nothing unscheduled._
<!-- sdlc:auto:end sprints -->
