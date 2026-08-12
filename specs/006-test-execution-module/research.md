# Research & Architectural Decisions: Test Execution & Checkpoint Standards

## 1. Cross-Feature Communication Pattern

### Decision
Apply strict Hexagonal Architecture cross-feature invocation. The new `testexecutionmanagement` backend module defines required outbound ports (`LoadPlcPort`, `LoadTestConfigPort`, `LoadAuxiliaryPort`, `CreateAuxiliaryPort`, `TestPlcConnectionPort`, `ReadPlcRegisterPort`) in `application/port/out/`.

Outbound adapters located in `adapter/out/<target_feature>/` implement these ports by injecting and delegating to the `UseCase` input ports (`application/port/in/`) of the target features (`plcmanagement`, `testconfigmanagement`, `auxiliary`).

### Rationale
- Preserves absolute domain isolation and zero compile-time coupling between domain cores.
- Reuses existing application services and business logic without duplicating code or accessing internal persistence repositories directly.
- Aligns perfectly with the established pattern used in `testconfigmanagement` (e.g. `PlcAdapter` calling `GetPlcUseCase`).

### Alternatives Considered
- **Direct JPA repository joins across feature boundaries**: Rejected. Violates Hexagonal Architecture principles (Constitution Rule I & VII) and leaks domain boundaries.
- **REST/HTTP loopback calls between modules**: Rejected. Adds network overhead and serialization latency within a monolithic Spring Boot container.

---

## 2. Test Configuration Snapshot Strategy

### Decision
When a test execution session is created (`POST /api/v1/test-executions`), the system fetches the current `TestDefinition` domain object from `testconfigmanagement` via `LoadTestConfigPort`. The application service serializes the entire test definition (including checkpoints, assigned PLCs, variable addresses, and evaluation standards) into an immutable JSONB column (`config_snapshot`) in the `test_executions` table, along with `test_config_id` and `version`.

### Rationale
- Guarantees 100% auditability and historical fidelity.
- Edits or version increments in `testconfigmanagement` will never alter past test execution records.
- Facilitates fast retrieval of past test execution reports without needing complex historical version reconstitution joins.

### Alternatives Considered
- **Creating new database rows in `testconfigmanagement` on every edit**: Rejected. Adds schema overhead and litters configuration list views.
- **Referencing test_definition_id without snapshot**: Rejected. Violates spec requirement FR-013 (snapshot version required) and breaks auditability if definitions change.

---

## 3. Soft Delete (Archiving) Strategy

### Decision
Add `archived_at` (TIMESTAMP) and `is_archived` (BOOLEAN) fields to the `test_executions` table. Provide `DELETE /api/v1/test-executions/{id}` endpoint which triggers an application service `ArchiveTestExecutionUseCase` that sets `is_archived = true` and `archived_at = LocalDateTime.now()`. Hard SQL `DELETE` queries are prohibited for test execution records.

### Rationale
- Complies with FR-014 (no hard deletion allowed for test execution data).
- Allows operators and supervisors to archive old test runs from default list views while preserving raw database audit records.

---

## 4. Frontend Component & Feature Architecture (Strict Hexagonal)

### Decision
Structure the frontend feature in `frontend/src/features/test-execution/` replicating the strict hexagonal architecture present in `test-config-management`:
- `domain/`: Domain types (`TestExecution`, `ExecutionCheckpointResult`, `ExecutionStatus`, `EvaluationStandard`).
- `application/`:
  - `port/in/`: Input ports / Use cases (`StartTestExecutionUseCase.ts`, `RecordCheckpointResultUseCase.ts`, `CompleteTestExecutionUseCase.ts`, `TestPlcConnectionUseCase.ts`, `ReadPlcVariableUseCase.ts`, `ArchiveTestExecutionUseCase.ts`, `GetTestExecutionsUseCase.ts`, `GetTestExecutionByIdUseCase.ts`).
  - `port/out/`: Outbound ports / API contracts (`StartTestExecutionApiPort.ts`, `RecordCheckpointResultApiPort.ts`, `CompleteTestExecutionApiPort.ts`, `TestPlcConnectionApiPort.ts`, `ReadPlcVariableApiPort.ts`, `ArchiveTestExecutionApiPort.ts`, `GetTestExecutionsApiPort.ts`, `GetTestExecutionByIdApiPort.ts`).
  - `service/`: Application services (`StartTestExecutionService.ts`, `RecordCheckpointResultService.ts`, `CompleteTestExecutionService.ts`, `TestPlcConnectionService.ts`, `ReadPlcVariableService.ts`, `ArchiveTestExecutionService.ts`, `GetTestExecutionsService.ts`, `GetTestExecutionByIdService.ts`).
- `adapter/`:
  - `in/`:
    - `components/`: UI components (`TestSelectionStep.tsx`, `PlcConnectionStep.tsx`, `CheckpointExecutionStep.tsx`, `InlineAuxiliaryModal.tsx`).
    - `hooks/`: Custom React hooks (`useTestExecution.ts`) consuming application services.
    - `pages/`: Pages (`TestExecutionWizardPage.tsx`, `TestExecutionListPage.tsx`, `TestExecutionDetailPage.tsx`).
  - `out/api/`: API adapters (`testExecutionApiAdapter.ts`) implementing output ports.

### Rationale
- Complies 100% with Constitution Rule III for both frontend and backend.
- Separates use case abstractions (input ports), HTTP contracts (output ports), orchestrators (services), and UI elements/hooks (adapters).

---

## 5. Checkpoint Evaluation Standards in `test-config-management`

### Decision
Extend the `Checkpoint` entity in `testconfigmanagement` with an `EvaluationStandard` value object:
- `StandardType`: `STATE` (Boolean / ON-OFF), `GREATER_THAN` (`>`), `LESS_THAN` (`<`), `EQUAL` (`=`), `GREATER_OR_EQUAL` (`>=`), `LESS_OR_EQUAL` (`<=`), `BETWEEN`.
- `targetValue1`: String (e.g. "true", "25.5", "100").
- `targetValue2`: String (used for upper range bound when `BETWEEN` is selected).

Update Liquibase changelog (`db/changelog/changesets/006-add-checkpoint-standards.sql`), JPA entities (`CheckpointJpaEntity`), domain model, commands, web DTOs, and frontend form (`TestConfigFormPage`).

### Rationale
- Fully satisfies FR-015 and User Story 4.
- Provides a clean, flexible schema for both boolean and numerical evaluation rules.
