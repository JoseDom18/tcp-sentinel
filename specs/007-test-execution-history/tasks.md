# Tasks: Test Execution History Module

**Input**: Design documents from `/specs/007-test-execution-history/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/test-execution-history-api.yaml`, `quickstart.md`

## Format: `- [x] [ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., [US1], [US2], [US3], [US4])

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Verify dependencies and prepare module directory structure.

- [x] T001 Verify `jspdf` and `jspdf-autotable` dependencies in `frontend/package.json`
- [x] T002 Create frontend feature directory structure in `frontend/src/features/test-execution-history/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared domain models and outbound contracts required by all user stories.

**⚠️ CRITICAL**: Must complete before implementing frontend user stories.

- [x] T003 [P] Create frontend domain model types in `frontend/src/features/test-execution-history/domain/TestExecutionRecord.ts`
- [x] T004 [P] Create outbound API port interface in `frontend/src/features/test-execution-history/application/port/out/LoadTestExecutionPort.ts`
- [x] T005 [P] Create outbound HTTP API adapter in `frontend/src/features/test-execution-history/adapter/out/api/TestExecutionHistoryHttpAdapter.ts`

**Checkpoint**: Core frontend domain types and API adapter ready.

---

## Phase 3: User Story 1 - View Executed Test History Table (Priority: P1) 🎯 MVP

**Goal**: Display executed test runs in a filterable table using shared UI components and custom React hooks.

**Independent Test**: Navigate to `/history` as an authenticated user, apply filters, and verify executed tests render in the table.

### Implementation for User Story 1

- [x] T006 [P] [US1] Create query port interface in `frontend/src/features/test-execution-history/application/port/in/GetTestExecutionsQuery.ts`
- [x] T007 [P] [US1] Implement application service in `frontend/src/features/test-execution-history/application/service/GetTestExecutionsService.ts`
- [x] T008 [P] [US1] Create filter bar component in `frontend/src/features/test-execution-history/adapter/in/components/TestExecutionFilterBar.tsx`
- [x] T009 [US1] Create history table component reusing `DataTable` in `frontend/src/features/test-execution-history/adapter/in/components/TestExecutionHistoryTable.tsx`
- [x] T010 [US1] Create custom hook `useTestExecutionHistory` in `frontend/src/features/test-execution-history/adapter/in/hooks/useTestExecutionHistory.ts`
- [x] T011 [US1] Create page component in `frontend/src/features/test-execution-history/adapter/in/pages/TestExecutionHistoryPage.tsx`
- [x] T012 [US1] Add route `/history` and sidebar menu item in `frontend/src/App.tsx` and `frontend/src/features/layout/adapter/in/ui/Sidebar.tsx`

**Checkpoint**: User Story 1 complete (MVP functional). Users can view and filter historical test runs.

---

## Phase 4: User Story 2 - Detailed Test Run Inspection (Priority: P1)

**Goal**: Inspect detailed step-by-step checkpoint results and timing logs for a selected test run in a modal view.

**Independent Test**: Click "Ver Detalles" on any test row and verify the detailed checkpoint statuses and values display correctly in the modal.

### Implementation for User Story 2

- [x] T013 [P] [US2] Create query port interface in `frontend/src/features/test-execution-history/application/port/in/GetTestExecutionByIdQuery.ts`
- [x] T014 [US2] Create detail modal component reusing `BaseModal` in `frontend/src/features/test-execution-history/adapter/in/components/TestExecutionDetailModal.tsx`
- [x] T015 [US2] Connect detail modal selection state in `frontend/src/features/test-execution-history/adapter/in/hooks/useTestExecutionHistory.ts` and `frontend/src/features/test-execution-history/adapter/in/pages/TestExecutionHistoryPage.tsx`

**Checkpoint**: User Story 2 complete. Users can inspect detailed checkpoint results for any test execution.

---

## Phase 5: User Story 3 - Role-Based Archiving of Executed Tests (Priority: P2)

**Goal**: Allow Administrators to logically archive executed test runs (setting `is_archived = true`) while hiding archive actions from Operators.

**Independent Test**: Log in as Operator and verify Archive button is hidden. Log in as Admin, click Archive, confirm in `ConfirmModal`, and verify the record is logically archived without physical deletion.

### Implementation for User Story 3

- [x] T016 [P] [US3] Create archive outbound port in `frontend/src/features/test-execution-history/application/port/out/ArchiveTestExecutionPort.ts`
- [x] T017 [P] [US3] Create archive use case interface in `frontend/src/features/test-execution-history/application/port/in/ArchiveTestExecutionUseCase.ts`
- [x] T018 [US3] Implement archive service in `frontend/src/features/test-execution-history/application/service/ArchiveTestExecutionService.ts`
- [x] T019 [US3] Add role check and archive confirmation in `frontend/src/features/test-execution-history/adapter/in/components/TestExecutionHistoryTable.tsx` and `frontend/src/features/test-execution-history/adapter/in/hooks/useTestExecutionHistory.ts`
- [x] T020 [US3] Add unit test for archive controller security in `backend/src/test/java/com/hefesto/tcpsentinel/testexecutionmanagement/adapter/in/web/ArchiveTestExecutionControllerTest.java`

**Checkpoint**: User Story 3 complete. Role-based archiving works with strict audit retention.

---

## Phase 6: User Story 4 - Client-Side PDF Report Generation and Download (Priority: P2)

**Goal**: Export structured PDF execution reports directly in the user's browser using `jspdf` and `jspdf-autotable`.

**Independent Test**: Click "Exportar PDF" on any test row or detail modal and verify a formatted PDF file downloads to the client device.

### Implementation for User Story 4

- [x] T021 [P] [US4] Create PDF outbound port in `frontend/src/features/test-execution-history/application/port/out/GenerateTestExecutionPdfPort.ts`
- [x] T022 [P] [US4] Create PDF export use case interface in `frontend/src/features/test-execution-history/application/port/in/ExportTestExecutionPdfUseCase.ts`
- [x] T023 [US4] Implement `JsPdfReportAdapter` using `jspdf` and `jspdf-autotable` in `frontend/src/features/test-execution-history/adapter/out/pdf/JsPdfReportAdapter.ts`
- [x] T024 [US4] Implement PDF export service in `frontend/src/features/test-execution-history/application/service/ExportTestExecutionPdfService.ts`
- [x] T025 [US4] Connect PDF export triggers in `frontend/src/features/test-execution-history/adapter/in/components/TestExecutionHistoryTable.tsx`, `frontend/src/features/test-execution-history/adapter/in/components/TestExecutionDetailModal.tsx`, and `frontend/src/features/test-execution-history/adapter/in/hooks/useTestExecutionHistory.ts`

**Checkpoint**: User Story 4 complete. Client-side PDF export functions cleanly across table and modal views.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Verification and final validation.

- [x] T026 [P] Execute backend test suite `mvn test` in `backend/`
- [x] T027 [P] Execute frontend build `pnpm run build` in `frontend/`
- [x] T028 Run end-to-end validation scenarios documented in `specs/007-test-execution-history/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Completed.
- **Foundational (Phase 2)**: Completed.
- **User Story 1 (Phase 3)**: Completed.
- **User Story 2 (Phase 4)**: Completed.
- **User Story 3 (Phase 5)**: Completed.
- **User Story 4 (Phase 6)**: Completed.
- **Polish (Phase 7)**: Completed.
