# Implementation Plan: Autenticación y Layout Principal

**Branch**: `001-auth-layout` | **Date**: 2026-08-03 | **Spec**: [spec.md](file:///home/josed/projects/turing/tcp-sentinel-II/specs/001-auth-layout/spec.md)

**Input**: Feature specification from `/specs/001-auth-layout/spec.md`

## Summary

Implementar el sistema de autenticación seguro basado en JWT (mediante cookies HTTP-Only) y el layout principal con un menú lateral (sidebar) dinámico según el rol del usuario (Operador o Administrador), estableciendo la arquitectura base Hexagonal para frontend y backend.

## Technical Context

**Language/Version**: Java 25 (Backend), TypeScript (Frontend)

**Primary Dependencies**: Spring Boot 4.1.0, Maven (Backend), React, react-icons (Frontend)

**Storage**: PostgreSQL (con migraciones vía Liquibase)

**Testing**: JUnit 5, Mockito (Backend), Vitest/Jest (Frontend)

**Target Platform**: Navegadores Web (Desktop y Tablets) / Servidor Linux

**Project Type**: Web Application (Backend API + Frontend SPA)

**Performance Goals**: Login y renderizado inicial en < 3 segundos

**Constraints**: Autenticación segura mediante cookies HTTP-Only, arquitectura hexagonal obligatoria en ambos lados (organizado por feature), sesión de 8-12 horas.

**Scale/Scope**: MVP inicial, 2 roles (Operador, Administrador).

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] Does the design enforce Dependency Inversion, isolating the Domain? (Sí, los dominios `auth` y `layout` serán puros).
- [x] Are input objects (Commands) immutable and self-validating (no Builders)? (Sí, se usarán constructores con Bean Validation).
- [x] Is the Domain pure (Zero framework/DB dependencies)? (Sí, cero imports de Spring/JPA en dominio).
- [x] Are Ports segregated (ISP) for outbound operations? (Sí, puertos de un solo método, ej. `LoadUserPort`).
- [x] Are transactions managed exclusively in the Application Service? (Sí).

## Project Structure

### Documentation (this feature)

```text
specs/001-auth-layout/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── tasks.md             # Phase 2 output
```

### Source Code (repository root)

```text
backend/
├── src/main/java/com/hefesto/tcpsentinel/
│   ├── auth/
│   │   ├── domain/ (Entidades ricas: User, Role)
│   │   ├── application/ (LoginUseCase, LoginCommand, JWT Ports)
│   │   └── adapter/
│   │       ├── in/web/ (LoginController)
│   │       ├── out/persistence/ (UserEntity, JpaRepositoryAdapter)
│   │       └── config/ (SecurityConfig, dependencias)
│   └── common/
│       └── adapter/in/web/ (GlobalExceptionHandler, StandardErrorResponse)
frontend/
├── src/
│   ├── auth/
│   │   ├── domain/ (Modelos TS)
│   │   ├── application/ (Auth Context/Store)
│   │   └── adapter/
│   │       ├── in/ui/ (LoginPage)
│   │       └── out/http/ (AuthApiClient)
│   └── layout/
│       ├── domain/ (Estructura del menú)
│       ├── application/ (Filtro por roles)
│       └── adapter/in/ui/ (MainLayout, Sidebar Component)
```

**Structure Decision**: El código se dividirá en dos grandes directorios `backend` y `frontend` en la raíz. Cada uno seguirá la arquitectura hexagonal estructurada por features (`auth`, `layout`).

## Complexity Tracking

*(Ninguna violación a la constitución).*
