# Implementation Plan: Test Configuration Management Module

**Branch**: `005-test-config-management` | **Date**: 2026-08-10 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/005-test-config-management/spec.md`

## Summary

The Test Configuration Management module allows Administrators to create, edit, view, reorder, and soft-delete/archive test definitions. Test definitions comprise metadata (name, description), assigned PLCs, and ordered checkpoints (questions) that can optionally map to specific PLC memory variables. The module enforces strict automatic versioning when structural edits are made to executed tests, preventing audit corruption, and soft-deletes tests with execution history. Additionally, it integrates with `plcmanagement` by providing a port interface (`CheckPlcTestAssociationPort`) so `DeletePlcService` blocks physical PLC deletion if the PLC is currently assigned to any test definition.

## Technical Context

**Language/Version**: Java 25 (Backend), TypeScript / React (Frontend)

**Primary Dependencies**: Spring Boot 4.1.0, Lombok, SLF4J, Swagger/OpenAPI (Backend); React, TailwindCSS v4, react-icons (Frontend)

**Storage**: PostgreSQL with Liquibase SQL changesets (`.sql` format)

**Testing**: JUnit 5, Mockito (Backend unit/integration); Vitest / React Testing Library (Frontend)

**Target Platform**: Web application (Docker containerized)

**Project Type**: Web application (Spring Boot backend + React frontend)

**Performance Goals**: Test creation and checkpoint rendering in <200ms; List query response <100ms

**Constraints**:
- Hexagonal architecture per feature.
- Single-endpoint controllers (1 controller = 1 endpoint).
- Controllers MUST define their input (Request) and output (Response) DTO models as nested Java `record`s declared directly inside the controller class (e.g. `public record CreateTestDefinitionRequest(...) {}`).
- Interface segregation (ISP) with 1 method per port interface.
- Immutable command objects with self-validation in constructors (no `@Builder` or `@Data`).
- Prohibited use of `@Data` annotation anywhere in the codebase.
- Service and Adapter dependency injection strictly via `@RequiredArgsConstructor(access = AccessLevel.PACKAGE)`.
- No `@Service` or `@Component` annotations in core/services/adapters (beans instantiated in package-private `@Configuration` classes).
- Domain entities placed directly inside `domain/`, with custom domain exceptions isolated in `domain/exception/`.
- Cross-module safety: `DeletePlcService` in `plcmanagement` MUST use `CheckPlcTestAssociationPort` to verify whether a PLC is linked to any `TestDefinition` before deletion, throwing a domain exception if linked.
- Frontend integration: Link module in `frontend/src/features/layout/domain/menuItems.ts` (`id: 'test-config'`, `rolesAllowed: ['ADMINISTRADOR']`) and register protected route `/admin/test-config` in `App.tsx` guarded by `role === 'ADMINISTRADOR'`.
- Main Page UI: The main page (`TestConfigListPage.tsx`) MUST feature a primary action button titled "Crear nuevo test" and display the list of all created test definitions using the reusable global `DataTable` component from `features/common/adapter/in/ui/DataTable.tsx`.
- Reuse global UI components (`BaseModal`, `ConfirmModal`, `DataTable` from `features/common/adapter/in/ui`).

**Scale/Scope**: ~10-50 test definitions, up to 50 checkpoints per test definition.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] Does the design enforce Dependency Inversion, isolating the Domain?
- [x] Are input objects (Commands) immutable and self-validating (no Builders, no @Data)?
- [x] Are Web Controllers using inner Java `record`s for input Request and output Response DTOs?
- [x] Is the Domain pure (Zero framework/DB dependencies)?
- [x] Are Ports segregated (ISP) for outbound operations (1 method per port)?
- [x] Are transactions managed exclusively in the Application Service?
- [x] Is DI in services/adapters handled via `@RequiredArgsConstructor(access = AccessLevel.PACKAGE)`?
- [x] Is frontend routing guarded strictly for `ADMINISTRADOR` role and registered in `menuItems.ts`?
- [x] Does `DeletePlcService` check PLC association with test definitions before executing deletion?

## Project Structure

### Documentation (this feature)

```text
specs/005-test-config-management/
├── spec.md              # Feature specification
├── plan.md              # Implementation plan (this file)
├── research.md          # Phase 0 decisions
├── data-model.md        # Phase 1 domain models & DB schema
├── quickstart.md        # End-to-end validation scenarios
├── contracts/           # OpenAPI specs
│   └── test-config-api.yaml
└── tasks.md             # Implementation tasks (created by /speckit-tasks)
```

### Source Code (repository root)

```text
backend/src/main/java/com/hefesto/tcpsentinel/
├── plcmanagement/
│   ├── application/
│   │   ├── port/out/
│   │   │   └── CheckPlcTestAssociationPort.java   # Outbound port to check if PLC is assigned to test definitions
│   │   └── service/
│   │       └── DeletePlcService.java              # Verifies PLC test association before deletion
│   └── adapter/out/testconfig/
│       ├── CheckPlcTestAssociationAdapter.java    # Outbound adapter calling CheckPlcAssignedToTestQuery
│       └── PlcTestConfigAdapterConfig.java
├── testconfigmanagement/
│   ├── domain/
│   │   ├── TestDefinition.java
│   │   ├── TestCheckpoint.java
│   │   ├── TestPLC.java
│   │   ├── TestDefinitionStatus.java
│   │   └── exception/
│   │       ├── TestConfigNotFoundException.java
│   │       └── TestExecutionHistoryExistsException.java
│   ├── application/
│   │   ├── port/
│   │   │   ├── in/
│   │   │   │   ├── CreateTestDefinitionUseCase.java
│   │   │   │   ├── UpdateTestDefinitionUseCase.java
│   │   │   │   ├── DeleteTestDefinitionUseCase.java
│   │   │   │   ├── GetTestDefinitionsQuery.java
│   │   │   │   ├── GetTestDefinitionByIdQuery.java
│   │   │   │   ├── ReorderCheckpointsUseCase.java
│   │   │   │   └── CheckPlcAssignedToTestQuery.java # Query use case for PLC association check
│   │   │   └── out/
│   │   │       ├── LoadTestDefinitionPort.java
│   │   │       ├── SaveTestDefinitionPort.java
│   │   │       ├── DeleteTestDefinitionPort.java
│   │   │       ├── UpdateTestDefinitionStatePort.java
│   │   │       ├── CheckTestExecutionHistoryPort.java
│   │   │       └── CheckPlcAssignedToTestPort.java # Outbound port in testconfigmanagement
│   │   └── service/
│   │       ├── CreateTestDefinitionService.java
│   │       ├── UpdateTestDefinitionService.java
│   │       ├── DeleteTestDefinitionService.java
│   │       ├── GetTestDefinitionsService.java
│   │       ├── GetTestDefinitionByIdService.java
│   │       ├── ReorderCheckpointsService.java
│   │       └── CheckPlcAssignedToTestService.java # Query service implementation
│   └── adapter/
│       ├── in/web/
│       │   ├── CreateTestDefinitionController.java
│       │   ├── UpdateTestDefinitionController.java
│       │   ├── DeleteTestDefinitionController.java
│       │   ├── GetTestDefinitionsController.java
│       │   ├── GetTestDefinitionByIdController.java
│       │   └── ReorderTestCheckpointsController.java
│       ├── out/plcmanagement/
│       │   ├── PlcAdapter.java                   # Outbound adapter implementing LoadPlcPort via GetPlcUseCase
│       │   └── PlcAdapterConfig.java
│       └── out/persistence/
│           ├── TestDefinitionJpaEntity.java
│           ├── TestCheckpointJpaEntity.java
│           ├── TestPlcJpaEntity.java
│           ├── TestDefinitionSpringDataRepository.java
│           ├── TestDefinitionPersistenceAdapter.java
│           └── TestDefinitionMapper.java

frontend/src/
├── App.tsx                                 # Register route /admin/test-config guarded by role === 'ADMINISTRADOR'
├── features/
│   ├── layout/
│   │   └── domain/
│   │       └── menuItems.ts                # Add MenuItem for Test Configuration (rolesAllowed: ['ADMINISTRADOR'])
│   └── test-config-management/
│       ├── domain/
│       │   ├── TestDefinition.ts
│       │   ├── TestCheckpoint.ts
│       │   └── types.ts
│       ├── application/
│       │   ├── port/
│       │   │   ├── in/
│       │   │   │   ├── GetTestDefinitionsUseCase.ts
│       │   │   │   ├── GetTestDefinitionByIdUseCase.ts
│       │   │   │   ├── CreateTestDefinitionUseCase.ts
│       │   │   │   ├── UpdateTestDefinitionUseCase.ts
│       │   │   │   ├── DeleteTestDefinitionUseCase.ts
│       │   │   │   └── ReorderCheckpointsUseCase.ts
│       │   │   └── out/
│       │   │       ├── GetTestDefinitionsApiPort.ts
│       │   │       ├── GetTestDefinitionByIdApiPort.ts
│       │   │       ├── CreateTestDefinitionApiPort.ts
│       │   │       ├── UpdateTestDefinitionApiPort.ts
│       │   │       ├── DeleteTestDefinitionApiPort.ts
│       │   │       └── ReorderCheckpointsApiPort.ts
│       │   └── service/
│       │       ├── GetTestDefinitionsService.ts
│       │       ├── GetTestDefinitionByIdService.ts
│       │       ├── CreateTestDefinitionService.ts
│       │       ├── UpdateTestDefinitionService.ts
│       │       ├── DeleteTestDefinitionService.ts
│       │       ├── ReorderCheckpointsService.ts
│       │       └── useTestConfigManagement.ts
│       └── adapter/
│           ├── in/
│           │   ├── pages/
│           │   │   ├── TestConfigListPage.tsx
│           │   │   └── TestConfigDetailPage.tsx
│           │   └── components/
│           │       ├── TestConfigFormModal.tsx
│           │       ├── CheckpointList.tsx
│           │       └── CheckpointItem.tsx
│           └── out/api/
│               ├── GetTestDefinitionsApiClient.ts
│               ├── GetTestDefinitionByIdApiClient.ts
│               ├── CreateTestDefinitionApiClient.ts
│               ├── UpdateTestDefinitionApiClient.ts
│               ├── DeleteTestDefinitionApiClient.ts
│               └── ReorderCheckpointsApiClient.ts
```

**Structure Decision**: Hexagonal Architecture per feature aligned with Constitution mandates. 
- `DeletePlcService` in `plcmanagement` uses outbound port `CheckPlcTestAssociationPort` to block deletion of any PLC linked to an active `TestDefinition`.
- Web Controllers encapsulate Request/Response DTO models as nested Java `record`s declared directly inside each single-endpoint controller class.
- Domain entities placed directly under `domain/`, with custom domain exceptions isolated under `domain/exception/`.
- Prohibited use of `@Data` annotation anywhere. DI in services/adapters uses `@RequiredArgsConstructor(access = AccessLevel.PACKAGE)`.
- Frontend application layer strictly organizes into `port/in/`, `port/out/`, and `service/`.
- Frontend UI (`TestConfigListPage.tsx`) features a header with the primary action button "Crear nuevo test" to launch `TestConfigFormModal.tsx`, and displays all configured tests by reusing the global `DataTable` component (`features/common/adapter/in/ui/DataTable.tsx`) with columns for Name, Description, Assigned PLCs, Checkpoint Count, Version/Status, and Actions.
- Frontend adapters reuse global UI components from `features/common/adapter/in/ui` (`BaseModal.tsx`, `ConfirmModal.tsx`, `DataTable.tsx`).

## Complexity Tracking

> No constitution violations.
