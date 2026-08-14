# Data Model & Domain Definitions: Test Execution History Module

## Domain Entities & Models

### 1. TestExecutionRecord (Frontend & Backend)

Represents a completed or aborted test run record in the system.

- **id**: `UUID` (Primary Identifier)
- **testDefinitionId**: `UUID` (Reference to the test definition)
- **testDefinitionVersion**: `integer` (Version of the test configuration at runtime)
- **status**: `String / Enum` (`COMPLETED`, `ABORTED`, `IN_PROGRESS`)
- **overallResult**: `String / Enum` (`PASSED`, `FAILED`, `ABORTED`)
- **executionDate**: `LocalDateTime / ISO-8601 String` (Timestamp when test was executed)
- **operatorId**: `UUID` (ID of the user who executed the test)
- **operatorName**: `String` (Full name of the operator)
- **totalCheckpoints**: `integer` (Total number of checkpoints evaluated)
- **passedCount**: `integer` (Number of passed checkpoints)
- **failedCount**: `integer` (Number of failed checkpoints)
- **skippedCount**: `integer` (Number of skipped checkpoints)
- **executionDurationSeconds**: `Integer` (Duration of the test execution in seconds)
- **isArchived**: `boolean` (Flag indicating if the test run is logically archived)
- **archivedAt**: `LocalDateTime / ISO-8601 String` (Timestamp when archived, null if active)
- **startedAt**: `LocalDateTime / ISO-8601 String` (Start timestamp)
- **completedAt**: `LocalDateTime / ISO-8601 String` (Completion timestamp)
- **checkpointResults**: `List<CheckpointExecutionResult>` (Step-by-step checkpoint results)

---

### 2. CheckpointExecutionResult

Represents the evaluation outcome of an individual step/checkpoint.

- **id**: `UUID`
- **checkpointId**: `UUID`
- **checkpointTitle**: `String`
- **stepOrder**: `integer`
- **variableName**: `String`
- **plcRegisterAddress**: `String`
- **expectedValue**: `String`
- **actualReadValue**: `String`
- **status**: `String` (`PASSED`, `FAILED`, `SKIPPED`)
- **evaluatedAt**: `LocalDateTime / ISO-8601 String`

---

## State Transition Diagram

```mermaid
stateDiagram-v2
    [*] --> ActiveExecution : Test Execution Completed / Aborted
    ActiveExecution --> ArchivedExecution : Admin clicks "Archive" (is_archived = true)
    ArchivedExecution --> [*] : Record Retained Permanently (No Physical Deletion)
```

---

## API DTO Contracts

### GET /api/test-executions

- **Query Parameters**: `includeArchived=false` (boolean)
- **Response**: `200 OK` -> `List<TestExecutionResponse>`

### GET /api/test-executions/{id}

- **Path Parameters**: `id` (UUID)
- **Response**: `200 OK` -> `TestExecutionResponse`

### DELETE /api/test-executions/{id} (Logical Archive)

- **Path Parameters**: `id` (UUID)
- **Response**: `204 No Content`
