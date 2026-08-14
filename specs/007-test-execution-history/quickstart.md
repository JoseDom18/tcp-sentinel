# Quickstart & End-to-End Validation Guide: Test Execution History Module

## Prerequisites

- PostgreSQL database running with Liquibase migrations applied.
- Backend server running (`mvn spring-boot:run` in `backend/`).
- Frontend dev server running (`pnpm run dev` in `frontend/`).

## Verification Scenarios

### 1. View Test Execution History Table

1. Log into the application as an `OPERADOR` or `ADMINISTRATOR`.
2. Navigate to `/history` (or select "Historial de Tests" from the sidebar menu).
3. **Expected Outcome**: A tabular view displays listing all completed/aborted test runs with columns: Test Name, Execution Date, Operator, PLC Target, Status, Duration, and Actions.

### 2. Inspect Test Details Modal

1. In the history table, click the "Ver Detalles" (eye icon) action button for any test run.
2. **Expected Outcome**: A detail modal (`TestExecutionDetailModal`) opens displaying metadata, step timeline, and checkpoint results (expected vs actual read values, pass/fail status).

### 3. Client-Side PDF Report Generation

1. Click the "Exportar PDF" button on a test row or inside the detail modal.
2. **Expected Outcome**: The browser generates a PDF report and triggers a direct file download named `Reporte_Test_[ID].pdf`. Open the PDF file and verify formatting.

### 4. Role-Based Archiving (Administrator vs Operator)

1. Log in as an `OPERADOR`.
2. Observe the history table actions.
3. **Expected Outcome**: The "Archivar" action button is hidden or disabled for Operators.
4. Log out and log in as an `ADMINISTRATOR`.
5. Click "Archivar" on a test execution row and confirm in the modal.
6. **Expected Outcome**: The row transitions to archived state and disappears from the active view. Check DB: `is_archived = true`, `archived_at` populated (no physical deletion).
