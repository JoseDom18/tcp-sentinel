# Data Model: Auxiliaries CRUD

## Domain Entity

**`Auxiliary`**
- `id`: UUID (Primary Key)
- `fullName`: String (Required, Unique system-wide)
- `isActive`: Boolean (Required, Default: true)
- `createdAt`: Instant (Required, auto-generated)
- `modifiedAt`: Instant (Required, auto-generated)

### Validation Rules (Domain)
- `fullName` cannot be null, empty, or solely whitespace.
- `fullName` max length: 255 characters.

## Persistence (PostgreSQL Schema)

Table: `auxiliaries`

| Column | Type | Constraints |
|--------|------|-------------|
| `id` | UUID | PRIMARY KEY, DEFAULT gen_random_uuid() |
| `full_name` | VARCHAR(255) | NOT NULL, UNIQUE |
| `is_active` | BOOLEAN | NOT NULL, DEFAULT TRUE |
| `created_at` | TIMESTAMP | NOT NULL, DEFAULT CURRENT_TIMESTAMP |
| `modified_at` | TIMESTAMP | NOT NULL, DEFAULT CURRENT_TIMESTAMP |

### Indexes
- `UNIQUE INDEX idx_auxiliaries_full_name ON auxiliaries(full_name)`
- `INDEX idx_auxiliaries_is_active ON auxiliaries(is_active)` (Optimizes queries filtering out inactive/deleted records)
