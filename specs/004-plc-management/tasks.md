# Tasks: PLC Management Module

**Input**: Design documents from `/specs/004-plc-management/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/api.md

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and database schema

- [ ] T001 Create Liquibase migration script for PLC tables in `backend/src/main/resources/db/changelog/changesets/003-plc-schema.sql`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core domain models and persistence that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T002 [P] Create `DataType` enum in `backend/src/main/java/com/turing/tcpsentinel/plcmanagement/domain/DataType.java`
- [ ] T003 Create `Plc` and `RegisterMapping` entities (Pure Domain) in `backend/src/main/java/com/turing/tcpsentinel/plcmanagement/domain/Plc.java` and `RegisterMapping.java`
- [ ] T004 [P] Create `PlcJpaEntity` and `RegisterMappingJpaEntity` in `backend/src/main/java/com/turing/tcpsentinel/plcmanagement/adapter/out/persistence/PlcJpaEntity.java`
- [ ] T005 [P] Create Spring Data repository interfaces in `backend/src/main/java/com/turing/tcpsentinel/plcmanagement/adapter/out/persistence/PlcRepository.java`
- [ ] T006 [P] Create segregated Out Ports (`SavePlcPort`, `LoadPlcPort`, `DeletePlcPort`, `ListPlcsPort`, `UpdatePlcPort`) in `backend/src/main/java/com/turing/tcpsentinel/plcmanagement/application/port/out/` and implement them in `PlcPersistenceAdapter.java`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Create a new PLC entry (Priority: P1) 🎯 MVP

**Goal**: As an administrator, I want to add a new PLC and its register mappings so that it can be used later in test configurations.

**Independent Test**: Fill out the PLC details (Name, IP, Port, Total Registers) and mappings, save it, verify HTTP 201 response and UI success.

### Implementation for User Story 1

- [ ] T007 [P] [US1] Create `RegisterPlcUseCase` interface and `RegisterPlcCommand` in `backend/src/main/java/com/turing/tcpsentinel/plcmanagement/application/port/in/RegisterPlcUseCase.java`
- [ ] T008 [US1] Implement `RegisterPlcService` ensuring validation of `totalExpectedRegisters` in `backend/src/main/java/com/turing/tcpsentinel/plcmanagement/application/service/RegisterPlcService.java`
- [ ] T009 [P] [US1] Create REST controller for `POST /api/plcs` in `backend/src/main/java/com/turing/tcpsentinel/plcmanagement/adapter/in/web/RegisterPlcController.java`
- [ ] T010 [P] [US1] Define frontend domain types (`Plc`, `RegisterMapping`) in `frontend/src/features/plc-management/domain/types.ts`
- [ ] T011 [P] [US1] Create API client interface and implementation for POST in `frontend/src/features/plc-management/adapter/out/RegisterPlcApiClient.ts`
- [ ] T012 [US1] Create frontend application service in `frontend/src/features/plc-management/application/service/PlcService.ts`
- [ ] T013 [US1] Build React component `PlcFormModal` reusing global modal components. It must dynamically render a table/grid with exactly `totalExpectedRegisters` rows. Si el usuario selecciona tipo `BOOLEAN` para una fila, esa fila debe expandirse (acordeón o sub-tabla) mostrando 16 sub-campos (bits 0 al 15) para permitir mapear alarmas/estados específicos por bit. Located in `frontend/src/features/plc-management/adapter/in/components/PlcFormModal.tsx`

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently.

---

## Phase 4: User Story 2 - View and Manage existing PLCs (Priority: P2)

**Goal**: As an administrator, I want to view a list of all registered PLCs, edit them, or delete them so that I can keep the PLC registry up to date.

**Independent Test**: View the PLC table, ensuring existing records are shown. Use Edit to modify a PLC and Delete to remove one.

### Implementation for User Story 2

- [ ] T014 [P] [US2] Create In Ports for Update, Delete, Get, and List in `backend/src/main/java/com/turing/tcpsentinel/plcmanagement/application/port/in/`
- [ ] T015 [US2] Implement segregated services (`UpdatePlcService`, `DeletePlcService`, `GetPlcService`, `ListPlcsService`) in `backend/src/main/java/com/turing/tcpsentinel/plcmanagement/application/service/`
- [ ] T016 [P] [US2] Create segregated REST controllers (`UpdatePlcController`, `DeletePlcController`, `GetPlcController`, `ListPlcsController`) in `backend/src/main/java/com/turing/tcpsentinel/plcmanagement/adapter/in/web/`
- [ ] T017 [P] [US2] Create segregated frontend API clients (`UpdatePlcApiClient`, `DeletePlcApiClient`, `GetPlcApiClient`, `ListPlcsApiClient`) in `frontend/src/features/plc-management/adapter/out/`
- [ ] T018 [US2] Create segregated frontend services for Read/Update/Delete in `frontend/src/features/plc-management/application/service/`
- [ ] T019 [US2] Build `PlcTable` component reusing global table components and standard action buttons (Edit/Delete). Located in `frontend/src/features/plc-management/adapter/in/components/PlcTable.tsx`
- [ ] T020 [US2] Create `PlcListPage` integrating the `PlcTable` and a page action button (FAB) that opens the `PlcFormModal` (from US1, now also supporting Edit mode). Located in `frontend/src/features/plc-management/adapter/in/pages/PlcListPage.tsx`
- [ ] T021 [US2] Register route for `/admin/plcs` to `PlcListPage` in `frontend/src/App.tsx`

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently.

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T022 [P] Create backend exception handlers for semantic HTTP errors (409 Conflict, 400 Bad Request) in `backend/src/main/java/com/turing/tcpsentinel/plcmanagement/adapter/in/web/GlobalExceptionHandler.java` (or append to existing)
- [ ] T023 Add toast notifications and error handling to frontend UI in `frontend/src/features/plc-management/adapter/in/pages/`
- [ ] T024 [P] Run End-to-End validation manually according to `quickstart.md`

---

## Dependencies & Execution Order

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2). Focuses on Creation.
- **User Story 2 (P2)**: Can start after Foundational (Phase 2). Best tested when US1 is complete (so there is data to view), or can be tested with DB seed data.

### Parallel Opportunities

- All models (Domain and JPA) can be created in parallel.
- Frontend API clients (`T011`, `T017`) can be written in parallel to backend REST Controllers (`T009`, `T016`).
- UI Components (`PlcFormModal`, `PlcTable`) can be developed simultaneously while backend logic is being implemented, using mock data.
