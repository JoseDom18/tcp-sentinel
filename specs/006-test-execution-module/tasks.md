# Tasks: Test Execution Module & Checkpoint Standards

**Input**: Design documents from `/specs/006-test-execution-module/`

**Prerequisites**: plan.md (required), spec.md (required), data-model.md, research.md, quickstart.md, contracts/test-execution-api.yaml

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Exact file paths are provided for every task.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Package and directory structure initialization for both backend and frontend.

- [x] T001 Create backend package structure in `backend/src/main/java/com/hefesto/tcpsentinel/testexecutionmanagement` (`domain/`, `application/port/in/`, `application/port/out/`, `application/service/`, `adapter/in/web/`, `adapter/out/persistence/`, `adapter/out/plcmanagement/`, `adapter/out/testconfigmanagement/`, `adapter/out/auxiliary/`)
- [x] T002 Create frontend feature directory structure in `frontend/src/features/test-execution` (`domain/`, `application/port/in/`, `application/port/out/`, `application/service/`, `adapter/in/components/`, `adapter/in/hooks/`, `adapter/in/pages/`, `adapter/out/api/`)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Database migrations and core domain entities required across stories.

**⚠️ CRITICAL**: Must be completed before user story implementation.

- [x] T003 [P] Create Liquibase changeset `005_add_checkpoint_standards.sql` in `backend/src/main/resources/db/changelog/changesets/005_add_checkpoint_standards.sql` extending `test_checkpoints` with `standard_type`, `target_value1`, `target_value2`
- [x] T004 [P] Create Liquibase changeset `006_create_test_execution_tables.sql` in `backend/src/main/resources/db/changelog/changesets/006_create_test_execution_tables.sql` creating `test_executions`, `execution_checkpoint_results`, and `test_execution_auxiliaries`
- [x] T005 Update `backend/src/main/resources/db/changelog/db.changelog-master.yaml` to include `005_add_checkpoint_standards.sql` and `006_create_test_execution_tables.sql`
- [x] T006 [P] Create `EvaluationStandard` value object and `StandardType` enum in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/domain/EvaluationStandard.java`
- [x] T007 [P] Create execution domain models (`TestExecution`, `ExecutionCheckpointResult`, `ExecutionStatus`) in `backend/src/main/java/com/hefesto/tcpsentinel/testexecutionmanagement/domain/TestExecution.java`

**Checkpoint**: Database schema and core domain entities ready.

---

## Phase 3: User Story 4 - Checkpoint Standards Configuration in Test Management (Priority: P2)

**Goal**: Allow test administrators to define evaluation standards (`STATE`, `>`, `<`, `=`, `>=`, `<=`, `BETWEEN`) for checkpoints linked to PLC variables.

**Independent Test**: Create/edit a test definition checkpoint requiring a PLC variable, set an evaluation standard (e.g. `BETWEEN 4.5 AND 6.0`), and verify persistence.

### Implementation for User Story 4

- [x] T008 [P] [US4] Update `Checkpoint` domain entity to include `EvaluationStandard` in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/domain/Checkpoint.java`
- [x] T009 [P] [US4] Update JPA persistence entity `CheckpointJpaEntity` with standard columns in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/adapter/out/persistence/CheckpointJpaEntity.java`
- [x] T010 [US4] Update backend Web DTOs and Controllers for checkpoint standards in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/adapter/in/web/CreateTestDefinitionController.java` and `UpdateTestDefinitionController.java`
- [x] T011 [P] [US4] Create frontend domain types for `EvaluationStandard` in `frontend/src/features/test-config-management/domain/EvaluationStandard.ts`
- [x] T012 [P] [US4] Create `CheckpointStandardForm` UI component in `frontend/src/features/test-config-management/adapter/in/components/CheckpointStandardForm.tsx`
- [x] T013 [US4] Integrate `CheckpointStandardForm` into `TestConfigDetailPage.tsx` and `TestConfigFormPage.tsx` in `frontend/src/features/test-config-management/adapter/in/pages/TestConfigDetailPage.tsx`

**Checkpoint**: Test definitions now store complete evaluation standards.

---

## Phase 4: User Story 1 - Test Execution Setup & Hardware Connection Check (Priority: P1) 🎯 MVP Step 1

**Goal**: Operators select a test definition preview, see auto-filled metadata (date/name), select or inline-create auxiliaries, and test PLC connection status (red/green focos) before starting.

**Independent Test**: Pick a test definition, verify auto-filled fields, create a new auxiliary inline, click "Probar conexión con PLC", and confirm start button unlocks when PLCs respond green.

### Implementation for User Story 1

- [x] T014 [P] [US1] Create backend `LoadPlcPort` & `TestPlcConnectionPort` in `backend/src/main/java/com/hefesto/tcpsentinel/testexecutionmanagement/application/port/out/TestPlcConnectionPort.java`
- [x] T015 [US1] Implement backend `PlcExecutionAdapter` calling `GetPlcUseCase` in `backend/src/main/java/com/hefesto/tcpsentinel/testexecutionmanagement/adapter/out/plcmanagement/PlcExecutionAdapter.java`
- [x] T016 [US1] Create backend `TestPlcConnectionService` and `TestPlcConnectionUseCase` in `backend/src/main/java/com/hefesto/tcpsentinel/testexecutionmanagement/application/service/TestPlcConnectionService.java`
- [x] T017 [US1] Create backend `TestPlcConnectionController` for `POST /api/v1/test-executions/plc/test-connection` in `backend/src/main/java/com/hefesto/tcpsentinel/testexecutionmanagement/adapter/in/web/TestPlcConnectionController.java`
- [x] T018 [P] [US1] Create backend `LoadAuxiliaryPort` & `CreateAuxiliaryPort` in `backend/src/main/java/com/hefesto/tcpsentinel/testexecutionmanagement/application/port/out/LoadAuxiliaryPort.java`
- [x] T019 [US1] Implement backend `AuxiliaryExecutionAdapter` calling `GetAuxiliaryUseCase` & `CreateAuxiliaryUseCase` in `backend/src/main/java/com/hefesto/tcpsentinel/testexecutionmanagement/adapter/out/auxiliary/AuxiliaryExecutionAdapter.java`
- [x] T020 [P] [US1] Create frontend ports & services for PLC connection check in `frontend/src/features/test-execution/application/port/in/TestPlcConnectionUseCase.ts` and `frontend/src/features/test-execution/application/service/TestPlcConnectionService.ts`
- [x] T021 [P] [US1] Create `TestSelectionStep` component in `frontend/src/features/test-execution/adapter/in/components/TestSelectionStep.tsx` rendering preview card and pre-filled date/operator fields
- [x] T022 [P] [US1] Create `PlcConnectionStep` component in `frontend/src/features/test-execution/adapter/in/components/PlcConnectionStep.tsx` with visual status indicators (focos red/green) and test trigger button
- [x] T023 [US1] Create `InlineAuxiliaryModal` component in `frontend/src/features/test-execution/adapter/in/components/InlineAuxiliaryModal.tsx` re-using auxiliary feature creation form inline

**Checkpoint**: Execution setup and PLC connection check fully functional.

---

## Phase 5: User Story 2 - Step-by-Step Checkpoint Execution & Evaluation (Priority: P1) 🎯 MVP Step 2

**Goal**: Navigate checkpoints sequentially, allow manual pass/fail notes, and execute automated PLC variable readings with countdown timer, audio alerts, 10s polling, standard evaluation, and retry/fail handling.

**Independent Test**: Complete a test run with manual checkpoints and automated PLC checkpoints, observing countdown timer audio, threshold evaluation, and summary completion calculation.

### Implementation for User Story 2

- [x] T024 [P] [US2] Create backend `ReadPlcRegisterPort` in `backend/src/main/java/com/hefesto/tcpsentinel/testexecutionmanagement/application/port/out/ReadPlcRegisterPort.java`
- [x] T025 [US2] Implement PLC reading logic in `PlcExecutionAdapter` in `backend/src/main/java/com/hefesto/tcpsentinel/testexecutionmanagement/adapter/out/plcmanagement/PlcExecutionAdapter.java`
- [x] T026 [US2] Create backend `ReadPlcVariableService` and `ReadPlcVariableUseCase` with standard evaluation logic (`STATE`, `>`, `<`, `=`, `>=`, `<=`, `BETWEEN`) in `backend/src/main/java/com/hefesto/tcpsentinel/testexecutionmanagement/application/service/ReadPlcVariableService.java`
- [x] T027 [US2] Create backend `ReadPlcVariableController` for `POST /api/v1/test-executions/plc/read-variable` in `backend/src/main/java/com/hefesto/tcpsentinel/testexecutionmanagement/adapter/in/web/ReadPlcVariableController.java`
- [x] T028 [P] [US2] Create backend `RecordCheckpointResultService` and `RecordCheckpointResultUseCase` in `backend/src/main/java/com/hefesto/tcpsentinel/testexecutionmanagement/application/service/RecordCheckpointResultService.java`
- [x] T029 [US2] Create backend `RecordCheckpointResultController` for `POST /api/v1/test-executions/{id}/checkpoints/{checkpointId}` in `backend/src/main/java/com/hefesto/tcpsentinel/testexecutionmanagement/adapter/in/web/RecordCheckpointResultController.java`
- [x] T030 [P] [US2] Create backend `CompleteTestExecutionService` calculating summary metrics (`passed_count`, `failed_count`, `skipped_count`, `overall_result`, `execution_duration_seconds`) in `backend/src/main/java/com/hefesto/tcpsentinel/testexecutionmanagement/application/service/CompleteTestExecutionService.java`
- [x] T031 [US2] Create backend `CompleteTestExecutionController` for `POST /api/v1/test-executions/{id}/complete` in `backend/src/main/java/com/hefesto/tcpsentinel/testexecutionmanagement/adapter/in/web/CompleteTestExecutionController.java`
- [x] T032 [P] [US2] Create frontend application ports and services for checkpoint execution, PLC polling, audio alerts, and completion in `frontend/src/features/test-execution/application/service/RecordCheckpointResultService.ts` and `CompleteTestExecutionService.ts`
- [x] T033 [US2] Create `CheckpointExecutionStep` component in `frontend/src/features/test-execution/adapter/in/components/CheckpointExecutionStep.tsx` supporting manual pass/fail, pre-reading delay timer with Web Audio tone, 10s max polling display, retry prompt, and comment input
- [x] T034 [US2] Create custom React hook `useTestExecution` in `frontend/src/features/test-execution/adapter/in/hooks/useTestExecution.ts` orchestrating wizard stepper state, countdown timer, Web Audio audio cues, and API service calls

**Checkpoint**: Core step-by-step test execution and summary completion loop functional.

---

## Phase 6: User Story 3 - Test Execution Snapshot & Soft Delete Archiving (Priority: P2)

**Goal**: Save immutable JSONB config snapshots on execution creation/completion, enforce soft-delete archiving (`is_archived = true`), and render execution history and PDF-ready detail views.

**Independent Test**: Complete a test run, verify JSONB snapshot data in DB, attempt archiving to confirm soft delete status, and view detail page layout.

### Implementation for User Story 3

- [x] T035 [P] [US3] Create backend `StartTestExecutionService` serializing `config_snapshot` JSONB from `LoadTestConfigPort` in `backend/src/main/java/com/hefesto/tcpsentinel/testexecutionmanagement/application/service/StartTestExecutionService.java`
- [x] T036 [US3] Create backend `StartTestExecutionController` for `POST /api/v1/test-executions` in `backend/src/main/java/com/hefesto/tcpsentinel/testexecutionmanagement/adapter/in/web/StartTestExecutionController.java`
- [x] T037 [P] [US3] Create backend `ArchiveTestExecutionService` enforcing soft-delete (`is_archived = true`, `archived_at = NOW()`) in `backend/src/main/java/com/hefesto/tcpsentinel/testexecutionmanagement/application/service/ArchiveTestExecutionService.java`
- [x] T038 [US3] Create backend `ArchiveTestExecutionController` for `DELETE /api/v1/test-executions/{id}` in `backend/src/main/java/com/hefesto/tcpsentinel/testexecutionmanagement/adapter/in/web/ArchiveTestExecutionController.java`
- [x] T039 [P] [US3] Create backend query controllers `GetTestExecutionsController` and `GetTestExecutionByIdController` in `backend/src/main/java/com/hefesto/tcpsentinel/testexecutionmanagement/adapter/in/web/GetTestExecutionsController.java`
- [x] T040 [P] [US3] Create frontend API adapter `testExecutionApiAdapter` implementing output ports in `frontend/src/features/test-execution/adapter/out/api/testExecutionApiAdapter.ts`
- [x] T041 [P] [US3] Create `TestExecutionWizardPage` in `frontend/src/features/test-execution/adapter/in/pages/TestExecutionWizardPage.tsx` integrating selection, connection, execution, and completion steps
- [x] T042 [P] [US3] Create `TestExecutionListPage` in `frontend/src/features/test-execution/adapter/in/pages/TestExecutionListPage.tsx` displaying execution history table with summary statistics (`passed_count`, `failed_count`) and archive action
- [x] T043 [P] [US3] Create `TestExecutionDetailPage` in `frontend/src/features/test-execution/adapter/in/pages/TestExecutionDetailPage.tsx` rendering structured, PDF-export-ready view of completed execution, readings, operator comments, and snapshot data

**Checkpoint**: Complete execution lifecycle, immutable snapshot, and soft delete archiving fully integrated.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Routing, documentation, and end-to-end verification.

- [x] T044 Register `/test-execution` routes in frontend router in `frontend/src/app/routes.tsx` (or main App router) and add navigation sidebar link in `frontend/src/features/layout/`
- [x] T045 Run backend test suite `./mvnw test -Dtest=com.hefesto.tcpsentinel.testexecutionmanagement.**` to verify all services and adapters pass
- [x] T046 Run frontend test suite `npm run test -- src/features/test-execution` to verify UI components and services
- [x] T047 Perform full manual verification scenario as documented in `specs/006-test-execution-module/quickstart.md`


---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - starts immediately.
- **Foundational (Phase 2)**: Depends on Phase 1 - BLOCKS all user story phases.
- **User Story 4 (Phase 3)**: Depends on Phase 2 - Adds evaluation standards to test config.
- **User Story 1 (Phase 4)**: Depends on Phase 2 & Phase 3 (needs evaluation standards in test definitions).
- **User Story 2 (Phase 5)**: Depends on Phase 4 (needs setup and connection check).
- **User Story 3 (Phase 6)**: Depends on Phase 5 (needs execution session data to archive and list).
- **Polish (Phase 7)**: Depends on all user stories complete.

### Parallel Opportunities

- Tasks marked `[P]` within the same phase can be implemented concurrently.
- Frontend components (`[P]`) and Backend services (`[P]`) can be developed simultaneously once ports are defined.

---

## Implementation Strategy

### MVP Scope (User Story 1 + User Story 2)

1. Complete Phase 1 (Setup) and Phase 2 (Foundational migrations 005 and 006).
2. Complete Phase 3 (US4: Evaluation Standards in Test Config).
3. Complete Phase 4 (US1: Execution Setup & PLC Connection Check) and Phase 5 (US2: Step-by-Step Execution & PLC Polling).
4. **STOP and VALIDATE**: Verify end-to-end execution flow.
5. Complete Phase 6 (US3: Snapshots, Soft-delete archiving, List/Detail pages) and Phase 7 (Polish).
