# Research: Test Configuration Management Module

**Feature**: [005-test-config-management](spec.md) | **Date**: 2026-08-10

## Technical Decisions & Rationale

### Decision 1: Versioning Strategy for Executed Test Definitions
- **Decision**: When an Administrator modifies structural elements of a `TestDefinition` that possesses past operator execution history (`TestExecutionRecord`), the system creates a new incremental version (e.g. `v2`) as the active template for future tests. The original version (e.g. `v1`) remains preserved unchanged to support historical log integrity.
- **Rationale**: Direct structural edits on executed tests corrupt historical execution logs and audit trails. Automatic versioning guarantees historical immutability without forcing manual cloning workflows on administrators.
- **Alternatives Considered**:
  - *Direct Mutation with Restricted Edits*: Restricting structural edits (locking checkpoints and variable mappings) while allowing title edits. Rejected because administrators frequently need to clarify checkpoint prompts or adjust questions on active tests.
  - *Manual Cloning*: Requiring administrators to manually duplicate a test into a new definition. Rejected due to poor UX and redundant manual effort.

### Decision 2: Soft Deletion vs. Hard Deletion Criteria
- **Decision**: Before deleting a `TestDefinition`, the backend checks for existing execution records via `CheckTestExecutionHistoryPort`. If past records exist, physical hard deletion is blocked and the status is updated to `ARCHIVED` (soft delete), hiding it from active test listings while preserving audit trails. If no execution records exist, a cascade hard deletion permanently removes the draft test template, its checkpoints, and PLC associations.
- **Rationale**: Protects compliance and operational audit trails while allowing cleanup of unneeded draft/test configurations.
- **Alternatives Considered**:
  - *Universal Hard Delete with Cascade*: Rejected because deleting executed tests causes dangling foreign key errors or destroys historical audit compliance.
  - *Universal Soft Delete*: Rejected because draft test templates never used in production should be cleanly removable.

### Decision 3: Assigned PLC Variable Scoping & Disassociation Workflow
- **Decision**: Checkpoint PLC variable selection is strictly scoped to the PLCs explicitly assigned to the `TestDefinition`. If an assigned PLC is removed from a test definition during editing, the frontend displays a confirmation dialog detailing all affected checkpoints. Upon confirmation, the backend/frontend clears the `mappedPlcId` and `mappedPlcVariableId` for those checkpoints (reverting them to manual visual verification steps).
- **Rationale**: Prevents tests from referencing hardware variables outside their assigned target PLCs and ensures clear admin intent when hardware scope changes.
- **Alternatives Considered**:
  - *Global Variable Selection*: Allowing checkpoints to pick any system PLC variable. Rejected because it creates hidden hardware dependencies.
  - *Blocking PLC Removal*: Preventing PLC removal until checkpoints are manually unmapped. Rejected due to unnecessary UI friction.

### Decision 4: Checkpoint Reordering Interaction
- **Decision**: Frontend checkpoint list implements visual Drag-and-Drop handles alongside accessible Move Up / Move Down controls. Sequence position indices (`1..N`) are maintained in local state and persisted upon save.
- **Rationale**: Provides intuitive visual drag-and-drop while remaining fully compliant with keyboard accessibility standards.
- **Alternatives Considered**:
  - *Drag-and-Drop Only*: Rejected due to accessibility limitations for keyboard-only users.
