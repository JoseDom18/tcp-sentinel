# Tasks: Auxiliaries CRUD

**Input**: Design documents from `/specs/003-auxiliaries-crud/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/api.md

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Backend**: `backend/src/main/java/com/hefesto/tcpsentinel/auxiliary/`
- **Frontend**: `frontend/src/features/auxiliary/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create base feature directories for backend in `backend/src/main/java/com/hefesto/tcpsentinel/auxiliary/`
- [x] T002 Create base feature directories for frontend in `frontend/src/features/auxiliary/`
- [x] T003 Create Liquibase changelog in `backend/src/main/resources/db/changelog/002-create-auxiliaries-table.sql` and include in `db.changelog-master.yaml`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T004 Implement `Auxiliary` domain entity in `backend/src/main/java/com/hefesto/tcpsentinel/auxiliary/domain/Auxiliary.java`
- [x] T005 [P] Implement `AuxiliaryJpaEntity` and `AuxiliaryRepository` (Spring Data JPA) in `backend/src/main/java/com/hefesto/tcpsentinel/auxiliary/adapter/out/persistence/`
- [x] T006 [P] Define TypeScript domain interfaces (`Auxiliary`) in `frontend/src/features/auxiliary/domain/Auxiliary.ts`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Create and View Auxiliaries (Priority: P1) 🎯 MVP

**Goal**: As an Operator or Administrator, I want to be able to create a new auxiliary and view the list of existing auxiliaries.

**Independent Test**: Can be fully tested by creating an auxiliary record through the UI and verifying it appears in the list view.

### Implementation for User Story 1 (Backend)

- [x] T007 [US1] Create Commands/Queries (`CreateAuxiliaryCommand`, `ListAuxiliariesQuery`) and Input Ports (`CreateAuxiliaryUseCase`, `ListAuxiliariesUseCase`) in `backend/src/main/java/com/hefesto/tcpsentinel/auxiliary/application/port/in/`
- [x] T008 [P] [US1] Create Output Ports (`SaveAuxiliaryPort`, `LoadAuxiliariesPort`) in `backend/src/main/java/com/hefesto/tcpsentinel/auxiliary/application/port/out/`
- [x] T009 [US1] Implement separate services `CreateAuxiliaryService` and `ListAuxiliariesService` in `backend/src/main/java/com/hefesto/tcpsentinel/auxiliary/application/service/`
- [x] T010 [P] [US1] Implement Persistence Adapter (`AuxiliaryPersistenceAdapter`) mapping to JPA repository in `backend/src/main/java/com/hefesto/tcpsentinel/auxiliary/adapter/out/persistence/`
- [x] T011 [US1] Implement segmented Web Controllers `CreateAuxiliaryController` (POST) and `ListAuxiliariesController` (GET) in `backend/src/main/java/com/hefesto/tcpsentinel/auxiliary/adapter/in/web/`

### Implementation for User Story 1 (Frontend)

- [x] T012 [P] [US1] Create frontend Out Ports (`CreateAuxiliaryApiPort`, `ListAuxiliariesApiPort`) and implement separate API Adapters for create and list in `frontend/src/features/auxiliary/adapter/out/api/`
- [x] T013 [P] [US1] Create frontend In Ports (`CreateAuxiliaryUseCase`, `ListAuxiliariesUseCase`) and implement separate Services (`CreateAuxiliaryService`, `ListAuxiliariesService`) in `frontend/src/features/auxiliary/application/`
- [x] T014 [US1] Implement UI Table component to list Auxiliaries in `frontend/src/features/auxiliary/adapter/in/ui/components/AuxiliaryTable.tsx`
- [x] T015 [US1] Implement UI Modal component to create Auxiliaries in `frontend/src/features/auxiliary/adapter/in/ui/components/AuxiliaryModal.tsx`
- [x] T016 [US1] Integrate Table and Modal into the main page `frontend/src/features/auxiliary/adapter/in/ui/pages/AuxiliariesPage.tsx`, add its route, and add the Auxiliaries link to the Sidebar navigation.

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently.

---

## Phase 4: User Story 2 - Edit Auxiliaries (Priority: P2)

**Goal**: As an Operator or Administrator, I want to edit an existing auxiliary's details via a modal.

**Independent Test**: Can be tested by selecting an existing auxiliary, modifying their name or active status in the modal, and verifying the changes are saved.

### Implementation for User Story 2

- [x] T017 [P] [US2] Backend: Add `UpdateAuxiliaryCommand`, `UpdateAuxiliaryUseCase`, `UpdateAuxiliaryPort` and implement `UpdateAuxiliaryService.java`
- [x] T018 [US2] Backend: Implement segmented Web Controller `UpdateAuxiliaryController` (PUT)
- [x] T019 [P] [US2] Frontend: Create `UpdateAuxiliaryApiPort`, API Adapter, and `UpdateAuxiliaryService`.
- [x] T020 [US2] Frontend: Update `AuxiliaryModal.tsx` to support editing (pre-filling data, handling `created_at` and `modified_at` as read-only, and logic for the `isActive` toggle button).
- [x] T021 [US2] Frontend: Connect edit action from `AuxiliaryTable.tsx` to the `AuxiliaryModal.tsx`.

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently.

---

## Phase 5: User Story 3 - Soft Delete Auxiliaries (Priority: P2)

**Goal**: As an Operator or Administrator, I want to delete an auxiliary using a soft delete mechanism (isActive = false).

**Independent Test**: Can be tested by deleting an auxiliary and verifying they no longer appear in the active list.

### Implementation for User Story 3

- [x] T022 [P] [US3] Backend: Add `DeleteAuxiliaryCommand`, `DeleteAuxiliaryUseCase`, `DeleteAuxiliaryPort` and implement `DeleteAuxiliaryService.java` (using `isActive = false`).
- [x] T023 [US3] Backend: Implement segmented Web Controller `DeleteAuxiliaryController` (DELETE)
- [x] T024 [P] [US3] Frontend: Create `DeleteAuxiliaryApiPort`, API Adapter, and `DeleteAuxiliaryService`.
- [x] T025 [US3] Frontend: Implement delete action in `AuxiliaryTable.tsx` (e.g., con ventana de confirmación).

**Checkpoint**: All user stories should now be independently functional.

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T026 Check global error handling (GlobalExceptionHandler) handles unique constraint violations properly.
- [x] T027 Code cleanup and ensure strict compliance with Hexagonal Architecture.
- [x] T028 Validate functionality against `quickstart.md` UI/API scenarios.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in sequential order (US1 → US2 → US3) since Edit and Delete depend on Create/View.

### Implementation Strategy

#### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 (Create & View) → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 (Edit) → Test independently → Deploy/Demo
4. Add User Story 3 (Soft Delete) → Test independently → Deploy/Demo
5. Run final Polish tasks.
