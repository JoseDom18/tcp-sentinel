# Research & Technical Decisions: Test Execution History Module

## 1. Client-Side PDF Export Strategy

- **Decision**: Use `jspdf` and `jspdf-autotable` for browser-based PDF generation.
- **Rationale**: 
  - Generates PDFs completely in the client browser without needing server-side headless browser rendering (Node/Puppeteer or Java PDF engines).
  - High performance (<500ms generation time for standard report).
  - Instant file download trigger in browser via `doc.save("Reporte_Test_XXXX.pdf")`.
- **Alternatives Considered**:
  - *Server-side PDF generation (Java iText / Apache PDFBox)*: Rejected because client-side download requirement was explicitly requested, reducing server CPU overhead.
  - *Browser `window.print()`*: Rejected because it relies on print stylesheets and browser print dialogs rather than directly initiating a clean PDF download.

## 2. Frontend Hexagonal Architecture & Custom Hooks Integration

- **Decision**: Implement `frontend/src/features/test-execution-history` using Ports & Adapters hierarchy and a custom hook `useTestExecutionHistory`.
- **Rationale**:
  - Strictly follows the project constitution (Principle III: Hexagonal Architecture per Feature).
  - Decouples UI components (`TestExecutionHistoryPage`, `TestExecutionHistoryTable`, `TestExecutionDetailModal`) from HTTP and PDF generation logic.
  - Custom hook (`useTestExecutionHistory`) encapsulates state (records, loading, errors, active filters, selected execution) and exposes clean handlers (`handleArchive`, `handleExportPdf`, `handleFilterChange`).
- **Alternatives Considered**:
  - *Direct `axios`/`fetch` calls inside React components*: Rejected because it violates Dependency Inversion and Hexagonal Architecture principles.

## 3. Reuse of Existing Shared UI Components

- **Decision**: Reuse `DataTable.tsx`, `BaseModal.tsx`, `ConfirmModal.tsx`, `PageHeader.tsx`, and `Page.tsx`.
- **Rationale**:
  - Maintains complete visual consistency across TCP Sentinel II.
  - Reduces boilerplate code and component duplication.
- **Alternatives Considered**:
  - *Building custom standalone table/modal markup*: Rejected to avoid visual inconsistency and code fragmentation.

## 4. Role-Based Access Control (RBAC) & Audit Integrity

- **Decision**: Combine frontend role checks with backend `@PreAuthorize` guards.
- **Rationale**:
  - Backend controllers (`ArchiveTestExecutionController`) enforce `@PreAuthorize("hasRole('ADMINISTRATOR')")` for archiving (`DELETE /api/test-executions/{id}`).
  - `GetTestExecutionsController` allows both `@PreAuthorize("hasAnyRole('ADMINISTRATOR', 'OPERADOR')")`.
  - Frontend checks user role (`role === 'ADMINISTRATOR'`) to display the "Archivar" action button in `TestExecutionHistoryTable`.
  - Archiving sets `is_archived = true` and `archived_at = NOW()` in `test_executions`, guaranteeing no SQL `DELETE` is ever executed (100% audit preservation).
