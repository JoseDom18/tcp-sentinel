# Quickstart Guide: Test Configuration Management Module Validation

**Feature**: [005-test-config-management](spec.md) | **Date**: 2026-08-10

This guide outlines end-to-end validation scenarios for the Test Configuration Management module.

---

## Scenario 1: Create a Test Definition with PLC Association and Ordered Checkpoints

### Objective
Verify that an Administrator can create a new test definition ("Anticolisión"), assign 1 or 2 PLCs, create ordered checkpoints (some requiring PLC variable consultation, some manual), and persist the exact sequence.

### Step-by-Step Validation Commands (cURL / API)

```bash
# 1. Create a Test Definition with 2 assigned PLCs and 3 ordered checkpoints
curl -X POST http://localhost:8080/api/v1/test-definitions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <ADMIN_JWT_TOKEN>" \
  -d '{
    "name": "Test Anticolisión",
    "description": "Prueba de verificación de sensores y lógica anticolisión en grúa",
    "assignedPlcIds": [
      "123e4567-e89b-12d3-a456-426614174001"
    ],
    "checkpoints": [
      {
        "prompt": "¿Se encuentra la zona libre de obstáculos visuales?",
        "sequenceOrder": 1,
        "isPlcRequired": false,
        "mappedPlcId": null,
        "mappedPlcVariableId": null
      },
      {
        "prompt": "Verificar lectura de estado de sensor de distancia anticolisión",
        "sequenceOrder": 2,
        "isPlcRequired": true,
        "mappedPlcId": "123e4567-e89b-12d3-a456-426614174001",
        "mappedPlcVariableId": "987e6543-e89b-12d3-a456-426614174002"
      }
    ]
  }'
```

**Expected Outcome**: `201 Created` with a `TestDefinitionDetailResponse` returning `version: 1`, `status: DRAFT`, and the 2 checkpoints in exact sequence `1, 2`.

---

## Scenario 2: Edit an Executed Test Definition (Automatic Versioning Safeguard)

### Objective
Verify that editing a test definition with historical operator execution logs automatically creates a new incremental version (`v2`) while preserving `v1` intact alongside past audit records.

### Step-by-Step Validation

```bash
# 1. Attempt updating a test definition that HAS execution records
curl -X PUT http://localhost:8080/api/v1/test-definitions/<TEST_ID_WITH_HISTORY> \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <ADMIN_JWT_TOKEN>" \
  -d '{
    "name": "Test Anticolisión - Actualizado",
    "description": "Prueba actualizada con nuevo checkpoint de seguridad",
    "assignedPlcIds": ["123e4567-e89b-12d3-a456-426614174001"],
    "checkpoints": [
      {
        "prompt": "¿Se encuentra la zona libre de obstáculos visuales?",
        "sequenceOrder": 1,
        "isPlcRequired": false
      },
      {
        "prompt": "Verificar lectura de estado de sensor de distancia anticolisión",
        "sequenceOrder": 2,
        "isPlcRequired": true,
        "mappedPlcId": "123e4567-e89b-12d3-a456-426614174001",
        "mappedPlcVariableId": "987e6543-e89b-12d3-a456-426614174002"
      },
      {
        "prompt": "Verificar paro de emergencia activado",
        "sequenceOrder": 3,
        "isPlcRequired": false
      }
    ]
  }'
```

**Expected Outcome**: `200 OK`. The response returns a new test definition entity with `version: 2` and `hasExecutionHistory: false`. The original entity (`v1`) remains archived/preserved with its execution logs.

---

## Scenario 3: Delete Test Definition with Prior History (Soft-Delete Archiving)

### Objective
Verify that deleting a test definition with prior execution history is prevented from hard deletion and soft-deleted/archived instead.

```bash
curl -X DELETE http://localhost:8080/api/v1/test-definitions/<TEST_ID_WITH_HISTORY> \
  -H "Authorization: Bearer <ADMIN_JWT_TOKEN>"
```

**Expected Outcome**: `204 No Content`. Querying `GET /api/v1/test-definitions?status=ARCHIVED` shows the test with `status: ARCHIVED`. Database inspection confirms the record still exists in `test_definitions` table with `status = 'ARCHIVED'`.
