# Authentication API Contracts

## POST `/api/auth/login`

Autentica a un usuario y establece una sesión segura mediante una cookie HTTP-Only.

### Request Body
```json
{
  "username": "operador_01",
  "password": "secret_password"
}
```

### Response: `200 OK`
El token JWT no se devuelve en el cuerpo, sino que se adjunta de forma segura en las cookies de respuesta.
```http
Set-Cookie: jwt=eyJhbG...; HttpOnly; Secure; SameSite=Strict; Max-Age=43200; Path=/
```
```json
{
  "message": "Autenticación exitosa",
  "user": {
    "username": "operador_01",
    "role": "OPERADOR"
  }
}
```

### Response: `401 Unauthorized`
Cuando las credenciales son incorrectas.
```json
{
  "error": "Credenciales inválidas"
}
```

## POST `/api/auth/logout`

Cierra la sesión actual invalidando y eliminando la cookie JWT.

### Request
Vacío. Se asume el envío de la cookie con la petición.

### Response: `200 OK`
```http
Set-Cookie: jwt=; HttpOnly; Secure; SameSite=Strict; Max-Age=0; Path=/
```
```json
{
  "message": "Sesión cerrada correctamente"
}
```
