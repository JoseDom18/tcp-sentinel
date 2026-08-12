# Feature Specification: Test Execution and Checkpoint Evaluation Standards

**Feature Branch**: `006-test-execution-module`

**Created**: 2026-08-12

**Status**: Draft

**Input**: User description: "/speckit-specify empezaremos con una de las tareas mas importantes del proyecto y es el modulo de test, este modulo estara disponible para todos los usuarios y tendra la funcion principal del software que es realizar los test, primero el usuario seleccionara un test de la lista de test en la que vera la previzualicion del test, una vez elegido el test tendra una fecha auto rellenada con la del dia que se este haciendo, el operador sera autorellenado de igual forma con su nombre completo del que inicio la sesion, se podran seleccionar auxiliares y si se quiere dar de alta un auxiliar nuevo se podra hacer desde ahi mismo, en esta parte el usuario tendra que conectar el equipo al plc habra un elemento de ui que representara la conexion del plc foco rojo si no conecta foco verde si conecto, estara apagado en un inicio antes de iniciar el test el usuario tendra que presionar el boton de probar conexion con el plc, el sistema tienen que mandar un peticion al plc y ver que esta responda correctamente si es asi el foco pintara verde y dejara iniciar el test, si el test tienen varios plc, tendra varios elementos para comprobar, o incluso podria ser un solo boton que desdencadene todos las solicitudes se comprueben y se vean en pantalla los cambios en los focos, una vez iniciada la prueba el test avanzara pregunta por pregunta el test dejara agregar descripcion a todos las checkpoints que sera las respuesta del usuario, si el el checkpoitn requiere conocer el estado de una variable de plc el sistema tendra un boton donde diga iniciar prueba una vez iniciada el sistma solicitara los registros al plc y leerea los datos de la direccion de la variable asiganada a ese checkpoint una vez se comprueben los valores se dara el checkpoint como exitoso y se registrara el tiempo en que se obtuvieron esos datos, hay algunas pruebas que el usuario tendra que manualmente mover algo al equipo para que se muevan los valores por lo tanto en lo que pica el boton y va hacer el movimiento habra un tiempo muerto podemos darle de 3 segundos y el sistema suene cuando ya este listo para tomar la lectura o mejor aun podemos dejar un temporizador que el usuario ponga en segundos para que una vez terminado el tiempo el sistema empieze a pedir los registros al plc y a leer la direccion de la variable seleccionada, el sistema estara leyendo maximo 10 segundos si no se encuentra el valor buscado marcara error en el checkpoint pero dara la opcion de reintentar el checkpoint si ve que no pasa el usuario podra seleccionar continuar con el checkpoint fallido y el checkpoint se marcara fallido, en los checkpoints que no requieren variables de plc el usuario sera el encargado de poner si se cumple o no por lo tanto habra botones para marcara como exitoso o fallido el checkpoint una vez terminado todas las preguntas del test todo tendra que ser guradado en la bse de datos, no se permitira borrado de los test, tendra un soft delete de archivado, los test guaradaran la fotografia de la version del test que se hizo ya que los test pueden cambiar de version si son editados una vez que son usados, aqui me doy cuenta de una cosa que se me olvido agregar al modulo de testmagnagement y es que los checkpoints con variables deben de tener un tipo de prueba osea su estandar que se leerea para saber si la prueba es exitosa o no, podra ser de estado es decir esto servira para los boleanos si es verdadero o falso dependiendo lo que se busque el usuario podra marcar cada boleano con el valor que se busca, y las otras seran de rangos es decir mayor que el susuario podra un nuemero, menor que, igual a, igual o mayor , igual o menor y por ultimo un rango entre esto tendra que ser agregado al formulario actual de creacion de pruebas y se tendra que hacer un campo donde guarde el tipo de estandar y el valor o valores que se buscan en el caso de un valor entre"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Test Execution Setup & Hardware Connection Check (Priority: P1)

As an operator, I want to select a test configuration preview, verify automatically populated execution metadata (date and my name), select or quickly create auxiliary personnel, and test PLC connectivity so that I can safely initiate a test execution session with verified hardware connection.

**Why this priority**: Hardware connection verification and proper assignment of operators/auxiliaries are mandatory prerequisites before starting any automated equipment diagnostic run.

**Independent Test**: Can be tested by navigating to the Test Execution module, selecting a test definition preview, validating pre-filled operator/date fields, creating an inline auxiliary, and triggering the PLC connection test to receive visual status indicators (red/green).

**Acceptance Scenarios**:

1. **Given** an authenticated user (operator), **When** opening the test execution setup screen and picking a test definition, **Then** the system displays a preview of the test layout and automatically fills the execution date with today's date and the operator field with the user's full name.
2. **Given** the test setup screen, **When** selecting auxiliary operators, **Then** the user can choose from existing registered auxiliaries or click an inline action to register a new auxiliary immediately without leaving the test context.
3. **Given** one or multiple PLCs associated with the selected test definition, **When** the user clicks "Probar conexión con PLC" (Test PLC Connection), **Then** the system sends a ping/request to each PLC, updating the connection status indicator (foco) from gray/off to green if connected or red if failed.
4. **Given** PLC connection indicators, **When** all required PLCs respond with green status indicators, **Then** the "Iniciar Test" (Start Test) button becomes enabled; if any PLC fails (red), starting the test remains blocked.

---

### User Story 2 - Step-by-Step Checkpoint Execution & Evaluation (Priority: P1)

As an operator conducting a test, I want to navigate through test checkpoints sequentially, performing manual pass/fail evaluations or automated PLC variable readings with configurable pre-reading countdown timers and automatic threshold evaluation, so that equipment performance is accurately measured and logged.

**Why this priority**: This forms the core functional execution loop of the software, enabling accurate data capture from both manual checks and automated PLC variable readings.

**Independent Test**: Can be tested by starting an execution session, stepping through manual checkpoints (marking pass/fail with optional notes), and triggering automated PLC variable checkpoints with countdown timers and automated standard threshold matching.

**Acceptance Scenarios**:

1. **Given** a manual checkpoint (no PLC variable required), **When** the operator views the checkpoint, **Then** the operator can enter an optional description/comment and explicitly select "Exitoso" (Pass) or "Fallido" (Fail) to advance to the next step.
2. **Given** an automated PLC checkpoint with a configured pre-reading delay timer, **When** the operator clicks "Iniciar prueba" for the checkpoint, **Then** the system starts a countdown timer (user-configurable in seconds, e.g., 3s), plays an audio cue when ready, and begins reading PLC registers for up to 10 seconds.
3. **Given** an active PLC register read, **When** the PLC variable value matches the predefined evaluation standard within 10 seconds, **Then** the checkpoint is automatically marked as "Exitoso", the exact timestamp and read values are recorded, and the user can proceed to the next checkpoint.
4. **Given** an active PLC register read, **When** 10 seconds elapse without meeting the standard criteria, **Then** the system flags a checkpoint reading error and presents options to "Reintentar" (Retry checkpoint read) or "Continuar con checkpoint fallido" (Mark checkpoint failed and continue).

---

### User Story 3 - Test Execution Snapshot & Soft Delete Archiving (Priority: P2)

As a supervisor or auditor, I want completed test execution records to store an immutable snapshot of the test configuration version used and prevent hard deletion of test results, so that historical test records remain fully traceable and tamper-proof.

**Why this priority**: Auditability and historical compliance require completed tests to remain permanently accessible and attached to the exact spec version active when performed.

**Independent Test**: Can be tested by completing a test run, verifying stored database records contain full test definition snapshot data, updating the original test definition, and confirming past test runs still reflect the historical snapshot version. Additionally, attempting deletion confirms soft-delete archiving status.

**Acceptance Scenarios**:

1. **Given** a completed test execution, **When** saving the execution results, **Then** the system persists all execution metadata, checkpoint notes, timestamps, read values, operator/auxiliaries, and an immutable snapshot of the exact test configuration version active at execution time.
2. **Given** an existing test execution record, **When** a user requests record removal, **Then** the system performs a soft-delete (archiving) and prevents hard deletion of the record from the database.

---

### User Story 4 - Checkpoint Standards Configuration in Test Management (Priority: P2)

As a test administrator creating or editing test definitions in Test Management, I want to define evaluation standards for checkpoints linked to PLC variables (state/boolean, >, <, =, >=, <=, between range), so that test execution can automatically evaluate PLC readings against clear mathematical rules.

**Why this priority**: Enhances test configuration capabilities by embedding precise evaluation criteria directly into PLC variable checkpoints.

**Independent Test**: Can be tested in the Test Config Management form by creating/editing a checkpoint with a PLC variable, picking an evaluation standard type (e.g., "Between"), entering min/max target values, and saving the configuration.

**Acceptance Scenarios**:

1. **Given** a test configuration checkpoint with an assigned PLC variable, **When** configuring evaluation standards, **Then** the user can select standard types: Boolean/State (True/False or ON/OFF) or Numerical Range/Comparison (`>`, `<`, `=`, `>=`, `<=`, `Between`).
2. **Given** a selected evaluation standard type, **When** standard type is single-value (`>`, `<`, `=`, `>=`, `<=`), **Then** the system requires a target value input; **When** standard type is `Between`, **Then** the system requires upper and lower range inputs.

---

### Edge Cases

- What happens if connection to a PLC drops mid-test during an automated checkpoint reading? System attempts polling for up to 10 seconds, and if connection fails or times out, offers "Reintentar conexión / lectura" or "Continuar con checkpoint fallido".
- What happens if the operator navigates away or closes the browser window during an active test execution? The system maintains draft execution state in local/server session so the test can be resumed or aborted explicitly.
- What happens if a new version of a test definition is created while an operator is currently executing a test based on the prior version? The active test session continues using its locked snapshot of the version active when the test was initiated.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide a Test Execution module accessible to all authenticated operators to search, preview, and initiate test runs.
- **FR-002**: System MUST automatically pre-fill execution metadata on setup, including execution date (current date) and operator (logged-in user's full name).
- **FR-003**: System MUST allow selecting one or multiple registered auxiliary operators for a test run and allow inline registration of a new auxiliary operator directly from the setup interface.
- **FR-004**: System MUST display visual status indicators (red = disconnected, green = connected, gray = unverified) for each PLC involved in the test.
- **FR-005**: System MUST provide a "Probar conexión con PLC" (Test PLC Connection) trigger that sends requests to all associated PLCs and enables the "Iniciar Test" action only when all required connections are confirmed green.
- **FR-006**: System MUST guide the user through checkpoints sequentially, allowing optional user notes/descriptions for every checkpoint.
- **FR-007**: System MUST provide manual evaluation buttons ("Exitoso" / "Fallido") for checkpoints that do not require PLC variable readings.
- **FR-008**: System MUST support a configurable pre-reading delay countdown timer (in seconds) prior to initiating PLC variable register reads, playing an audio alert when reading begins.
- **FR-009**: System MUST poll PLC variable registers for up to 10 seconds max upon starting an automated checkpoint reading, comparing read values against the configured checkpoint standard.
- **FR-010**: System MUST automatically mark a checkpoint as "Exitoso" and record the exact timestamp when PLC variable criteria are met within the 10-second window.
- **FR-011**: System MUST flag a checkpoint reading failure if standard criteria are not met within 10 seconds, presenting the operator with options to "Reintentar" or "Continuar con checkpoint fallido".
- **FR-012**: System MUST persist all completed test execution data (operator, auxiliaries, timestamps, checkpoint notes, read values, pass/fail statuses) upon test completion.
- **FR-013**: System MUST capture and permanently save an immutable snapshot of the test configuration version used at execution time.
- **FR-014**: System MUST prevent hard deletion of test execution records, enforcing a soft-delete (archiving) mechanism for record removal.
- **FR-015**: System MUST extend the Test Config Management form to allow assigning evaluation standards to PLC variable checkpoints, supporting state/boolean criteria and numerical criteria (`>`, `<`, `=`, `>=`, `<=`, `Between`).

### Key Entities *(include if feature involves data)*

- **Test Execution**: Represents an active or completed test run session. Attributes: Execution ID, Test Definition Version Snapshot ID, Date, Operator Name/ID, Selected Auxiliaries List, Overall Status (In Progress, Completed, Archived), Started At, Completed At.
- **Test Execution Checkpoint Result**: Represents the outcome of an individual checkpoint during execution. Attributes: Checkpoint ID, Status (Passed, Failed), Operator Description/Comment, Measured PLC Value, Target Standard Value/Range, Timestamp of Read, Retry Count.
- **Auxiliary Operator**: Represents secondary personnel assisting in a test. Attributes: ID, Full Name, Identification/Code, Active Status.
- **Checkpoint Standard**: Represents the evaluation rule for automated PLC checkpoints in Test Management. Attributes: Evaluation Type (Boolean State, Greater Than, Less Than, Equal, Greater Or Equal, Less Or Equal, Between Range), Target Value 1 (e.g. state or min/exact value), Target Value 2 (e.g. max value for Between range).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Operators can complete pre-test setup (test selection, auxiliary assignment, hardware connection check) in under 45 seconds.
- **SC-002**: PLC connection test visually updates status indicators for all target PLCs within 2 seconds of clicking "Probar conexión".
- **SC-003**: PLC variable readings automatically evaluate against checkpoint standards and register exact completion timestamps within 500ms of receiving matching register values.
- **SC-004**: 100% of completed test executions retain an exact, immutable snapshot of their execution-time test configuration version regardless of future edits to the test definition.
- **SC-005**: 0% accidental data loss — test executions cannot be hard deleted from the system database.

## Assumptions

- Users have proper network access to PLCs during execution over configured TCP/IP communication protocols.
- Logged-in user context contains full name and user ID required for auto-filling operator metadata.
- Audio cues use standard browser audio APIs (HTML5 Web Audio or synthesized audio tones).
- Existing `test-config-management` and `auxiliaries` domain structures can be referenced and extended for checkpoint standards and inline auxiliary creation.
