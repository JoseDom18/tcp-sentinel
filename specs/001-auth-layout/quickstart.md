# Quickstart & Validation Guide

## Escenario 1: Pruebas Backend de Autenticación
1. Levantar la base de datos PostgreSQL usando Docker.
2. Correr las migraciones iniciales de Liquibase (se asume que el script inicial insertará al administrador `iscjosedomingo@gmail.com`).
3. Iniciar el servicio Backend (Spring Boot) en `localhost:8080`.
4. Ejecutar cURL o usar Postman:
   ```bash
   curl -X POST http://localhost:8080/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"username": "iscjosedomingo@gmail.com", "password": "admin123"}' -v
   ```
5. **Resultado esperado**: Recibir un `200 OK` y verificar la presencia del header `Set-Cookie: jwt=...; HttpOnly`.

## Escenario 2: Interfaz Visual (Login y Sidebar)
1. Iniciar el servidor de desarrollo del Frontend (React/Vite) en `localhost:5173`.
2. Abrir el navegador en `http://localhost:5173`.
3. Ver el formulario de Login. Ingresar credenciales inválidas y confirmar mensaje de error (Validación fallida).
4. Ingresar credenciales correctas.
5. **Resultado esperado**: Ser redirigido al Layout Principal, y verificar que en el panel izquierdo (Sidebar) solo se muestren las opciones permitidas para el rol (ej. Ocultar la vista "Configuración de Sistema" si es Operador).
6. Presionar el botón "Cerrar sesión" y comprobar que retorna a la pantalla de Login y la cookie ha sido purgada.
