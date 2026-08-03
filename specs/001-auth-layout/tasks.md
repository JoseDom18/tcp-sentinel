# Tasks: Autenticación y Layout Principal

**Input**: Design documents from `/specs/001-auth-layout/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are OPTIONAL. The feature requires manual verification via quickstart.md.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app**: `backend/src/main/java/`, `frontend/src/`

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

 - [X] T001 Initialize Java 25 backend project with Spring Boot 4.1.0 in `backend/`
 - [X] T002 Initialize React Vite frontend project with TypeScript in `frontend/`
 - [X] T003 [P] Configure Maven `pom.xml` with dependencies (JPA, PostgreSQL, Liquibase, JWT, Validation) in `backend/pom.xml`
 - [X] T004 [P] Configure frontend `package.json` with dependencies (react-icons, axios, react-router-dom) in `frontend/package.json`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

 - [X] T005 Setup PostgreSQL database and Liquibase migrations framework in `backend/src/main/resources/db/changelog/`
 - [X] T006 Implement GlobalExceptionHandler for standardized error responses in `backend/src/main/java/com/hefesto/tcpsentinel/common/adapter/in/web/GlobalExceptionHandler.java`
 - [X] T007 Configure SLF4J logging infrastructure and common config in `backend/src/main/java/com/hefesto/tcpsentinel/common/`
 - [X] T008 [P] Configure React Router and global HTTP client setup in `frontend/src/App.tsx` and `frontend/src/shared/api.ts`
 - [X] T009 Create Liquibase migration script to create `users` table and seed the initial administrator (`iscjosedomingo@gmail.com`) in `backend/src/main/resources/db/changelog/db.changelog-master.yaml`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Inicio de Sesión (Priority: P1) 🎯 MVP

**Goal**: El usuario (Operador o Administrador) debe poder ingresar sus credenciales en una pantalla de login para autenticarse en el sistema TCP Sentinel mediante JWT en cookies HttpOnly.

**Independent Test**: Usar cURL o el navegador para hacer POST a `/api/auth/login` y verificar el token JWT y la redirección.

### Implementation for User Story 1

 - [X] T010 [P] [US1] Create `User` entity model (Domain) in `backend/src/main/java/com/hefesto/tcpsentinel/auth/domain/User.java`
 - [X] T011 [P] [US1] Create `Role` enum in `backend/src/main/java/com/hefesto/tcpsentinel/auth/domain/Role.java`
 - [X] T012 [P] [US1] Create frontend `User` interface in `frontend/src/auth/domain/User.ts`
 - [X] T013 [US1] Implement `LoginCommand` and `LoginUseCase` interface in `backend/src/main/java/com/hefesto/tcpsentinel/auth/application/`
 - [X] T014 [US1] Implement `LoadUserPort` and `GenerateTokenPort` interfaces in `backend/src/main/java/com/hefesto/tcpsentinel/auth/application/`
 - [X] T015 [US1] Implement JPA Entity and Repository adapter in `backend/src/main/java/com/hefesto/tcpsentinel/auth/adapter/out/persistence/`
 - [X] T016 [US1] Implement JWT Service adapter to issue HttpOnly cookies in `backend/src/main/java/com/hefesto/tcpsentinel/auth/adapter/out/jwt/`
 - [X] T017 [US1] Implement `LoginController` exposing POST `/api/auth/login` in `backend/src/main/java/com/hefesto/tcpsentinel/auth/adapter/in/web/LoginController.java`
 - [X] T018 [US1] Create Security Configuration (bypassing specific endpoints if needed) in `backend/src/main/java/com/hefesto/tcpsentinel/auth/adapter/config/SecurityConfig.java`
 - [X] T019 [P] [US1] Implement frontend `AuthApiClient` in `frontend/src/auth/adapter/out/http/AuthApiClient.ts`
 - [X] T019b [P] [US1] Implement HTTP Interceptor in `AuthApiClient` to handle 401 Unauthorized errors and force redirect to login
 - [X] T020 [P] [US1] Implement `AuthContext` (React Context) in `frontend/src/auth/application/AuthContext.tsx`
 - [X] T021 [US1] Create `LoginPage` component and Vanilla CSS styles in `frontend/src/auth/adapter/in/ui/LoginPage.tsx`

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently (Login works).

---

## Phase 4: User Story 2 - Layout Principal y Menú Lateral (Priority: P1)

**Goal**: Una vez autenticado, el usuario debe ver un menú lateral (sidebar) dinámico según sus roles.

**Independent Test**: Iniciar sesión y comprobar que el sidebar muestra solo opciones permitidas según rol de Administrador.

### Implementation for User Story 2

 - [X] T022 [P] [US2] Create `MenuItem` entity model in `frontend/src/layout/domain/MenuItem.ts`
 - [X] T023 [P] [US2] Define the static list of menu items and filtering logic based on Role in `frontend/src/layout/application/MenuService.ts`
 - [X] T024 [US2] Implement `Sidebar` React component using `react-icons` and Vanilla CSS in `frontend/src/layout/adapter/in/ui/Sidebar.tsx`
 - [X] T024b [US2] Add User Avatar, user data, and Logout (power-off icon) button at the bottom of the `Sidebar`, triggering session termination
 - [X] T025 [US2] Implement `MainLayout` wrapping `Sidebar` and dynamic content area in `frontend/src/layout/adapter/in/ui/MainLayout.tsx`
 - [X] T026 [US2] Integrate layout routing so `/` points to `MainLayout` when authenticated, in `frontend/src/App.tsx`

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently.

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

 - [X] T027 Code cleanup and refactoring
 - [X] T028 Verify functionality against `quickstart.md`
 - [X] T029 Configure Docker files for backend and frontend (`docker-compose.yml` and `Dockerfile`s)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2)
- **User Story 2 (P1)**: Can start after Foundational (Phase 2). Needs the AuthContext from US1 to retrieve the Role, but can be built with mocked data in parallel.

### Implementation Strategy

#### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

#### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
