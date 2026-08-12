# Data Model: Test Configuration Management Module

**Feature**: [005-test-config-management](spec.md) | **Date**: 2026-08-10

## Domain Entities & Value Objects

```mermaid
erDiagram
    TestDefinition ||--o{ TestPLC : "assigns"
    TestDefinition ||--o{ TestCheckpoint : "contains (ordered 1..N)"
    TestPLC }o--|| PLC : "references"
    TestCheckpoint }o--o| PLC : "maps target PLC (optional)"
    TestCheckpoint }o--o| PLCVariable : "maps target Variable (optional)"
    TestDefinition ||--o{ TestExecutionRecord : "executed in past (external)"

    TestDefinition {
        UUID id PK
        String name
        String description
        Integer version
        Enum status "DRAFT | ACTIVE | ARCHIVED"
        Instant createdAt
        Instant updatedAt
    }

    TestPLC {
        UUID testDefinitionId PK, FK
        UUID plcId PK, FK
    }

    TestCheckpoint {
        UUID id PK
        UUID testDefinitionId FK
        String prompt
        Integer sequenceOrder
        Boolean isPlcRequired
        UUID mappedPlcId FK
        UUID mappedPlcVariableId FK
    }
```

---

## Entity Details & Validation Invariants

### 1. `TestDefinition` (Aggregate Root)
- **Attributes**:
  - `id` (`TestDefinitionId`): UUID, immutable.
  - `name`: Non-blank string, max 100 chars.
  - `description`: Optional string, max 500 chars.
  - `version`: Positive integer (>= 1).
  - `status`: `TestDefinitionStatus` (`DRAFT`, `ACTIVE`, `ARCHIVED`).
  - `createdAt`: Instant, set on creation.
  - `updatedAt`: Instant, updated on modification.
- **Invariants**:
  - `name` cannot be null or empty.
  - Structural edits on `ACTIVE` definitions with existing `TestExecutionRecord` history MUST trigger automatic version increment (new `TestDefinition` created with `version = current.version + 1`).
  - Cannot be hard-deleted if associated with any `TestExecutionRecord`.

### 2. `TestPLC` (Junction Entity)
- **Attributes**:
  - `testDefinitionId`: UUID, FK to `test_definitions.id`.
  - `plcId`: UUID, FK to `plcs.id`.
- **Invariants**:
  - Composite primary key (`test_definition_id`, `plc_id`).
  - Removing a `TestPLC` requires clearing any `TestCheckpoint` mappings that reference that `plcId`.

### 3. `TestCheckpoint` (Entity within TestDefinition Aggregate)
- **Attributes**:
  - `id` (`TestCheckpointId`): UUID, immutable.
  - `testDefinitionId`: UUID, FK to `test_definitions.id`.
  - `prompt`: Non-blank string, max 300 chars.
  - `sequenceOrder`: Positive integer (1..N).
  - `isPlcRequired`: Boolean flag indicating if variable consultation is required.
  - `mappedPlcId`: Optional UUID of assigned target PLC.
  - `mappedPlcVariableId`: Optional UUID of target PLC variable.
- **Invariants**:
  - `sequenceOrder` must be contiguous integers starting from 1 up to N per `TestDefinition`.
  - If `isPlcRequired` is `true`:
    - `mappedPlcId` and `mappedPlcVariableId` MUST NOT be null.
    - `mappedPlcId` MUST be present in the parent test's assigned PLCs list.
  - If `isPlcRequired` is `false`:
    - `mappedPlcId` and `mappedPlcVariableId` MUST be null.

---

## State Transition Lifecycle

```mermaid
stateDiagram-v2
    [*] --> DRAFT : Created by Administrator
    DRAFT --> ACTIVE : Published for Operators
    ACTIVE --> ACTIVE : Structural Edit (No execution history)
    ACTIVE --> ACTIVE : Structural Edit (Has history -> Spawns v+1, old version -> ARCHIVED)
    DRAFT --> [*] : Hard Deleted (No execution history)
    ACTIVE --> ARCHIVED : Soft Deleted (Has execution history)
    ARCHIVED --> [*] : Preserved indefinitely for audit
```

---

## Liquibase ChangeSet Schema (`.sql`)

```sql
-- Liquibase ChangeSet: 004_create_test_config_tables.sql
-- Author: hefesto
-- Description: Create tables for Test Configuration Management module

CREATE TABLE test_definitions (
    id UUID PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description VARCHAR(500),
    version INT NOT NULL DEFAULT 1,
    status VARCHAR(20) NOT NULL DEFAULT 'DRAFT',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL
);

CREATE TABLE test_plcs (
    test_definition_id UUID NOT NULL REFERENCES test_definitions(id) ON DELETE CASCADE,
    plc_id UUID NOT NULL REFERENCES plcs(id) ON DELETE RESTRICT,
    PRIMARY KEY (test_definition_id, plc_id)
);

CREATE TABLE test_checkpoints (
    id UUID PRIMARY KEY,
    test_definition_id UUID NOT NULL REFERENCES test_definitions(id) ON DELETE CASCADE,
    prompt VARCHAR(300) NOT NULL,
    sequence_order INT NOT NULL,
    is_plc_required BOOLEAN NOT NULL DEFAULT FALSE,
    mapped_plc_id UUID REFERENCES plcs(id) ON DELETE SET NULL,
    mapped_plc_variable_id UUID REFERENCES plc_variables(id) ON DELETE SET NULL,
    CONSTRAINT uq_test_checkpoint_order UNIQUE (test_definition_id, sequence_order)
);

CREATE INDEX idx_test_definitions_status ON test_definitions(status);
CREATE INDEX idx_test_checkpoints_test_def ON test_checkpoints(test_definition_id);
```
