# Tasks: Operator Registration

**Input**: Design documents from `/specs/002-operator-registration/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/api-contracts.md

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Ensure project structure matches plan (sub-packages for hexagonal layout) in `backend/` and `frontend/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T002 Convert Liquibase changeset to pure SQL in `backend/src/main/resources/db/changelog/changesets/001_create_users_table.sql` (and update master.yaml) per Constitution v1.13.0
- [ ] T003 [P] Create Reusable generic DataTable component in `frontend/src/common/adapter/in/ui/DataTable.tsx`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Administrator prepares an operator account (Priority: P1) 🎯 MVP

**Goal**: Admin creates a preliminary user record providing username and role.

**Independent Test**: An admin can open the modal, submit a username/role, and the API returns 201 Created.

### Implementation for User Story 1

- [ ] T004 [P] [US1] Create CreateUserCommand and CreateUserUseCase in `backend/src/main/java/com/hefesto/tcpsentinel/users/application/port/in/`
- [ ] T005 [P] [US1] Create SaveUserPort in `backend/src/main/java/com/hefesto/tcpsentinel/users/application/port/out/SaveUserPort.java`
- [ ] T006 [US1] Implement CreateUserService in `backend/src/main/java/com/hefesto/tcpsentinel/users/application/service/CreateUserService.java`
- [ ] T007 [P] [US1] Create CreateUserController in `backend/src/main/java/com/hefesto/tcpsentinel/users/adapter/in/web/CreateUserController.java`
- [ ] T008 [P] [US1] Create UserJpaEntity mapping in `backend/src/main/java/com/hefesto/tcpsentinel/users/adapter/out/persistence/UserJpaEntity.java`
- [ ] T009 [US1] Implement SaveUserPersistenceAdapter in `backend/src/main/java/com/hefesto/tcpsentinel/users/adapter/out/persistence/SaveUserPersistenceAdapter.java`
- [ ] T010 [P] [US1] Create Admin UI modal in `frontend/src/users/adapter/in/ui/CreateUserModal.tsx`
- [ ] T011 [US1] Integrate Admin UI modal with CreateUser API in `frontend/src/users/adapter/out/api/UsersApi.ts`

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Operator claims and sets up their account (Priority: P1)

**Goal**: Operator validates their assigned username and sets up password to activate account.

**Independent Test**: Operator clicks New User, enters inactive username, sees form, fills password, submits and succeeds.

### Implementation for User Story 2

- [ ] T012 [P] [US2] Create ValidateUsernameCommand and SetupAccountCommand in `backend/src/main/java/com/hefesto/tcpsentinel/auth/application/port/in/`
- [ ] T013 [P] [US2] Create FindUserByUsernamePort and UpdateUserPort in `backend/src/main/java/com/hefesto/tcpsentinel/auth/application/port/out/`
- [ ] T014 [US2] Implement OperatorSetupService in `backend/src/main/java/com/hefesto/tcpsentinel/auth/application/service/OperatorSetupService.java` (including inactive constraint logic)
- [ ] T015 [P] [US2] Create ValidateUsernameController and SetupAccountController in `backend/src/main/java/com/hefesto/tcpsentinel/auth/adapter/in/web/`
- [ ] T016 [US2] Implement AuthPersistenceAdapter in `backend/src/main/java/com/hefesto/tcpsentinel/auth/adapter/out/persistence/AuthPersistenceAdapter.java`
- [ ] T017 [P] [US2] Create "Nuevo Usuario" login modal in `frontend/src/auth/adapter/in/ui/OperatorSetupModal.tsx`
- [ ] T018 [US2] Integrate OperatorSetupModal with API endpoints in `frontend/src/auth/adapter/out/api/AuthApi.ts`

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Administrator manages existing users (Priority: P2)

**Goal**: Admin views user table and performs Edit/SoftDelete.

**Independent Test**: Admin can view the table populated by the API and perform actions.

### Implementation for User Story 3

- [ ] T019 [P] [US3] Create Commands/Queries for List, Update, SoftDelete in `backend/src/main/java/com/hefesto/tcpsentinel/users/application/port/in/`
- [ ] T020 [P] [US3] Create Ports for LoadUsers, UpdateUser in `backend/src/main/java/com/hefesto/tcpsentinel/users/application/port/out/`
- [ ] T021 [US3] Implement ListUsersService, UpdateUserService, DeleteUserService in `backend/src/main/java/com/hefesto/tcpsentinel/users/application/service/`
- [ ] T022 [P] [US3] Create ListUsersController, UpdateUserController, DeleteUserController in `backend/src/main/java/com/hefesto/tcpsentinel/users/adapter/in/web/`
- [ ] T023 [US3] Implement persistence adapters for queries/updates in `backend/src/main/java/com/hefesto/tcpsentinel/users/adapter/out/persistence/`
- [ ] T024 [P] [US3] Create Users module main view in `frontend/src/users/adapter/in/ui/UsersView.tsx` using the `DataTable` component
- [ ] T025 [US3] Integrate UsersView with API for List, Edit, Delete in `frontend/src/users/adapter/out/api/UsersApi.ts`

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T026 [P] Run quickstart.md scenarios manually to ensure everything works
- [ ] T027 Code cleanup and verify strict hexagonal dependencies across all modules
- [ ] T028 [P] Implement performance/load testing to validate SC-001, SC-002, SC-004 (e.g. jMeter or similar) for API response times

---

## Dependencies & Execution Order

### Phase Dependencies
- **Foundational**: Depends on Setup
- **US1 & US2**: Depends on Foundational. Can be executed in parallel.
- **US3**: Depends on Foundational. Can be executed parallel to US1/US2.
- **Polish**: Depends on all stories completed.

### Parallel Opportunities
- Commands, Ports, and Controllers can be built independently of Services and Adapters.
- Frontend UI can be mocked and built simultaneously with Backend endpoints.
