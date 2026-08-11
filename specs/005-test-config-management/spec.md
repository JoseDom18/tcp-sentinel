# Feature Specification: Test Configuration Management Module

**Feature Branch**: `005-test-config-management`

**Created**: 2026-08-10

**Status**: Draft

**Input**: User description: "ahora tenemos que trabajar en el modulo de configuracion de test, este modulo sera para solo administradores aqui el administrador podra crear, modificar, eliminar y ver los test creados, a test creado me refiero a crear las preguntas de un test un test puede tener diferentes preguntas estas preguntas seran utilizadas en los test que realizaran los operadores, las preguntas perteneceran a un test que tendra un nombre una descripcion y tambien se le pondra asignar uno o mas plc para que en las preguntas el administardor pueda escoger si la pregunta buscara en el plc con los datos que se tienen de este, por ejemplo el administrador crear el test de antilision, le pone un descripcion, asigna dentro de un listado que sale de plc el anticolision, aunque tambien se pueden seleccionar mas, una vez rellenado estos campos el administrador podra ir creando los checkpoints del test, pondra un texto o pregunta y seleccionara una varaiable de algun plc si esta pregunta reguiere que sea consultado el plc para sacar el valor de la variable, ya con esto mas adelante en el modulo de test esta informacion sera usada para consultar el plc y por medio de la info que tenemos guardada de estos se pueda saber la direccion exacta de las variables, si la pregunta no requiere usar el plc se dejara en blanco o se marcara que no requiere, y se procedera con la siguiente pregunta, el test tiene que guardar un orden en sus preguntas para que en el modulo de test las perguntas puedan ser rpesentadas en orden, el borrado o edicion de test tiene que comprobar que estos no se hayan usado ya en alguna prueba anteriormente y tendra que tener algun metodo de seguridad para no perder los datos de las pruebas"

## Clarifications

### Session 2026-08-10
- Q: What exact safeguard policy should the system enforce when an Administrator edits a test definition that already has historical execution logs? → A: Automatic Versioning: Save structural edits as a new version (e.g. v2) while historical logs remain tied to the version (e.g. v1) under which they were executed.
- Q: When an Administrator selects a PLC variable for a checkpoint, should the selectable options be strictly filtered to the PLCs assigned to the test, or accessible across all system PLCs? → A: Assigned PLCs Only: Variable selection dropdown is strictly filtered to the set of PLCs already assigned to the test definition.
- Q: How should the system handle operator test execution if a checkpoint's mapped PLC variable becomes unmapped, deleted, or unreachable? → A: Block Test Execution: Block operators from starting or completing tests containing unmapped/missing PLC variables until resolved by an Administrator.
- Q: What UI interaction controls should be provided for administrators to reorder checkpoints? → A: Hybrid (Drag & Buttons): Support both visual drag-and-drop reordering handles and accessible Move Up / Move Down buttons.
- Q: How should the system handle the removal of an assigned PLC if checkpoints currently map to variables on that PLC? → A: Confirm & Clear: Display a confirmation dialog listing affected checkpoints and automatically clear their PLC variable mappings upon explicit confirmation.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Create Test Definition with PLC Association and Ordered Checkpoints (Priority: P1)

As an Administrator, I want to create a new test definition by specifying its name, description, assigned PLCs, and ordered checkpoints (questions), so that operators can execute standardized test procedures in the test module.

**Why this priority**: Creating test templates with configurable questions and optional PLC variable mappings is the fundamental core of test administration. Without this capability, operators cannot perform guided tests.

**Independent Test**: Can be fully tested by creating a test named "Anticolisión", assigning one or more PLCs, creating ordered checkpoints with and without PLC variable associations, saving it, and verifying that all data and exact sequence are preserved.

**Acceptance Scenarios**:

1. **Given** an Administrator accessing the Test Configuration module, **When** they fill in the test name, description, and select one or more PLCs from the system PLC directory, **Then** the test metadata is configured and available for checkpoint creation.
2. **Given** a test metadata setup with assigned PLCs, **When** the Administrator adds a checkpoint with a question prompt and selects a specific PLC variable from the available assigned PLCs, **Then** the checkpoint stores the link to that PLC variable for future automated queries during execution.
3. **Given** a test metadata setup, **When** the Administrator adds a checkpoint that does not require PLC interaction and leaves PLC variable mapping empty or marks it as "No PLC Required", **Then** the checkpoint is saved as a visual/manual verification step.
4. **Given** multiple checkpoints added to a test definition, **When** the Administrator arranges or submits the checkpoints, **Then** the system persists their exact numeric sequence order (1, 2, 3...).

---

### User Story 2 - View and Search Test Definitions (Priority: P1)

As an Administrator, I want to view a list of all existing test definitions with their name, description, assigned PLCs, checkpoint count, and usage status, so that I can easily oversee and manage all test templates.

**Why this priority**: Administrators need clear visibility into all configured tests, their associated hardware (PLCs), and whether they have active execution history.

**Independent Test**: Can be fully tested by opening the Test Configuration list page, viewing all created tests with accurate summary indicators, and filtering by test name or assigned PLC.

**Acceptance Scenarios**:

1. **Given** existing test definitions in the system, **When** the Administrator views the Test Configuration list, **Then** all tests are displayed with their title, description preview, list of assigned PLCs, total number of checkpoints, and status indicator (Active, Archived, Executed).
2. **Given** a list of test definitions, **When** the Administrator uses search or filter tools by test name or PLC name, **Then** the list updates dynamically to show matching test definitions.

---

### User Story 3 - Edit Test Definition with Data Safety Safeguards (Priority: P2)

As an Administrator, I want to modify an existing test definition while ensuring that tests with historical execution logs are protected from unsafe modifications that would corrupt historical data.

**Why this priority**: Maintaining test templates requires updates, but business integrity demands that historical test results logged by operators remain accurate and immutable.

**Independent Test**: Can be fully tested by attempting to edit a test definition with no prior executions (full edit allowed) versus a test definition with historical execution logs (structural modifications blocked or versioned).

**Acceptance Scenarios**:

1. **Given** a test definition that has NEVER been executed by an operator, **When** the Administrator edits its name, description, assigned PLCs, or checkpoints, **Then** the changes are saved directly to the test definition.
2. **Given** a test definition that HAS historical execution records by operators, **When** the Administrator modifies structural elements (such as checkpoints or linked PLC variables), **Then** the system creates a new version (e.g. v2) for future executions while leaving the previous version and its historical execution logs intact.

---

### User Story 4 - Delete / Archive Test Definition Safely (Priority: P2)

As an Administrator, I want to delete or archive a test definition with safety verifications so that obsolete tests are removed while historical operator test records are never lost or corrupted.

**Why this priority**: Safety and audit compliance require that no operational audit trail or test execution log is destroyed when a test template is removed from active configuration.

**Independent Test**: Can be fully tested by attempting deletion on an unexecuted test (hard delete allowed after confirmation) and on an executed test (hard delete blocked, soft-deleted/archived instead to preserve test logs).

**Acceptance Scenarios**:

1. **Given** a test definition with NO prior execution history, **When** the Administrator requests deletion and confirms the action, **Then** the test definition and its checkpoints are permanently removed.
2. **Given** a test definition with EXISTING execution history, **When** the Administrator requests deletion, **Then** the system prevents permanent physical deletion, flags the test definition as "Archived/Inactive", and hides it from the operator's active test selection list while preserving all historical logs.

---

### User Story 5 - Reorder Test Checkpoints (Priority: P3)

As an Administrator, I want to change the order of questions/checkpoints within a test definition so that operators perform checks in the exact desired operational sequence.

**Why this priority**: Operators must execute steps in a logical physical sequence (e.g. initial visual check before powered PLC signal read). Reordering allows easy adjustment of workflow steps.

**Independent Test**: Can be fully tested by creating 3 checkpoints, reordering checkpoint 3 to position 1, saving, and verifying that the presentation order updates accordingly.

**Acceptance Scenarios**:

1. **Given** a test definition with multiple checkpoints, **When** the Administrator reorders checkpoints using drag-and-drop handles or Move Up / Move Down controls, **Then** sequence position numbers (1..N) update immediately in the visual list.
2. **Given** reordered checkpoints, **When** the Administrator saves the test definition, **Then** the new sequence order is persisted for operator presentation.

---

### Edge Cases

- What happens when a PLC variable linked to a checkpoint is deleted or modified in the PLC Management module after the test is configured?
  - The system MUST flag the checkpoint in the admin view with a warning indicator ("Linked PLC variable unmapped or missing") and MUST block operators from starting or executing the test definition until resolved by an Administrator.
- What happens if an Administrator assigns a PLC to a test, links a variable, and then removes that PLC from the test's assigned PLC list?
  - The system MUST display a confirmation dialog detailing all affected checkpoints and, upon confirmation, clear their PLC variable mappings (reverting them to manual verification steps).
- What happens when two Administrators attempt to edit the same test definition simultaneously?
  - The system MUST employ optimistic locking (or version checking) to prevent silent overwrite of configuration updates.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST restrict access to the Test Configuration Module exclusively to users with Administrator privileges.
- **FR-002**: System MUST allow Administrators to create a test definition with a unique name, description, and an assigned list of one or more PLCs selected from registered system PLCs.
- **FR-003**: System MUST allow Administrators to add, update, and remove questions/checkpoints for a test definition.
- **FR-004**: Each checkpoint MUST include a text prompt (question/instruction) and an explicit sequential order position index.
- **FR-005**: System MUST allow each checkpoint to optionally be mapped to a specific PLC variable, strictly restricting selectable variable options to the PLCs explicitly assigned to the test definition.
- **FR-006**: If a checkpoint does NOT require PLC data consultation, the system MUST allow the PLC variable mapping to be explicitly marked as "No PLC Required" or left unmapped.
- **FR-007**: System MUST preserve and enforce the sequence order of checkpoints (supporting both visual drag-and-drop handles and accessible Move Up / Move Down controls in the UI) so that they are presented strictly sequentially to operators in the test execution module.
- **FR-008**: System MUST provide search, filter, and pagination capabilities for test definitions in the administrative list view.
- **FR-009**: Before allowing deletion of a test definition, the system MUST verify whether the test definition has any associated historical execution records logged by operators.
- **FR-010**: If a test definition HAS prior execution records, the system MUST block physical hard deletion and soft-delete/archive the test definition so historical test data and audit logs remain intact.
- **FR-011**: If a test definition HAS NO prior execution records, the system MUST allow permanent deletion after explicit confirmation by the Administrator.
- **FR-012**: When an Administrator modifies structural elements of a test definition with prior execution history, the system MUST automatically create a new incremental version (e.g. v2) for new executions while preserving the original version (e.g. v1) unchanged alongside its historical execution records.

### Key Entities *(include if feature involves data)*

- **TestDefinition**: Represents a test template configured by administrators. Key attributes: ID, name, description, version, status (Active, Draft, Archived), creation timestamp, updated timestamp.
- **TestPLC**: Junction entity representing the association between a TestDefinition and one or more registered PLCs. Key attributes: TestDefinition ID, PLC ID.
- **TestCheckpoint**: Represents an individual question or inspection step within a test definition. Key attributes: ID, TestDefinition ID, prompt text, sequence order (integer 1..N), isPLCRequired (boolean), mapped PLC ID (optional), mapped PLC Variable ID (optional).
- **TestExecutionRecord (Reference)**: External entity from the Operator Test module representing past executions of a test. Key attributes: ID, TestDefinition ID, execution timestamp, operator ID, test result data.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Administrators can create a complete test definition (with 10 checkpoints and 2 PLC variable mappings) in under 3 minutes.
- **SC-002**: 100% of historical test execution records remain fully readable and intact when their corresponding test definitions are edited or archived.
- **SC-003**: 100% of test checkpoints display in their exact defined sequential order during operator test presentation.
- **SC-004**: 0% accidental loss of historical test data due to test deletion attempts by administrators.

## Assumptions

- **Role-Based Access Control**: The system already possesses user role management where Administrator users are distinguished from Operator users.
- **PLC Management Integration**: The system has an existing or co-existing PLC Management module that provides selectable PLCs and their associated variables (with exact PLC memory addresses).
- **Data Protection Default**: Soft deletion / archiving is the standard strategy for preserving historical audit records when entities with foreign execution references are deleted.
- **UI Framework Standards**: Front-end components for this module will adhere strictly to Hexagonal Architecture per feature (`features/test-configuration/`) using React, TypeScript, and TailwindCSS (v4) as defined in the project constitution.
