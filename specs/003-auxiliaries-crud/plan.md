# Implementation Plan: Auxiliaries CRUD

**Branch**: `003-auxiliaries-crud` | **Date**: 2026-08-07 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/003-auxiliaries-crud/spec.md`

## Summary

Implement full CRUD functionality (Create, Read list, Update, Soft Delete) for Auxiliaries (helpers for tests without system access) across both the backend (Java Spring Boot) and frontend (React). The implementation will strictly follow the Hexagonal Architecture defined in the project constitution.

## Technical Context

**Language/Version**: Java 25 (Backend), TypeScript (Frontend)

**Primary Dependencies**: Spring Boot 4.1.0, Lombok, React, TailwindCSS v4, react-icons

**Storage**: PostgreSQL via Liquibase (strict `.sql` changelogs)

**Testing**: JUnit 5, Mockito (Backend), Jest/React Testing Library (Frontend)

**Target Platform**: Web application (Backend API + Frontend UI)

**Project Type**: web-service + web-app (monorepo structure)

**Performance Goals**: Fast UI rendering, efficient pagination/listing for Auxiliaries table.

**Constraints**: Soft delete mechanism required; `full_name` must be unique system-wide; Auxiliaries cannot log in (no user accounts).

**Scale/Scope**: Single new Bounded Context/Feature (`auxiliary`).

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] Does the design enforce Dependency Inversion, isolating the Domain?
- [x] Are input objects (Commands) immutable and self-validating (no Builders)?
- [x] Is the Domain pure (Zero framework/DB dependencies)?
- [x] Are Ports segregated (ISP) for outbound operations?
- [x] Are transactions managed exclusively in the Application Service?

## Project Structure

### Documentation (this feature)

```text
specs/003-auxiliaries-crud/
├── plan.md              # This file (/speckit-plan command output)
├── research.md          # Phase 0 output (/speckit-plan command)
├── data-model.md        # Phase 1 output (/speckit-plan command)
├── quickstart.md        # Phase 1 output (/speckit-plan command)
├── contracts/           # Phase 1 output (/speckit-plan command)
└── tasks.md             # Phase 2 output (/speckit-tasks command - NOT created by /speckit-plan)
```

### Source Code (repository root)

```text
backend/
├── src/main/java/com/hefesto/tcpsentinel/auxiliary/
│   ├── domain/
│   ├── application/
│   │   ├── port/in/
│   │   ├── port/out/
│   │   └── service/
│   └── adapter/
│       ├── in/web/
│       └── out/persistence/
└── src/main/resources/db/changelog/
    └── 003-create-auxiliaries-table.sql

frontend/
├── src/features/auxiliary/
│   ├── domain/
│   ├── application/
│   │   ├── port/in/
│   │   ├── port/out/
│   │   └── service/
│   └── adapter/
│       ├── in/ui/
│       └── out/api/
```

**Structure Decision**: The feature will be implemented in both `backend/` and `frontend/` directories following the strict Hexagonal Architecture layout prescribed by the constitution (Option 2: Web application style).
