# Feature Specification: PLC Management Module

**Feature Branch**: `004-plc-management`

**Created**: 2026-08-09

**Status**: Draft

**Input**: User description: "quiero un nuevo modulo este modulo solo estara disponible para el usuario administrador, sera el modulo de PLC aqui el administrador podra guardar en la base de datos los datos realacionados a un plc como su direccion ip, su puerto, su nombre, y el mapeo de sus direcciones de registros como es el nombre del registro, el nuermo de registro en el que estan y creo que tambien tienen un mensaje o descripcoin mi idea es que de aqui se de de alta la informacion de los plc que posteriormente sera usado al crear los test para saber que plc podemos agregar y que registro tenemos que checar en cada checkpoint de un test, este modulo practicamente seria de operaciones crud con los datos del plc asi que deberia de mostrar una tabla con lo diferentes pcl dados de alta su fecha de creacion y sus botones de accion crud el boton de fab de la pagina debe de ser el de crear nueva mapa de registros de plc"

## Clarifications

### Session 2026-08-09

- Q: What happens when deleting a PLC that is already being referenced by an existing test configuration? → A: Prevent deletion completely. Show an error message indicating the PLC is in use by one or more tests and must be removed from them first.
- Q: What constraints exist for PLC Uniqueness? → A: Only Name must be unique. IP addresses can be duplicated (e.g., behind NATs), but the Name must be unique.
- Q: Must Register Names and/or Numbers be unique within a single PLC? → A: The Register Name must be unique. The combination of Register Number and Bit Number (if applicable) must be unique (i.e., multiple alarms can share the same Register Number as long as they target different bits).
- Q: How should we model variables that span multiple registers (e.g. 32-bit DWords or Floats)? → A: Add a `Data Type` attribute (Boolean, Int16, Int32, Float32, etc.) to the mapping. The system will use the `Register Number` as the starting address and infer the length (number of registers to read) from the `Data Type`.
- Q: How do we prevent out-of-bounds register mappings? → A: Add a `Total Expected Registers` attribute to the PLC entity. The system will validate that the mapped register addresses and their data type lengths do not exceed this total size, warning the user if a mapping is out of bounds.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Create a new PLC entry with Register Mapping (Priority: P1)

As an administrator, I want to add a new PLC and its register mappings so that it can be used later in test configurations.

**Why this priority**: Without the ability to create PLCs and their register mappings, the module provides no value and subsequent tests cannot reference them.

**Independent Test**: Can be tested by clicking the FAB button, filling out the PLC details (Name, IP, Port) and adding at least one register mapping (Name, Register Number, Bit Number (optional), Description), saving it, and verifying it appears in the list.

**Acceptance Scenarios**:

1. **Given** the admin is on the PLC module page, **When** they click the FAB to create a new PLC map, **Then** a form is displayed to enter PLC details and register mappings.
2. **Given** the form is filled with valid data, **When** the admin submits the form, **Then** the PLC is saved in the database and appears in the main table with its creation date.

---

### User Story 2 - View and Manage existing PLCs (Priority: P2)

As an administrator, I want to view a list of all registered PLCs, edit them, or delete them so that I can keep the PLC registry up to date.

**Why this priority**: Allows maintenance of the existing data to ensure tests reference correct PLC mappings.

**Independent Test**: Can be tested by viewing the PLC table, ensuring existing records are shown with their creation date, and using the CRUD action buttons to modify or remove a record.

**Acceptance Scenarios**:

1. **Given** there are PLCs in the database, **When** the admin visits the PLC module, **Then** they see a table displaying the PLCs, their creation date, and CRUD action buttons.
2. **Given** the admin clicks the edit button on a PLC, **When** they update the information and save, **Then** the updated information is reflected in the table.
3. **Given** the admin clicks the delete button, **When** they confirm the deletion, **Then** the PLC is removed from the database and the table.

### Edge Cases

- What happens when a user who is not an administrator tries to access the module?
- **Uniqueness constraints**: The system MUST enforce uniqueness for the PLC Name globally. If an admin tries to add or edit a PLC to have an existing Name, the system MUST show a validation error. IP addresses can be duplicated.
- **Deletion of Referenced PLCs**: The system MUST prevent deletion of any PLC that is currently referenced by an existing test configuration, showing an error message to the admin.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST restrict access to the PLC module to Administrator users only.
- **FR-002**: System MUST display a table of all registered PLCs, including their creation date and CRUD action buttons (Edit, Delete).
- **FR-003**: System MUST provide a Floating Action Button (FAB) to "create a new PLC register map".
- **FR-004**: System MUST allow the admin to input PLC details: Name, IP Address, Port, and Total Expected Registers.
- **FR-005**: System MUST allow the admin to define one or more register mappings for a PLC, each containing: Register Name, Register Number (starting address), Data Type (e.g., Boolean, Int16, Int32, Float32), Bit Number (optional, required only if Data Type is Boolean), and Message/Description.
- **FR-006**: System MUST persist the PLC and its register mappings to the database.
- **FR-007**: System MUST allow the admin to edit an existing PLC and its register mappings.
- **FR-008**: System MUST allow the admin to delete a PLC.
- **FR-009**: System MUST validate that no register mapping exceeds the PLC's `Total Expected Registers` (calculating `Register Number` + length based on `Data Type`), warning the user and preventing save if an out-of-bounds address is detected.

### Key Entities

- **PLC**: Represents the physical PLC device. Key attributes: Name, IP Address, Port, Total Expected Registers, Creation Date.
- **Register Mapping**: Represents a specific memory register or bit within a register in the PLC. Key attributes: Register Name, Register Number (starting address), Data Type, Bit Number (optional), Description/Message. (Belongs to a PLC). The Register Name must be unique within the PLC. The combination of Register Number and Bit Number must also be unique within the PLC. The Data Type dictates how many registers are read starting from the Register Number.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Admin users can successfully create a new PLC with its register mappings in under 2 minutes.
- **SC-002**: Non-admin users are strictly prevented from viewing or modifying the PLC data.
- **SC-003**: All CRUD operations (Create, Read, Update, Delete) on the PLC list reflect changes in the UI immediately without requiring a manual page refresh.

## Assumptions

- We assume standard web forms and tables will be used for the UI.
- Deleting a PLC might need safeguards if tests depend on it (left as an edge case, assuming cascade delete or prevention for now).
- We assume IP addresses will be validated for correct IPv4/IPv6 format.
- We assume that the user's role management (Admin vs standard user) is already implemented in the system.
