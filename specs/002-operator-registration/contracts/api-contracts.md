# API Contracts: Operator Registration

## 1. Create User (Admin only)
**Endpoint**: `POST /api/users`

**Request Body**:
```json
{
  "userName": "jdoe",
  "role": "OPERATOR"
}
```

**Response** (201 Created):
```json
{
  "id": 1,
  "userName": "jdoe",
  "role": "OPERATOR",
  "isActive": false,
  "name": "Por definir",
  "lastName": "Por definir"
}
```

## 2. List Users (Admin only)
**Endpoint**: `GET /api/users`

**Response** (200 OK):
```json
[
  {
    "id": 1,
    "userName": "jdoe",
    "role": "OPERATOR",
    "isActive": false,
    "name": "Por definir",
    "lastName": "Por definir"
  }
]
```

## 3. Update User (Admin only)
**Endpoint**: `PUT /api/users/{id}`

**Request Body**:
```json
{
  "name": "John",
  "lastName": "Doe",
  "role": "OPERATOR"
}
```

**Response** (200 OK):
```json
{
  "id": 1,
  "userName": "jdoe",
  "role": "OPERATOR",
  "isActive": true,
  "name": "John",
  "lastName": "Doe"
}
```

## 4. Delete/Deactivate User (Admin only)
**Endpoint**: `DELETE /api/users/{id}`

**Response** (204 No Content) - *Note: Applies Soft Delete*

## 5. Validate Username (Operator claiming account)
**Endpoint**: `POST /api/auth/validate-username`

**Request Body**:
```json
{
  "userName": "jdoe"
}
```

**Response** (200 OK):
```json
{
  "valid": true,
  "message": "Username is valid and pending setup"
}
```
*(Returns 404 if not found, or 409 Conflict / 400 Bad Request if the account is already active `isActive=true` to prevent account takeover)*

## 6. Setup Account (Operator claiming account)
**Endpoint**: `POST /api/auth/setup`

**Request Body**:
```json
{
  "userName": "jdoe",
  "password": "SecurePassword123",
  "name": "John",
  "lastName": "Doe"
}
```

**Response** (200 OK):
```json
{
  "message": "Account activated successfully."
}
```
*(Returns 409 Conflict / 400 Bad Request if the account is already active, to prevent overwriting active accounts)*
