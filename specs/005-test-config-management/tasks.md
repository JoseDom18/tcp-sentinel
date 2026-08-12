# Tasks: Test Configuration Management Module

**Input**: Design documents from `/specs/005-test-config-management/`

**Prerequisites**: [plan.md](plan.md), [spec.md](spec.md), [data-model.md](data-model.md), [contracts/test-config-api.yaml](contracts/test-config-api.yaml), [research.md](research.md), [quickstart.md](quickstart.md)

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4, US5)
- Includes exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and feature workspace structure

- [x] T001 Verify feature workspace paths and documentation artifacts in `specs/005-test-config-management/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure, database schemas, and domain entities that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is comple- [x] T002 [P] Create Liquibase SQL migration file for `test_definitions`, `test_plcs`, and `test_checkpoints` tables in `backend/src/main/resources/db/changelog/changesets/004_create_test_config_tables.sql`
- [x] T003 [P] Create JPA Entity for `TestDefinition` in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/adapter/out/persistence/TestDefinitionJpaEntity.java`
- [x] T004 [P] Create JPA Entity for `TestCheckpoint` in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/adapter/out/persistence/TestCheckpointJpaEntity.java`
- [x] T005 [P] Create JPA Entity for `TestPlc` in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/adapter/out/persistence/TestPlcJpaEntity.java`
- [x] T006 Create Spring Data JPA Repository in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/adapter/out/persistence/TestDefinitionSpringDataRepository.java`
- [x] T007 Create domain models `TestDefinition`, `TestCheckpoint`, `TestPLC`, `TestDefinitionStatus` directly in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/domain/`
- [x] T008 [P] Create custom domain exceptions in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/domain/exception/TestConfigNotFoundException.java` and `TestExecutionHistoryExistsException.java`
- [x] T009 [P] Create TypeScript domain models & types directly in `frontend/src/features/test-config-management/domain/TestDefinition.ts`, `TestCheckpoint.ts`, and `types.ts`
- [x] T010 [P] Create frontend application ports `TestConfigUseCase.ts` and `TestConfigRepositoryPort.ts` in `frontend/src/features/test-config-management/application/port/in/` and `port/out/`
t/`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Create Test Definition with PLC Association and Ordered Checkpoints (Priority: P1) 🎯 MVP

**Goal**: Enable Administrators to create a test definition with name, description, assigned PLCs, and ordered checkpoints (with optional PLC variable mappings).

**Independent Test**: Create a test definition ("Anticolisión"), assign 1 or 2 PLCs, add 2 ordered checkpoints (one visual/manual, one linked to a PLC variable), save it, and verify full metadata and checkpoint ordering are preserved.

- [x] T011 [P] [US1] Create outbound ports `SaveTestDefinitionPort.java` and `LoadPlcPort.java` in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/application/port/out/`
- [x] T012 [P] [US1] Create inbound port `CreateTestDefinitionUseCase.java` and immutable command `CreateTestDefinitionCommand.java` in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/application/port/in/`
- [x] T013 [US1] Implement `TestDefinitionPersistenceAdapter.java` save methods in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/adapter/out/persistence/`
- [x] T014 [US1] Implement `@Transactional` `CreateTestDefinitionService.java` with validation in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/application/service/`
- [x] T015 [US1] Implement `CreateTestDefinitionController.java` with inner Java records (`CreateTestDefinitionRequest`, `TestDefinitionResponse`) in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/adapter/in/web/`
- [x] T016 [P] [US1] Create frontend API client method `createTestDefinition` in `frontend/src/features/test-config-management/adapter/out/api/testConfigApiClient.ts`
- [x] T017 [US1] Implement `CheckpointItem.tsx` component in `frontend/src/features/test-config-management/adapter/in/components/`
- [x] T018 [US1] Implement `CheckpointList.tsx` component in `frontend/src/features/test-config-management/adapter/in/components/`
- [x] T019 [US1] Implement `TestConfigFormModal.tsx` reusing global UI component `BaseModal.tsx` in `frontend/src/features/test-config-management/adapter/in/components/`
- [x] T020 [US1] Integrate creation service hook `useTestConfigManagement.ts` in `frontend/src/features/test-config-management/application/service/`

**Checkpoint**: At this point, User Story 1 (MVP) is fully functional and testable independently

---

## Phase 4: User Story 2 - View and Search Test Definitions (Priority: P1)

**Goal**: Display a list of existing test definitions with name, description, assigned PLCs, checkpoint count, status, and filter by name or PLC.

**Independent Test**: Open the Test Configuration list page, view summary indicators for all created tests, and filter by test name or assigned PLC.

- [x] T021 [P] [US2] Create outbound port `LoadTestDefinitionPort.java` in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/application/port/out/`
- [x] T022 [P] [US2] Create inbound queries `GetTestDefinitionsQuery.java` and `GetTestDefinitionByIdQuery.java` in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/application/port/in/`
- [x] T023 [US2] Implement search/pagination queries in `TestDefinitionPersistenceAdapter.java`
- [x] T024 [US2] Implement `GetTestDefinitionsService.java` and `GetTestDefinitionByIdService.java` in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/application/service/`
- [x] T025 [US2] Implement `GetTestDefinitionsController.java` and `GetTestDefinitionByIdController.java` with inner Java records in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/adapter/in/web/`
- [x] T026 [P] [US2] Add navigation item for Test Configuration (`rolesAllowed: ['ADMINISTRADOR']`) in `frontend/src/features/layout/domain/menuItems.ts`
- [x] T027 [P] [US2] Register protected route `/admin/test-config` guarded by `role === 'ADMINISTRADOR'` in `frontend/src/App.tsx`
- [x] T028 [US2] Implement `TestConfigListPage.tsx` featuring header primary action button "Crear nuevo test" (launching `TestConfigFormModal.tsx`) and displaying configured test definitions by reusing global UI component `DataTable.tsx` in `frontend/src/features/test-config-management/adapter/in/pages/TestConfigListPage.tsx`
- [x] T029 [US2] Implement `TestConfigDetailPage.tsx` in `frontend/src/features/test-config-management/adapter/in/pages/TestConfigDetailPage.tsx`

**Checkpoint**: At this point, User Stories 1 AND 2 work together seamlessly

---

## Phase 5: User Story 3 - Edit Test Definition with Data Safety Safeguards (Priority: P2)

**Goal**: Allow editing test definitions while automatically spawning a new version (`v+1`) if the test has historical operator execution records.

**Independent Test**: Edit an unexecuted test (direct update) versus editing an executed test (spawns `v2`, keeping `v1` and historical execution logs untouched).

- [x] T030 [P] [US3] Create outbound port `CheckTestExecutionHistoryPort.java` in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/application/port/out/`
- [x] T031 [P] [US3] Create inbound port `UpdateTestDefinitionUseCase.java` and command `UpdateTestDefinitionCommand.java` in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/application/port/in/`
- [x] T032 [US3] Implement `UpdateTestDefinitionService.java` to enforce automatic version increment (`v+1`) if `CheckTestExecutionHistoryPort` detects execution history in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/application/service/`
- [x] T033 [US3] Implement `UpdateTestDefinitionController.java` with inner Java records (`UpdateTestDefinitionRequest`, `TestDefinitionDetailResponse`) in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/adapter/in/web/`
- [x] T034 [US3] Update `TestConfigFormModal.tsx` to support edit mode and display versioning notification dialogs in `frontend/src/features/test-config-management/adapter/in/components/`

**Checkpoint**: Editing executed tests creates new versions without corrupting past audit logs

---

## Phase 6: User Story 4 - Delete / Archive Test Definition Safely & PLC Disassociation Safeguard (Priority: P2)

**Goal**: Enable soft-deleting/archiving executed tests, hard-deleting draft tests, and blocking PLC deletion in `DeletePlcService` if linked to any test definition.

**Independent Test**: Delete an unexecuted test (hard delete) versus an executed test (soft-delete/archive). Also attempt deleting a PLC assigned to a test via `DeletePlcService` and verify deletion is blocked.

- [x] T035 [P] [US4] Create outbound ports `DeleteTestDefinitionPort.java` and `UpdateTestDefinitionStatePort.java` in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/application/port/out/`
- [x] T036 [P] [US4] Create inbound port `DeleteTestDefinitionUseCase.java` in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/application/port/in/`
- [x] T037 [US4] Implement `DeleteTestDefinitionService.java` to hard-delete unexecuted tests or soft-delete (`ARCHIVED`) executed tests in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/application/service/`
- [x] T038 [US4] Implement `DeleteTestDefinitionController.java` in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/adapter/in/web/`
- [x] T039 [P] [US4] Create outbound port `CheckPlcTestAssociationPort.java` in `backend/src/main/java/com/hefesto/tcpsentinel/plcmanagement/application/port/out/` and implement in `TestDefinitionPersistenceAdapter.java`
- [x] T040 [US4] Update `DeletePlcService.java` in `backend/src/main/java/com/hefesto/tcpsentinel/plcmanagement/application/service/` to inject `CheckPlcTestAssociationPort` and block PLC deletion if linked to a test
- [x] T041 [US4] Integrate deletion confirmation dialog reusing global UI component `ConfirmModal.tsx` in `frontend/src/features/test-config-management/adapter/in/components/`

**Checkpoint**: Safe deletion and cross-module PLC integrity checks are active

---

## Phase 7: User Story 5 - Reorder Test Checkpoints (Priority: P3)

**Goal**: Provide visual drag-and-drop handles and accessible Move Up / Move Down controls to reorder checkpoints and persist sequence indices (`1..N`).

**Independent Test**: Create 3 checkpoints, reorder position 3 to 1 using drag handle or Move Up button, save, and verify sequence order is updated for operator presentation.

- [x] T042 [P] [US5] Create inbound port `ReorderCheckpointsUseCase.java` and command `ReorderCheckpointsCommand.java` in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/application/port/in/`
- [x] T043 [US5] Implement `ReorderCheckpointsService.java` to update sequence order indices (`1..N`) in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/application/service/`
- [x] T044 [US5] Implement `ReorderTestCheckpointsController.java` with inner Java record `ReorderCheckpointsRequest` in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/adapter/in/web/`
- [x] T045 [US5] Add drag-and-drop handles and Move Up / Move Down buttons to `CheckpointList.tsx` and `CheckpointItem.tsx` in `frontend/src/features/test-config-management/adapter/in/components/`

**Checkpoint**: All user stories are independently functional and fully implemented

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Assembly configuration, documentation, and final end-to-end validation

- [x] T046 Wire package-private `@Configuration` class `TestConfigManagementConfiguration.java` in `backend/src/main/java/com/hefesto/tcpsentinel/testconfigmanagement/` to assemble services and adapters without Spring stereotyping annotations
- [x] T047 Execute end-to-end scenario validation following [quickstart.md](quickstart.md)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Can start immediately.
- **Foundational (Phase 2)**: Depends on Setup - BLOCKS all user stories.
- **User Stories (Phases 3-7)**: All depend on Foundational phase completion. Proceed in priority order (US1 → US2 → US3 → US4 → US5).
- **Polish (Phase 8)**: Depends on completion of all user stories.

### Parallel Opportunities

- Tasks marked `[P]` within a phase can run in parallel (different files, no dependencies).
- Foundational entities (T003-T005) and exceptions (T008-T010) can be created in parallel.
- Outbound/inbound ports within each user story can be written in parallel.

---

## Implementation Strategy

### MVP First (User Story 1 Only)
1. Complete Phase 1 & Phase 2 (Foundational setup & entities).
2. Complete Phase 3 (User Story 1: Create Test Definition).
3. **VALIDATE MVP**: Verify test definition creation with assigned PLCs and ordered checkpoints.

### Incremental Delivery
1. Foundation -> MVP (US1: Create Test) -> US2 (View/Search) -> US3 (Versioned Edits) -> US4 (Safe Deletion & PLC Guard) -> US5 (Reordering).
