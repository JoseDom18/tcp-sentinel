# Tasks: Test Execution History Module

**Input**: Design documents from `/specs/007-test-execution-history/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/test-execution-history-api.yaml`, `quickstart.md`

## Format: `- [ ] [ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., [US1], [US2], [US3], [US4])

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Verify dependencies and prepare module directory structure.

- [ ] T001 Verify `jspdf` and `jspdf-autotable` dependencies in `frontend/package.json`
- [ ] T002 Create frontend feature directory structure in `frontend/src/features/test-execution-history/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared domain models and outbound contracts required by all user stories.

**⚠️ CRITICAL**: Must complete before implementing frontend user stories.

- [ ] T003 [P] Create frontend domain model types in `frontend/src/features/test-execution-history/domain/TestExecutionRecord.ts`
- [ ] T004 [P] Create outbound API port interface in `frontend/src/features/test-execution-history/application/port/out/LoadTestExecutionPort.ts`
- [ ] T005 [P] Create outbound HTTP API adapter in `frontend/src/features/test-execution-history/adapter/out/api/TestExecutionHistoryHttpAdapter.ts`

**Checkpoint**: Core frontend domain types and API adapter ready.

---

## Phase 3: User Story 1 - View Executed Test History Table (Priority: P1) 🎯 MVP

**Goal**: Display executed test runs in a filterable table using shared UI components and custom React hooks.

**Independent Test**: Navigate to `/history` as an authenticated user, apply filters, and verify executed tests render in the table.

### Implementation for User Story 1

- [ ] T006 [P] [US1] Create query port interface in `frontend/src/features/test-execution-history/application/port/in/GetTestExecutionsQuery.ts`
- [ ] T007 [P] [US1] Implement application service in `frontend/src/features/test-execution-history/application/service/GetTestExecutionsService.ts`
- [ ] T008 [P] [US1] Create filter bar component in `frontend/src/features/test-execution-history/adapter/in/components/TestExecutionFilterBar.tsx`
- [ ] T009 [US1] Create history table component reusing `DataTable` in `frontend/src/features/test-execution-history/adapter/in/components/TestExecutionHistoryTable.tsx`
- [ ] T010 [US1] Create custom hook `useTestExecutionHistory` in `frontend/src/features/test-execution-history/adapter/in/hooks/useTestExecutionHistory.ts`
- [ ] T011 [US1] Create page component in `frontend/src/features/test-execution-history/adapter/in/pages/TestExecutionHistoryPage.tsx`
- [ ] T012 [US1] Add route `/history` and sidebar menu item in `frontend/src/App.tsx` and `frontend/src/features/layout/adapter/in/ui/Sidebar.tsx`

**Checkpoint**: User Story 1 complete (MVP functional). Users can view and filter historical test runs.

---

## Phase 4: User Story 2 - Detailed Test Run Inspection (Priority: P1)

**Goal**: Inspect detailed step-by-step checkpoint results and timing logs for a selected test run in a modal view.

**Independent Test**: Click "Ver Detalles" on any test row and verify the detailed checkpoint statuses and values display correctly in the modal.

### Implementation for User Story 2

- [ ] T013 [P] [US2] Create query port interface in `frontend/src/features/test-execution-history/application/port/in/GetTestExecutionByIdQuery.ts`
- [ ] T014 [US2] Create detail modal component reusing `BaseModal` in `frontend/src/features/test-execution-history/adapter/in/components/TestExecutionDetailModal.tsx`
- [ ] T015 [US2] Connect detail modal selection state in `frontend/src/features/test-execution-history/adapter/in/hooks/useTestExecutionHistory.ts` and `frontend/src/features/test-execution-history/adapter/in/pages/TestExecutionHistoryPage.tsx`

**Checkpoint**: User Story 2 complete. Users can inspect detailed checkpoint results for any test execution.

---

## Phase 5: User Story 3 - Role-Based Archiving of Executed Tests (Priority: P2)

**Goal**: Allow Administrators to logically archive executed test runs (setting `is_archived = true`) while hiding archive actions from Operators.

**Independent Test**: Log in as Operator and verify Archive button is hidden. Log in as Admin, click Archive, confirm in `ConfirmModal`, and verify the record is logically archived without physical deletion.

### Implementation for User Story 3

- [ ] T016 [P] [US3] Create archive outbound port in `frontend/src/features/test-execution-history/application/port/out/ArchiveTestExecutionPort.ts`
- [ ] T017 [P] [US3] Create archive use case interface in `frontend/src/features/test-execution-history/application/port/in/ArchiveTestExecutionUseCase.ts`
- [ ] T018 [US3] Implement archive service in `frontend/src/features/test-execution-history/application/service/ArchiveTestExecutionService.ts`
- [ ] T019 [US3] Add role check and archive confirmation in `frontend/src/features/test-execution-history/adapter/in/components/TestExecutionHistoryTable.tsx` and `frontend/src/features/test-execution-history/adapter/in/hooks/useTestExecutionHistory.ts`
- [ ] T020 [US3] Add unit test for archive controller security in `backend/src/test/java/com/hefesto/tcpsentinel/testexecutionmanagement/adapter/in/web/ArchiveTestExecutionControllerTest.java`

**Checkpoint**: User Story 3 complete. Role-based archiving works with strict audit retention.

---

## Phase 6: User Story 4 - Client-Side PDF Report Generation and Download (Priority: P2)

**Goal**: Export structured PDF execution reports directly in the user's browser using `jspdf` and `jspdf-autotable`.

**Independent Test**: Click "Exportar PDF" on any test row or detail modal and verify a formatted PDF file downloads to the client device.

### Implementation for User Story 4

- [ ] T021 [P] [US4] Create PDF outbound port in `frontend/src/features/test-execution-history/application/port/out/GenerateTestExecutionPdfPort.ts`
- [ ] T022 [P] [US4] Create PDF export use case interface in `frontend/src/features/test-execution-history/application/port/in/ExportTestExecutionPdfUseCase.ts`
- [ ] T023 [US4] Implement `JsPdfReportAdapter` using `jspdf` and `jspdf-autotable` in `frontend/src/features/test-execution-history/adapter/out/pdf/JsPdfReportAdapter.ts`
- [ ] T024 [US4] Implement PDF export service in `frontend/src/features/test-execution-history/application/service/ExportTestExecutionPdfService.ts`
- [ ] T025 [US4] Connect PDF export triggers in `frontend/src/features/test-execution-history/adapter/in/components/TestExecutionHistoryTable.tsx`, `frontend/src/features/test-execution-history/adapter/in/components/TestExecutionDetailModal.tsx`, and `frontend/src/features/test-execution-history/adapter/in/hooks/useTestExecutionHistory.ts`

**Checkpoint**: User Story 4 complete. Client-side PDF export functions cleanly across table and modal views.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Verification and final validation.

- [ ] T026 [P] Execute backend test suite `mvn test` in `backend/`
- [ ] T027 [P] Execute frontend build `pnpm run build` in `frontend/`
- [ ] T028 Run end-to-end validation scenarios documented in `specs/007-test-execution-history/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Can start immediately.
- **Foundational (Phase 2)**: Depends on Setup completion. BLOCKS all user stories.
- **User Story 1 (Phase 3)**: Depends on Foundational completion (P1 MVP).
- **User Story 2 (Phase 4)**: Depends on Foundational completion and US1.
- **User Story 3 (Phase 5)**: Depends on Foundational completion and US1.
- **User Story 4 (Phase 6)**: Depends on Foundational completion and US1/US2.
- **Polish (Phase 7)**: Depends on completion of all user stories.

---

## Implementation Strategy

### MVP First (User Story 1)

1. Complete Phase 1 & Phase 2.
2. Implement Phase 3 (US1: View Test History Table).
3. Validate US1 independently.

### Incremental Delivery

1. Deliver US1 (MVP - Table & Filtering).
2. Deliver US2 (Detail Modal Inspection).
3. Deliver US3 (Role-Based Archiving).
4. Deliver US4 (Client-Side PDF Export).
