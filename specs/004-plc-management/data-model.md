# Phase 1: Data Model

## Backend Domain Entities

### `Plc` (Root Entity)
- `id`: UUID (or Long)
- `name`: String
- `ipAddress`: String (valid IPv4/IPv6)
- `port`: Integer (valid range 1-65535)
- `totalExpectedRegisters`: Integer (must be > 0)
- `creationDate`: LocalDateTime
- `modifiedAt`: LocalDateTime
- `mappings`: List<RegisterMapping>

**Invariants**: 
- `name` must be unique globally. 
- Total size of mappings cannot exceed `totalExpectedRegisters`.

### `RegisterMapping`
- `id`: UUID (or Long)
- `name`: String
- `registerNumber`: Integer (starting address)
- `dataType`: Enum (BOOLEAN, INT16, INT32, FLOAT32)
- `bitNumber`: Integer (optional, 0-15/31)
- `description`: String (optional)

**Invariants**: 
- `name` unique per PLC. 
- (`registerNumber` + `bitNumber`) combination unique per PLC. 
- `registerNumber` + sizeOf(`dataType`) <= `plc.totalExpectedRegisters`.

## Persistence (Liquibase SQL)

- Table `plc`: 
  - `id`, `name` (UNIQUE), `ip_address`, `port`, `total_expected_registers`, `creation_date`, `modified_at`
- Table `plc_register_mapping`: 
  - `id`, `plc_id` (FK with ON DELETE CASCADE), `name`, `register_number`, `data_type`, `bit_number`, `description`.  
  - *(Nota: La relación One-to-Many se maneja con este `plc_id` (Foreign Key). El adaptador de persistencia usará esta llave para consultar los mapeos y reconstruir la lista `mappings` en el objeto de dominio `Plc` en memoria).*
  - UNIQUE(`plc_id`, `name`).  
  - Unique constraint on (`plc_id`, `register_number`, `bit_number`) will be enforced at the Application layer since SQL unique constraints don't handle NULLs symmetrically across all databases without partial indexes.
