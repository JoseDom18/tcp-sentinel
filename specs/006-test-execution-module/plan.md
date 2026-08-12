# Implementation Plan: Test Execution Module & Checkpoint Standards

**Branch**: `006-test-execution-module` | **Date**: 2026-08-12 | **Spec**: [spec.md](file:///home/josed/projects/turing/tcp-sentinel/specs/006-test-execution-module/spec.md)

**Input**: Feature specification from `/specs/006-test-execution-module/spec.md`

## Summary

This feature implements the core **Test Execution Module** (`testexecutionmanagement` in backend, `test-execution` in frontend) and extends **Test Config Management** (`testconfigmanagement`) with Checkpoint Evaluation Standards (State/Boolean, Greater Than, Less Than, Equal, Greater/Equal, Less/Equal, Between range).

The implementation strictly follows the Hexagonal Architecture patterns established in `plc-management` and `test-config-management` across both Backend and Frontend:
1. Cross-feature connections are implemented by defining Outbound Ports (`application/port/out/`) in `testexecutionmanagement` and implementing them via Outbound Adapters (`adapter/out/<target_feature>/`) that delegate directly to the target feature's Use Case Input Ports (`application/port/in/`).
2. Frontend strictly replicates Backend Hexagonal Architecture with `domain/`, `application/port/in/`, `application/port/out/`, `application/service/`, and `adapter/in/` & `adapter/out/`.
3. Frontend reuses shared components from `common` and feature UI components from `auxiliary`, `plc-management`, and `test-config-management`.
4. Database migrations use strictly sequential Liquibase SQL files: `005_add_checkpoint_standards.sql` (changeset 5) and `006_create_test_execution_tables.sql` (changeset 6).
5. Test executions persist an immutable JSONB snapshot of the test configuration version at execution time.
6. Data persistence is explicitly structured for downstream **PDF Report Exporting** modules:
   - Summary statistics (`total_checkpoints`, `passed_count`, `failed_count`, `skipped_count`, `overall_result`, `execution_duration_seconds`) are calculated and persisted on completion.
   - Detailed checkpoint execution logs store step sequence numbers (`sequence_order`), question prompts (`checkpoint_prompt`), PLC metadata (`plc_name`, `variable_address`), evaluation standards, measured PLC/SBC values, operator comments, timestamps, and pass/fail statuses.
7. Soft delete archiving (`is_archived = true`) is enforced for test executions; hard SQL deletes are prohibited.

---

## Technical Context

**Language/Version**: Java 25 (Backend Spring Boot 4.1.0), React 19 with TypeScript & TailwindCSS v4 (Frontend)

**Primary Dependencies**: Lombok, Liquibase, SLF4J, Swagger/OpenAPI, `react-icons`, `axios`, `react-router-dom`

**Storage**: PostgreSQL (Liquibase SQL changelogs `005_...` & `006_...`, JSONB snapshots, PDF-ready relational schema)

**Testing**: JUnit 5, Mockito, React Testing Library, Vitest

**Target Platform**: Dockerized Web Application (Linux/Browser)

**Project Type**: Hexagonal Full-Stack Web Application

**Performance Goals**: PLC connection status check < 2s, PLC register evaluation < 500ms post-read, maximum polling window 10s

**Constraints**: Pure Domain model (Zero framework annotations in domain), 1 Controller per endpoint, 1 UseCase/Service per business action, 1 method per Port, package-private visibility for implementations.

**Scale/Scope**: Available to all authenticated operators.

---

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] Does the design enforce Dependency Inversion, isolating the Domain? *(Yes, domain models in testexecutionmanagement and testconfigmanagement have zero framework or DB dependencies).*
- [x] Are input objects (Commands) immutable and self-validating (no Builders)? *(Yes, all Commands use package-private constructors with Lombok @Getter/@RequiredArgsConstructor and Bean Validation).*
- [x] Is the Domain pure (Zero framework/DB dependencies)? *(Yes, 100% pure).*
- [x] Are Ports segregated (ISP) for outbound operations? *(Yes, single-method ports like LoadTestConfigPort, LoadPlcPort, ReadPlcRegisterPort).*
- [x] Are transactions managed exclusively in the Application Service? *(Yes, @Transactional is strictly on Application Services).*

---

## Project Structure

### Documentation (this feature)

```text
specs/006-test-execution-module/
├── plan.md              # This file
├── research.md          # Architectural decisions & cross-feature patterns
├── data-model.md        # DB Schemas, Liquibase 005/006 changesets, ER diagram
├── quickstart.md        # End-to-end validation commands & scenarios
├── contracts/
│   └── test-execution-api.yaml # OpenAPI spec for test execution endpoints
└── checklists/
    └── requirements.md  # Quality checklist
```

### Source Code Layout

#### Backend (`/backend/src/main/java/com/hefesto/tcpsentinel/`)

```text
backend/src/main/resources/db/changelog/
├── db.changelog-master.yaml                   # Updated to include 005 and 006 changesets
└── changesets/
    ├── 005_add_checkpoint_standards.sql        # Liquibase changeset 5 (standard_type, target_value1, target_value2)
    └── 006_create_test_execution_tables.sql   # Liquibase changeset 6 (test_executions, execution_checkpoint_results, test_execution_auxiliaries)

backend/src/main/java/com/hefesto/tcpsentinel/
├── testconfigmanagement/                      # Extended Feature
│   ├── domain/
│   │   ├── Checkpoint.java                    # Updated with CheckpointStandard
│   │   └── EvaluationStandard.java            # New Value Object (StandardType, targetValue1, targetValue2)
│   ├── adapter/
│   │   ├── in/web/                            # Updated DTOs & Controllers for Checkpoint Standards
│   │   └── out/persistence/                   # Updated CheckpointJpaEntity & Liquibase SQL
│
└── testexecutionmanagement/                  # NEW Feature
    ├── domain/
    │   ├── TestExecution.java                 # Execution aggregate root (Calculates Summary Metrics, Snapshots, Status)
    │   ├── ExecutionCheckpointResult.java     # Checkpoint result (Sequence Order, Prompt, PLC Metadata, Readings, Comments)
    │   └── ExecutionStatus.java               # Enum: IN_PROGRESS, COMPLETED, ABORTED
    ├── application/
    │   ├── port/in/                           # Use Case Input Ports
    │   │   ├── StartTestExecutionUseCase.java
    │   │   ├── RecordCheckpointResultUseCase.java
    │   │   ├── CompleteTestExecutionUseCase.java
    │   │   ├── TestPlcConnectionUseCase.java
    │   │   ├── ReadPlcVariableUseCase.java
    │   │   ├── ArchiveTestExecutionUseCase.java
    │   │   ├── GetTestExecutionsUseCase.java
    │   │   └── GetTestExecutionByIdUseCase.java
    │   ├── port/out/                          # Outbound Ports
    │   │   ├── LoadTestExecutionPort.java
    │   │   ├── SaveTestExecutionPort.java
    │   │   ├── LoadTestConfigPort.java        # Cross-feature port
    │   │   ├── LoadPlcPort.java              # Cross-feature port
    │   │   ├── TestPlcConnectionPort.java    # Cross-feature port
    │   │   ├── ReadPlcRegisterPort.java      # Cross-feature port
    │   │   ├── LoadAuxiliaryPort.java        # Cross-feature port
    │   │   └── CreateAuxiliaryPort.java      # Cross-feature port
    │   └── service/                           # Application Services (1 service per UseCase)
    │       ├── StartTestExecutionService.java
    │       ├── RecordCheckpointResultService.java
    │       ├── CompleteTestExecutionService.java
    │       ├── TestPlcConnectionService.java
    │       ├── ReadPlcVariableService.java
    │       ├── ArchiveTestExecutionService.java
    │       ├── GetTestExecutionsService.java
    │       └── GetTestExecutionByIdService.java
    └── adapter/
        ├── in/web/                            # 1 Controller per endpoint
        │   ├── StartTestExecutionController.java
        │   ├── RecordCheckpointResultController.java
        │   ├── CompleteTestExecutionController.java
        │   ├── TestPlcConnectionController.java
        │   ├── ReadPlcVariableController.java
        │   ├── ArchiveTestExecutionController.java
        │   ├── GetTestExecutionsController.java
        │   └── GetTestExecutionByIdController.java
        └── out/
            ├── persistence/                   # TestExecution persistence adapter
            │   ├── TestExecutionPersistenceAdapter.java
            │   ├── TestExecutionJpaEntity.java
            │   └── ExecutionCheckpointResultJpaEntity.java
            ├── testconfigmanagement/           # Cross-feature adapter calling GetTestConfigUseCase
            │   └── TestConfigExecutionAdapter.java
            ├── plcmanagement/                  # Cross-feature adapter calling GetPlcUseCase & PLC reader
            │   └── PlcExecutionAdapter.java
            └── auxiliary/                      # Cross-feature adapter calling GetAuxiliaryUseCase / CreateAuxiliaryUseCase
                └── AuxiliaryExecutionAdapter.java
```

#### Frontend (`/frontend/src/features/`)

```text
frontend/src/features/
├── test-config-management/                   # Extended Feature
│   ├── adapter/in/components/
│   │   └── CheckpointStandardForm.tsx         # New form component for selecting evaluation criteria
│   └── domain/
│       └── EvaluationStandard.ts              # Frontend types
│
└── test-execution/                            # NEW Feature (Strict Hexagonal Layout)
    ├── domain/
    │   ├── TestExecution.ts                   # Types: TestExecution, ExecutionCheckpointResult, Summary Metrics
    │   ├── ExecutionStatus.ts
    │   └── EvaluationStandard.ts
    ├── application/
    │   ├── port/
    │   │   ├── in/                            # Input Ports (Use Cases)
    │   │   │   ├── StartTestExecutionUseCase.ts
    │   │   │   ├── RecordCheckpointResultUseCase.ts
    │   │   │   ├── CompleteTestExecutionUseCase.ts
    │   │   │   ├── TestPlcConnectionUseCase.ts
    │   │   │   ├── ReadPlcVariableUseCase.ts
    │   │   │   ├── ArchiveTestExecutionUseCase.ts
    │   │   │   ├── GetTestExecutionsUseCase.ts
    │   │   │   └── GetTestExecutionByIdUseCase.ts
    │   │   └── out/                           # Output Ports (API Contracts)
    │   │       ├── StartTestExecutionApiPort.ts
    │   │       ├── RecordCheckpointResultApiPort.ts
    │   │       ├── CompleteTestExecutionApiPort.ts
    │   │       ├── TestPlcConnectionApiPort.ts
    │   │       ├── ReadPlcVariableApiPort.ts
    │   │       ├── ArchiveTestExecutionApiPort.ts
    │   │       ├── GetTestExecutionsApiPort.ts
    │   │       └── GetTestExecutionByIdApiPort.ts
    │   └── service/                           # Application Services (Orchestrators)
    │       ├── StartTestExecutionService.ts
    │       ├── RecordCheckpointResultService.ts
    │       ├── CompleteTestExecutionService.ts
    │       ├── TestPlcConnectionService.ts
    │       ├── ReadPlcVariableService.ts
    │       ├── ArchiveTestExecutionService.ts
    │       ├── GetTestExecutionsService.ts
    │       └── GetTestExecutionByIdService.ts
    └── adapter/
        ├── in/                                # UI Input Adapters
        │   ├── components/
        │   │   ├── TestSelectionStep.tsx       # Step 1: Preview test definition & pre-filled metadata
        │   │   ├── PlcConnectionStep.tsx      # Step 2: Visual focos (red/green) & test connection trigger
        │   │   ├── CheckpointExecutionStep.tsx# Step 3: Question by question, timer audio alert, PLC polling
        │   │   └── InlineAuxiliaryModal.tsx   # Reuses auxiliary creation modal inline
        │   ├── hooks/
        │   │   └── useTestExecution.ts        # Custom React hook consuming services
        │   └── pages/
        │       ├── TestExecutionWizardPage.tsx# Main execution flow page
        │       ├── TestExecutionListPage.tsx  # Execution history list with summary metrics & archive filter
        │       └── TestExecutionDetailPage.tsx# Detail view of completed execution (PDF-ready layout)
        └── out/                               # API Output Adapters
            └── api/
                └── testExecutionApiAdapter.ts # Axios implementation of Output Ports
```

---

## Component Reuse & Cross-Feature Integration Strategy

1. **Backend Integration**:
   - `testexecutionmanagement` needs PLC data: `PlcExecutionAdapter` injects `GetPlcUseCase` from `plcmanagement.application.port.in`.
   - `testexecutionmanagement` needs Test Config data: `TestConfigExecutionAdapter` injects `GetTestConfigUseCase` from `testconfigmanagement.application.port.in`.
   - `testexecutionmanagement` needs Auxiliaries: `AuxiliaryExecutionAdapter` injects `GetAuxiliaryUseCase` & `CreateAuxiliaryUseCase` from `auxiliary.application.port.in`.

2. **Frontend Component Reuse**:
   - `src/features/common`: Reuses `Button`, `Modal`, `StatusBadge`, `FormInput`, `Card`, `Header`.
   - `src/features/auxiliary`: Reuses `useAuxiliary` hook and `AuxiliaryFormModal` for inline auxiliary creation during setup.
   - `src/features/plc-management`: Reuses PLC connection status indicator badge components.
   - `src/features/test-config-management`: Reuses test configuration preview card component in execution setup step.

---

## Verification Plan

### Automated Tests
- Backend Unit Tests: Run `./mvnw test -Dtest=com.hefesto.tcpsentinel.testexecutionmanagement.**`
- Frontend Unit Tests: Run `npm run test -- src/features/test-execution`

### Manual Verification
- Execute full quickstart validation scenarios defined in [quickstart.md](file:///home/josed/projects/turing/tcp-sentinel/specs/006-test-execution-module/quickstart.md).
