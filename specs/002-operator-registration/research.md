# Phase 0: Research & Decisions

## Context
This document captures architectural and implementation decisions for the `002-operator-registration` feature, as resolved during the `/speckit-clarify` phase and evaluated against the project's strict Hexagonal Architecture constraints.

## 1. User Deletion Strategy
- **Decision**: Soft Delete (Baja lógica).
- **Rationale**: As agreed during the clarification phase, deleting users physically breaks referential integrity and audit trails. The system will update the `is_active` flag to `false`.
- **Alternatives considered**: Hard delete (rejected due to auditability loss).

## 2. Password Security Policy
- **Decision**: Standard Policy (Minimum 8 characters, 1 uppercase, 1 lowercase, 1 number).
- **Rationale**: Provides adequate security without causing excessive user friction during onboarding. Validated in the frontend (UX) and backend (security boundary).
- **Alternatives considered**: Basic (rejected as insecure) and Strong (rejected as potentially too restrictive for the target user base).

## 3. Initial Operator Record State
- **Decision**: The admin creates the user with `username`, `rol`, and defaults: `is_active = false`, `password = [random_secure_hash]`, `name = 'Por definir'`, `last_name = 'Por definir'`.
- **Rationale**: The database schema (`UserJpaEntity`) currently requires `name`, `last_name`, and `password` to be non-null. Providing placeholder data allows the insert to succeed while preserving database integrity constraints without altering the schema. The operator will override these defaults during their setup flow.
- **Alternatives considered**: Altering the DB schema to allow nulls (rejected to maintain strict schema integrity and avoid breaking changes for existing active users).

## 4. Segmented Controllers Constraint
- **Decision**: We will create completely separate controllers for every operation, following Constitution Section II & VII.
  - `CreateUserController`
  - `ListUsersController`
  - `UpdateUserController`
  - `DeleteUserController` (Soft Delete)
  - `ValidateUsernameController` (Auth context, for operator claim)
  - `SetupAccountController` (Auth context, for operator setup)
- **Rationale**: Strict compliance with the "one operation per controller" rule.
- **Alternatives considered**: Monolithic `UserController` (explicitly rejected by Constitution).

## 5. Frontend Reusable Table Component
- **Decision**: Develop a generic `DataTable` React component that accepts columns and data arrays via props, rather than hardcoding the User table.
- **Rationale**: The user requested a reusable table component to allow rendering different datasets across the application by just passing different column definitions and rows.
- **Alternatives considered**: Hardcoded HTML table in the `ListUsersComponent` (rejected per user request).

## 6. Username Validation & Security
- **Decision**: The `user_name` column must retain its `UNIQUE` database constraint. Furthermore, the `ValidateUsernameUseCase` and `SetupAccountUseCase` must explicitly verify that the account being claimed is currently `is_active = false` (and optionally verify the placeholder name).
- **Rationale**: To prevent an attacker from accidentally or maliciously overwriting an existing, active user's credentials by passing an already-taken username.
- **Alternatives considered**: Relying only on existence check (rejected due to security risks of account takeover).
