# Data Model: Autenticación y Layout

## Entities

### User (Usuario)
Entidad de dominio principal que representa a la persona accediendo al sistema (Mapeado a la tabla `users`).

- **id**: UUID (Identificador único)
- **name**: String (Nombre del usuario)
- **last_name**: String (Apellido del usuario)
- **user_name**: String (Único, usado para el login)
- **password**: String (Contraseña hasheada usando BCrypt)
- **rol**: Enum `[OPERADOR, ADMINISTRADOR]` (Rol del usuario)
- **is_active**: Boolean (Estado de la cuenta)
- **create_at**: Timestamp (Fecha de creación)
- **modified_at**: Timestamp (Fecha de última modificación)

#### Reglas de Validación
- El `user_name` no puede ser nulo o vacío, máximo 50 caracteres.
- El `rol` debe ser válido.

### MenuItem (Elemento de Menú)
Entidad de dominio en el Frontend que representa las opciones del sidebar.

- **id**: String (Identificador único de la vista)
- **label**: String (Texto a mostrar, ej. "Catálogos")
- **path**: String (Ruta de la vista, ej. "/catalogos")
- **icon**: String (Nombre del React Icon a usar)
- **allowedRoles**: Array of Enum `[OPERADOR, ADMINISTRADOR]` (Roles con permiso para ver este item)

## Relaciones
- El Layout (Frontend) evaluará el `rol` actual del usuario extraído de la sesión (o JWT) para renderizar la lista de `MenuItem` donde `user.rol` esté incluido en `allowedRoles`.
