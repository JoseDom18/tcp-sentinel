# Feature Specification: Auxiliaries CRUD

**Feature Branch**: `003-auxiliaries-crud`

**Created**: 2026-08-07

**Status**: Draft

**Input**: User description: "ahora quiero crear una featrue que se llamara auxiliarie en este modulo servira para registrar al personal auxiliar este personal no tendra acceso como tal al sistema si no que se creara una tabla llamada auxiliaries donde tendra un id, full_name, is active, created ad, modified at, estos auxiliares se podran seleccionar mas adelante para asignarlos a uns test y con esto ligaralos a un test como ayudantes del proceso digamos que un operador podra tener ayudantes dureante el proceso del test y por eso es importante poder tener registro de quienes son estos ayudantes asi que necesito crear la tabla, el modulo sera como el de usuaruios donde se mostrara la tabla y acciones crud para hacer sobre los auxiliares esta tabla podran verla tanto operador como administrador y los dos podran aplicar todas las operaciones crud igual con un softdelete para el delete"

## Clarifications

### Session 2026-08-07
- Q: Should the system enforce unique names for auxiliaries to prevent duplicates? → A: Yes, names must be unique system-wide (including deleted ones).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Create and View Auxiliaries (Priority: P1)

As an Operator or Administrator, I want to be able to create a new auxiliary and view the list of existing auxiliaries so that I can manage the personnel available as helpers for tests.

**Why this priority**: Creating and viewing auxiliaries is the core requirement to start assigning them to tests in the future.

**Independent Test**: Can be fully tested by creating an auxiliary record through the UI and verifying it appears in the list view.

**Acceptance Scenarios**:

1. **Given** I am logged in as an Administrator or Operator, **When** I navigate to the Auxiliaries module and fill out the new auxiliary form with a full name, **Then** the new auxiliary is created with an active status and I see them in the list.
2. **Given** there are existing auxiliaries, **When** I navigate to the Auxiliaries module, **Then** I see a table displaying the full name, active status, creation date, and modification date of all non-deleted auxiliaries.

---

### User Story 2 - Edit Auxiliaries (Priority: P2)

As an Operator or Administrator, I want to edit an existing auxiliary's details so that I can correct mistakes or update their information.

**Why this priority**: Ensures data accuracy over time.

**Independent Test**: Can be tested by selecting an existing auxiliary, modifying their name or active status, and verifying the changes are saved.

**Acceptance Scenarios**:

1. **Given** an existing auxiliary, **When** I click edit and a modal opens showing their details (with `created_at` and `modified_at` as read-only), I edit their full name and save, **Then** the updated name is reflected in the list and the modification date is updated.
2. **Given** an active auxiliary, **When** I change their status to inactive, **Then** the auxiliary is marked as inactive but remains in the system.

---

### User Story 3 - Soft Delete Auxiliaries (Priority: P2)

As an Operator or Administrator, I want to delete an auxiliary using a soft delete mechanism so that they are removed from the active lists without permanently losing their historical association with tests.

**Why this priority**: Required to manage the list size without breaking historical test data.

**Independent Test**: Can be tested by deleting an auxiliary and verifying they no longer appear in the active list but remain in the database marked as deleted.

**Acceptance Scenarios**:

1. **Given** an existing auxiliary, **When** I delete the auxiliary, **Then** the auxiliary is soft-deleted (marked as deleted) and is no longer visible in the standard auxiliary list.

### Edge Cases

- What happens when a user tries to create an auxiliary without a name?
- How does the system handle concurrent edits to the same auxiliary record?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST allow Administrators and Operators to create new auxiliary records containing `full_name`.
- **FR-002**: System MUST automatically assign `id`, `created_at`, `modified_at`, and `is_active` (default true) to new auxiliary records.
- **FR-003**: System MUST provide a list view (table) of auxiliaries, similar to the users module, visible to Administrators and Operators.
- **FR-004**: System MUST allow Administrators and Operators to update the `full_name` and `is_active` status of an auxiliary via a modal dialog, where `created_at` and `modified_at` are displayed as read-only fields.
- **FR-005**: System MUST automatically update the `modified_at` timestamp when an auxiliary is updated.
- **FR-006**: System MUST allow Administrators and Operators to delete an auxiliary using a soft-delete mechanism (the record remains in the database but is marked as deleted).
- **FR-007**: System MUST NOT allow auxiliaries to log into the system (they do not have user accounts).
- **FR-008**: System MUST enforce unique `full_name` for all auxiliaries (including soft-deleted ones) and show an appropriate error message if a duplicate is attempted.

### Key Entities *(include if feature involves data)*

- **Auxiliary**: Represents a helper who can be assigned to tests. Key attributes: ID, Full Name (must be unique system-wide), Is Active (used for soft delete), Created At, Modified At.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Administrators and Operators can successfully perform CRUD operations on auxiliaries.
- **SC-002**: Deleted auxiliaries are no longer visible in the standard list but remain in the database (soft delete verified).
- **SC-003**: The Auxiliaries table matches the UI patterns of the Users table.

## Assumptions

- The soft delete mechanism will follow the `isActive` boolean flag pattern as used in the `users` table.
- Auxiliaries do not require email addresses or passwords.
