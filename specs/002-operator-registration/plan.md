# Implementation Plan: Operator Registration

**Branch**: `002-operator-registration` | **Date**: 2026-08-03 | **Spec**: [spec.md](file:///home/josed/projects/turing/tcp-sentinel-II/specs/002-operator-registration/spec.md)

**Input**: Feature specification from `/specs/002-operator-registration/spec.md`

## Summary

Implement the Operator Registration flow. Administrators will be able to manage users (CRUD) via a new table view and create preliminary user records by providing a username and role. Operators will then use a "New User" button on the login screen to claim their account (validating their assigned username) and complete their profile (password, name, last name), activating their account in the process. All operations must strictly follow the Hexagonal Architecture defined in the Constitution.

## Technical Context

**Language/Version**: Java 25 (backend), TypeScript (frontend)

**Primary Dependencies**: Spring Boot 4.1.0, Lombok (backend) | React, TailwindCSS v4, react-icons (frontend)

**Storage**: PostgreSQL (via Liquibase migrations)

**Testing**: JUnit, Spring Boot Test (backend)

**Target Platform**: Dockerized Web Application

**Project Type**: Web Application (Backend + Frontend)

**Performance Goals**: User table loads in <1s. Account creation <30s. Account setup <2m.

**Constraints**: Strict Hexagonal Architecture. Segmented Controllers (1 endpoint per controller). Package-private visibility for services/adapters. Single-method Ports.

**Scale/Scope**: User Management Module (Admin) and Onboarding Flow (Public).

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
specs/002-operator-registration/
├── plan.md              
├── research.md          
├── data-model.md        
├── quickstart.md        
├── contracts/           
└── tasks.md             
```

### Source Code (repository root)

```text
backend/
├── src/main/java/com/hefesto/tcpsentinel/
│   ├── users/
│   │   ├── domain/
│   │   ├── application/
│   │   │   ├── port/in/
│   │   │   ├── port/out/
│   │   │   └── service/
│   │   └── adapter/
│   │       ├── in/web/
│   │       └── out/persistence/
│   └── auth/
│       ├── application/
│       │   ├── port/in/
│       │   └── service/
│       └── adapter/
│           └── in/web/
└── tests/

frontend/
├── src/
│   ├── users/
│   │   ├── domain/
│   │   ├── application/
│   │   │   ├── port/in/
│   │   │   ├── port/out/
│   │   │   └── service/
│   │   └── adapter/
│   │       ├── in/ui/
│   │       └── out/api/
│   └── auth/
│       ├── application/
│       │   ├── port/in/
│       │   └── service/
│       └── adapter/
│           └── in/ui/
└── tests/
```

**Structure Decision**: The feature spans two bounded contexts: `users` (for Admin CRUD operations) and `auth` (for the Operator claiming their account). Both will strictly follow the `domain/`, `application/port/in`, `application/port/out`, `application/service/`, `adapter/in/`, and `adapter/out/` hexagonal layout as mandated by the Constitution v1.12.0.

## Complexity Tracking

*(No violations expected. Standard REST APIs following Hexagonal guidelines).*
