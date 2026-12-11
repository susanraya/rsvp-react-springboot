# Data Model

<!-- sdlc:auto:start entities -->
### organisers

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| email | citext | False | — | False |
| password_hash | varchar | False | — | False |
| email_verified | boolean | False | — | False |
| created_at | timestamptz | False | — | False |

### sessions

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| organiser_id | uuid | False | organisers.id | False |
| token | varchar | False | — | False |
| created_at | timestamptz | False | — | False |
| expires_at | timestamptz | False | — | False |
| revoked_at | timestamptz | False | — | True |

### email_verification_tokens

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| organiser_id | uuid | False | organisers.id | False |
| token | varchar | False | — | False |
| expires_at | timestamptz | False | — | False |
| used_at | timestamptz | False | — | True |

### password_reset_tokens

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| organiser_id | uuid | False | organisers.id | False |
| token | varchar | False | — | False |
| expires_at | timestamptz | False | — | False |
| used_at | timestamptz | False | — | True |

### events

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| organiser_id | uuid | False | organisers.id | False |
| name | varchar | False | — | False |
| event_date | date | False | — | False |
| place | varchar | False | — | False |
| max_guests | integer | False | — | False |
| public_token | varchar | False | — | False |
| status | varchar | False | — | False |
| created_at | timestamptz | False | — | False |

### rsvps

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| event_id | uuid | False | events.id | False |
| guest_name | varchar | False | — | False |
| guest_email | citext | False | — | False |
| withdrawal_token | varchar | False | — | False |
| consent_given | boolean | False | — | False |
| consent_at | timestamptz | False | — | False |
| created_at | timestamptz | False | — | False |
<!-- sdlc:auto:end entities -->

<!-- sdlc:auto:start relationships -->
| Source | Target | Type |
|---|---|---|
| organisers | sessions | one-to-many |
| organisers | email_verification_tokens | one-to-many |
| organisers | password_reset_tokens | one-to-many |
| organisers | events | one-to-many |
| events | rsvps | one-to-many |
<!-- sdlc:auto:end relationships -->

<!-- sdlc:auto:start er-diagram -->
```mermaid
erDiagram
  organisers {
    uuid id PK
    citext email
    varchar password_hash
    boolean email_verified
    timestamptz created_at
  }
  sessions {
    uuid id PK
    uuid organiser_id FK
    varchar token
    timestamptz created_at
    timestamptz expires_at
    timestamptz revoked_at
  }
  email_verification_tokens {
    uuid id PK
    uuid organiser_id FK
    varchar token
    timestamptz expires_at
    timestamptz used_at
  }
  password_reset_tokens {
    uuid id PK
    uuid organiser_id FK
    varchar token
    timestamptz expires_at
    timestamptz used_at
  }
  events {
    uuid id PK
    uuid organiser_id FK
    varchar name
    date event_date
    varchar place
    integer max_guests
    varchar public_token
    varchar status
    timestamptz created_at
  }
  rsvps {
    uuid id PK
    uuid event_id FK
    varchar guest_name
    citext guest_email
    varchar withdrawal_token
    boolean consent_given
    timestamptz consent_at
    timestamptz created_at
  }
  organisers ||--o{ sessions : "one-to-many"
  organisers ||--o{ email_verification_tokens : "one-to-many"
  organisers ||--o{ password_reset_tokens : "one-to-many"
  organisers ||--o{ events : "one-to-many"
  events ||--o{ rsvps : "one-to-many"
```
<!-- sdlc:auto:end er-diagram -->
