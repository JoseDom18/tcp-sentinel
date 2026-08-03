# Feature Specification: Operator Registration

**Feature Branch**: `002-operator-registration`

**Created**: 2026-08-03

**Status**: Draft

**Input**: User description: "creemos la nueva feature para dar de alta operadores..."

## Clarifications

### Session 2026-08-03
- Q: Estrategia de eliminación de usuarios (Soft Delete vs Hard Delete) → A: Baja lógica (Soft Delete). El usuario no se borra, solo se cambia su estado a inactivo.
- Q: Política de Contraseñas → A: Estándar (Mínimo 8 caracteres, 1 mayúscula, 1 minúscula y 1 número).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Administrator prepares an operator account (Priority: P1)

Como Administrador, quiero crear un registro preliminar de usuario (operador) proporcionando su username (nombre de usuario) y rol, para que posteriormente el operador pueda reclamar y configurar su cuenta.

**Why this priority**: Es el paso inicial e indispensable del flujo de onboarding de nuevos operadores. Sin él, los operadores no pueden registrarse.

**Independent Test**: Can be fully tested by un administrador autenticado que crea un nuevo usuario, verificando que el registro se guarde inactivo en base de datos.

**Acceptance Scenarios**:

1. **Given** un administrador en el módulo de usuarios, **When** hace clic en "Nuevo usuario", ingresa el username y rol, y confirma, **Then** el sistema crea un registro inactivo y el modal se cierra.

---

### User Story 2 - Operator claims and sets up their account (Priority: P1)

Como Operador que ha sido notificado, quiero acceder a la pantalla de login, validar mi username (nombre de usuario) proporcionado por el administrador y configurar mis credenciales para activar mi cuenta y poder iniciar sesión.

**Why this priority**: Es la segunda mitad del flujo crítico. Sin esta funcionalidad, los operadores no pueden acceder al sistema.

**Independent Test**: Can be fully tested simulando un username previamente registrado, ingresando desde el login, validando el username y estableciendo las credenciales exitosamente.

**Acceptance Scenarios**:

1. **Given** un operador en la pantalla de login, **When** hace clic en "Nuevo usuario" e ingresa un username válido previamente registrado por el admin, **Then** el sistema valida el username y despliega el formulario para completar el perfil.
2. **Given** el formulario de perfil desplegado, **When** el operador ingresa/actualiza su username, contraseña y confirmación de contraseña, y guarda, **Then** el sistema activa el usuario, muestra un mensaje de éxito con icono check, cierra el modal y permite el inicio de sesión.
3. **Given** un operador en la pantalla de login, **When** ingresa un username no registrado, **Then** el sistema muestra un mensaje de error.

---

### User Story 3 - Administrator manages existing users (Priority: P2)

Como Administrador, quiero ver una tabla con todos los usuarios del sistema (nombre, rol, estado) y poder realizar acciones CRUD sobre ellos, para mantener el control de los accesos al sistema.

**Why this priority**: Es fundamental para la administración del sistema a largo plazo, permitiendo editar, desactivar o eliminar usuarios según sea necesario.

**Independent Test**: Can be fully tested visualizando la lista de usuarios y ejecutando una acción de edición o eliminación sobre un registro existente.

**Acceptance Scenarios**:

1. **Given** un administrador en el módulo de usuarios, **When** visualiza la tabla, **Then** ve todos los usuarios con su nombre, rol, estado (activo/inactivo) y botones de acciones CRUD.
2. **Given** la tabla de usuarios, **When** el administrador hace clic en editar o eliminar en una fila específica, **Then** el sistema ejecuta la acción correspondiente sobre ese usuario.

### Edge Cases

- What happens when el operador intenta usar un username que ya fue activado previamente? (El sistema debe rechazarlo o indicar que la cuenta ya está activa).
- How does system handle si el operador ingresa contraseñas que no coinciden en el formulario de configuración? (El frontend debe bloquear el envío y mostrar un error de validación).
- What happens when el administrador intenta crear un usuario con un username que ya existe en el sistema? (El sistema debe validar la unicidad y mostrar un error).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema MUST permitir a los Administradores visualizar una tabla en el módulo de usuarios con las columnas: nombre, rol, estado (activo/inactivo) y acciones (CRUD).
- **FR-002**: El sistema MUST proveer un modal para que el Administrador registre preliminarmente a un usuario ingresando solo el username (nombre de usuario) y seleccionando el rol.
- **FR-003**: El sistema MUST mostrar un botón de "Nuevo usuario" en la pantalla pública de Login.
- **FR-004**: El sistema MUST validar la existencia del username provisto por el operador en el modal público antes de permitirle continuar con el registro.
- **FR-005**: El sistema MUST proveer un formulario para que el operador complete sus datos faltantes (actualizar username, nombre, apellidos, password, confirmar password). La contraseña debe cumplir con la política de seguridad: mínimo 8 caracteres, al menos 1 letra mayúscula, 1 letra minúscula y 1 número.
- **FR-006**: El sistema MUST validar que la contraseña y la confirmación coincidan antes de procesar la activación.
- **FR-007**: El sistema MUST activar la cuenta del usuario, mostrar un mensaje de éxito visual (icono check) y cerrar el modal tras una configuración exitosa.
- **FR-008**: El sistema MUST permitir realizar acciones CRUD sobre cualquier usuario listado en la tabla del Administrador. La acción de eliminar aplicará una baja lógica (Soft Delete), cambiando el estado del usuario a inactivo (`is_active = false`) sin borrar el registro físico.

### Key Entities *(include if feature involves data)*

- **User**: Representa a los usuarios del sistema. Posee atributos como ID, Nombre, Apellidos, Username, Password, Rol, y Estado (IsActive). En el registro preliminar, algunos de estos campos estarán temporalmente vacíos o generados aleatoriamente hasta que el operador los complete.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Los administradores pueden crear un registro preliminar en menos de 30 segundos.
- **SC-002**: Los operadores pueden validar su token/correo y configurar su cuenta en menos de 2 minutos.
- **SC-003**: El 100% de los intentos de activación con un identificador inválido o ya usado son bloqueados por el sistema.
- **SC-004**: La tabla de usuarios carga y renderiza la información de todos los usuarios en menos de 1 segundo.

## Assumptions

- Solo los usuarios con el rol Administrador tienen acceso al módulo de usuarios y a la tabla de gestión.
- El "nombre de usuario" (username) provisto por el administrador sirve como un "token" único de validación para que el operador reclame la cuenta.
- El flujo de validación es lo suficientemente seguro para el contexto actual (no se envía un correo con enlace mágico, sino que la comunicación del token se hace de forma manual por fuera del sistema como lo solicitó el usuario).
- En el modelo actual de base de datos (`UserJpaEntity`), los campos `name` y `lastName` no admiten nulos, por lo que el registro preliminar requerirá que el administrador ingrese nombres por defecto o el sistema asigne valores temporales (ej. 'Por definir') hasta que el operador los modifique.
