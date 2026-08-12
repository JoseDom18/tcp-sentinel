# Data Model & Schema Design: Test Execution and Checkpoint Standards

## Entities & Database Schemas

```mermaid
erDiagram
    TEST_DEFINITION ||--o{ TEST_CHECKPOINT : contains
    TEST_CHECKPOINT ||--o| CHECKPOINT_STANDARD : defines
    TEST_EXECUTION ||--o{ EXECUTION_CHECKPOINT_RESULT : logs
    TEST_EXECUTION ||--o{ TEST_EXECUTION_AUXILIARY : includes

    TEST_EXECUTION {
        uuid id PK
        uuid test_definition_id FK
        integer test_definition_version
        varchar status
        varchar overall_result
        timestamp execution_date
        uuid operator_id
        varchar operator_name
        integer total_checkpoints
        integer passed_count
        integer failed_count
        integer skipped_count
        integer execution_duration_seconds
        jsonb config_snapshot
        boolean is_archived
        timestamp archived_at
        timestamp started_at
        timestamp completed_at
    }

    EXECUTION_CHECKPOINT_RESULT {
        uuid id PK
        uuid test_execution_id FK
        integer sequence_order
        uuid checkpoint_id
        varchar checkpoint_prompt
        boolean is_plc_required
        uuid mapped_plc_id
        varchar plc_name
        varchar variable_address
        varchar result_status
        text user_comment
        varchar measured_value
        varchar target_standard_type
        varchar target_value1
        varchar target_value2
        timestamp read_timestamp
        integer retry_count
    }

    TEST_EXECUTION_AUXILIARY {
        uuid test_execution_id PK, FK
        uuid auxiliary_id PK
        varchar auxiliary_name
    }

    TEST_CHECKPOINT {
        uuid id PK
        uuid test_definition_id FK
        varchar prompt
        integer sequence_order
        boolean is_plc_required
        uuid mapped_plc_id FK
        uuid mapped_plc_variable_id FK
        varchar standard_type
        varchar target_value1
        varchar target_value2
    }
```

---

## 1. Modificación a la Tabla Existente `test_checkpoints`

> **Nota**: No se crea una nueva tabla de checkpoints. Se **modifica la tabla existente `test_checkpoints`** (creada en la migración `004_create_test_config_tables.sql`) agregando las 3 columnas para los estándares de evaluación.

### Archivo de Migración: `backend/src/main/resources/db/changelog/changesets/005_add_checkpoint_standards.sql`

```sql
-- liquibase formatted sql

-- changeset hefesto:5
ALTER TABLE test_checkpoints
    ADD COLUMN standard_type VARCHAR(30) NULL,
    ADD COLUMN target_value1 VARCHAR(100) NULL,
    ADD COLUMN target_value2 VARCHAR(100) NULL;

-- rollback ALTER TABLE test_checkpoints DROP COLUMN target_value2, DROP COLUMN target_value1, DROP COLUMN standard_type;
```

### Domain Enum: `StandardType`
- `STATE`: Expects Boolean / State match (`true`/`false`, `ON`/`OFF`).
- `GREATER_THAN`: Read value `> target_value1`.
- `LESS_THAN`: Read value `< target_value1`.
- `EQUAL`: Read value `= target_value1`.
- `GREATER_OR_EQUAL`: Read value `>= target_value1`.
- `LESS_OR_EQUAL`: Read value `<= target_value1`.
- `BETWEEN`: Read value `>= target_value1 AND <= target_value2`.

---

## 2. Nuevas Tablas para el Módulo de Ejecución `testexecutionmanagement`

> **Nota**: Estas son las **nuevas tablas exclusivas para registrar las ejecuciones realizadas** por los operadores y los resultados/lecturas obtenidas en cada paso.

### Archivo de Migración: `backend/src/main/resources/db/changelog/changesets/006_create_test_execution_tables.sql`

```sql
-- liquibase formatted sql

-- changeset hefesto:6
CREATE TABLE test_executions (
    id UUID PRIMARY KEY,
    test_definition_id UUID NOT NULL,
    test_definition_version INT NOT NULL,
    status VARCHAR(30) NOT NULL, -- IN_PROGRESS, COMPLETED, ABORTED
    overall_result VARCHAR(30) NULL, -- PASSED, FAILED
    execution_date TIMESTAMP NOT NULL,
    operator_id UUID NOT NULL,
    operator_name VARCHAR(150) NOT NULL,
    total_checkpoints INT NOT NULL DEFAULT 0,
    passed_count INT NOT NULL DEFAULT 0,
    failed_count INT NOT NULL DEFAULT 0,
    skipped_count INT NOT NULL DEFAULT 0,
    execution_duration_seconds INT NULL,
    config_snapshot JSONB NOT NULL,
    is_archived BOOLEAN NOT NULL DEFAULT FALSE,
    archived_at TIMESTAMP NULL,
    started_at TIMESTAMP NOT NULL,
    completed_at TIMESTAMP NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_test_executions_status ON test_executions(status);
CREATE INDEX idx_test_executions_archived ON test_executions(is_archived);

CREATE TABLE execution_checkpoint_results (
    id UUID PRIMARY KEY,
    test_execution_id UUID NOT NULL REFERENCES test_executions(id) ON DELETE CASCADE,
    sequence_order INT NOT NULL,
    checkpoint_id UUID NOT NULL,
    checkpoint_prompt VARCHAR(300) NOT NULL,
    is_plc_required BOOLEAN NOT NULL DEFAULT FALSE,
    mapped_plc_id UUID NULL,
    plc_name VARCHAR(150) NULL,
    variable_address VARCHAR(100) NULL,
    result_status VARCHAR(30) NOT NULL, -- PASSED, FAILED, SKIPPED
    user_comment TEXT NULL,
    measured_value VARCHAR(100) NULL,
    target_standard_type VARCHAR(30) NULL,
    target_value1 VARCHAR(100) NULL,
    target_value2 VARCHAR(100) NULL,
    read_timestamp TIMESTAMP NULL,
    retry_count INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_exec_cp_results_execution_id ON execution_checkpoint_results(test_execution_id);

CREATE TABLE test_execution_auxiliaries (
    test_execution_id UUID NOT NULL REFERENCES test_executions(id) ON DELETE CASCADE,
    auxiliary_id UUID NOT NULL,
    auxiliary_name VARCHAR(150) NOT NULL,
    PRIMARY KEY (test_execution_id, auxiliary_id)
);

-- rollback DROP TABLE test_execution_auxiliaries;
-- rollback DROP TABLE execution_checkpoint_results;
-- rollback DROP TABLE test_executions;
```

---

## JSONB `config_snapshot` Structure (PDF Generator Ready)

```json
{
  "testDefinitionId": "c39a8e2b-7d12-4f80-990a-112233445566",
  "testDefinitionName": "Prueba de Diagnóstico General PLC",
  "version": 1,
  "description": "Prueba completa de entradas/salidas y sensores",
  "plcs": [
    {
      "id": "11111111-2222-3333-4444-555555555555",
      "name": "PLC Principal Línea 1",
      "ipAddress": "192.168.1.50",
      "port": 502
    }
  ],
  "checkpoints": [
    {
      "id": "aaaaa-bbbbb-ccccc-ddddd",
      "sequenceOrder": 1,
      "prompt": "¿La presión del manómetro principal se encuentra entre 4.5 y 6.0 bar?",
      "isPlcRequired": true,
      "mappedPlcId": "11111111-2222-3333-4444-555555555555",
      "variableAddress": "DB1.DBD10",
      "evaluationStandard": {
        "standardType": "BETWEEN",
        "targetValue1": "4.5",
        "targetValue2": "6.0"
      }
    }
  ]
}
```

---

## State Machine & Execution Lifecycle

```mermaid
stateDiagram-v2
    [*] --> IN_PROGRESS: Create Execution (Setup + Pre-fill metadata)
    IN_PROGRESS --> IN_PROGRESS: Test Connection / Execute Checkpoint
    IN_PROGRESS --> COMPLETED: Complete All Checkpoints (Calculates Totals & Overall Result)
    IN_PROGRESS --> ABORTED: Abort Execution
    COMPLETED --> ARCHIVED: Soft Delete (Archive)
    ABORTED --> ARCHIVED: Soft Delete (Archive)
```

---

## Validation & Business Rules

1. **Test Start Gate**: `test_executions` cannot be set to `IN_PROGRESS` until all PLCs declared in `config_snapshot` pass connection verification.
2. **Completion Summary Calculation**:
   - Upon completing the test run (`CompleteTestExecutionUseCase`), the domain entity calculates:
     - `total_checkpoints = checkpointResults.size()`
     - `passed_count = count where status == PASSED`
     - `failed_count = count where status == FAILED`
     - `skipped_count = count where status == SKIPPED`
     - `overall_result = (failed_count == 0 && skipped_count == 0) ? PASSED : FAILED`
     - `execution_duration_seconds = Duration.between(started_at, completed_at).toSeconds()`
3. **Evaluation Logic**:
   - `STATE`: `String.valueOf(measuredValue).equalsIgnoreCase(targetValue1)`.
   - `GREATER_THAN`: `Double.parseDouble(measuredValue) > Double.parseDouble(targetValue1)`.
   - `LESS_THAN`: `Double.parseDouble(measuredValue) < Double.parseDouble(targetValue1)`.
   - `EQUAL`: `Double.parseDouble(measuredValue) == Double.parseDouble(targetValue1)`.
   - `GREATER_OR_EQUAL`: `Double.parseDouble(measuredValue) >= Double.parseDouble(targetValue1)`.
   - `LESS_OR_EQUAL`: `Double.parseDouble(measuredValue) <= Double.parseDouble(targetValue1)`.
   - `BETWEEN`: `Double.parseDouble(measuredValue) >= Double.parseDouble(targetValue1) && Double.parseDouble(measuredValue) <= Double.parseDouble(targetValue2)`.
4. **Immutability**: Once a `TestExecution` status is `COMPLETED`, `config_snapshot` and `execution_checkpoint_results` cannot be updated.
5. **Soft Delete**: Hard `DELETE` operations are forbidden on `test_executions`. Archiving updates `is_archived = true` and `archived_at = CURRENT_TIMESTAMP`.
