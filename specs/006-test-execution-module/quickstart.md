# Quickstart Validation Guide: Test Execution & Checkpoint Standards

## Overview

This guide details how to validate the Test Execution module end-to-end after implementation.

---

## 1. Prerequisites & Setup

Ensure Docker containers are running (PostgreSQL, Backend API, Frontend web server):

```bash
# Start Docker environment
docker-compose up -d

# Verify backend health
curl http://localhost:8080/actuator/health
```

---

## 2. Backend Automated Test Commands

Run the unit, contract, and integration tests for the backend hexagonal architecture:

```bash
# Execute backend tests for test-config-management and test-execution
cd backend
./mvnw test -Dtest=com.hefesto.tcpsentinel.testconfigmanagement.**,com.hefesto.tcpsentinel.testexecutionmanagement.**
```

---

## 3. Frontend Component & Integration Test Commands

Run the frontend test suite verifying the UIStepper wizard, countdown timer, Web Audio triggers, inline auxiliary creation modal, and PLC connection indicators:

```bash
# Execute frontend unit and feature tests
cd frontend
npm run test -- src/features/test-execution
```

---

## 4. Manual End-to-End Validation Scenario

1. **Test Config Management (Checkpoint Standards)**:
   - Navigate to `/test-config/new` or `/test-config/edit/{id}`.
   - Add a checkpoint requiring a PLC variable.
   - Verify standard type dropdown options: `STATE`, `GREATER_THAN`, `LESS_THAN`, `EQUAL`, `GREATER_OR_EQUAL`, `LESS_OR_EQUAL`, `BETWEEN`.
   - Select `BETWEEN`, enter `Target Value 1` = `10`, `Target Value 2` = `50`. Save test configuration.

2. **Test Execution Setup**:
   - Navigate to `/test-execution/new`.
   - Select the newly created test definition. Verify preview renders correctly.
   - Confirm execution date defaults to today and operator defaults to logged-in user full name.
   - Open auxiliary selection. Click "Agregar nuevo auxiliar" (Inline modal), create a new auxiliary, and verify it automatically selects in the form.

3. **PLC Connection Verification**:
   - Click "Probar conexión con PLC".
   - Confirm visual status indicators update from gray to green (or red if offline).
   - Verify "Iniciar Test" button remains disabled until all required PLCs are green.

4. **Step-by-Step Execution**:
   - Click "Iniciar Test".
   - **Manual Checkpoint**: Enter optional comment. Click "Exitoso". System moves to next step.
   - **PLC Checkpoint with Timer**: Click "Iniciar prueba". Observe 3-second countdown timer. Listen for audio beep. System polls PLC for 10s max.
   - Confirm successful match marks checkpoint "Exitoso" with timestamp.
   - Test timeout scenario: if register value does not match, confirm error prompt offers "Reintentar" and "Continuar con checkpoint fallido".

5. **Completion & Archiving (Soft Delete)**:
   - Finish all checkpoints. Click "Finalizar Test".
   - Verify completed test record appears in `/test-execution/list`.
   - Click "Archivar" (Delete icon). Confirm item disappears from default view, `is_archived = true` in DB, and hard deletion does NOT occur.
   - Edit the test definition version in Test Config Management. Return to the archived/completed test run detail view `/test-execution/{id}` and confirm its historical `config_snapshot` remains untouched.
