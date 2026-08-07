# API Contracts: Auxiliaries CRUD

## Base Path
`/api/auxiliary`

## Endpoints

### 1. Create Auxiliary
- **Method**: `POST`
- **Path**: `/`
- **Description**: Creates a new auxiliary.

**Request Body**:
```json
{
  "full_name": "John Doe"
}
```

**Response (201 Created)**:
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "full_name": "John Doe",
  "is_active": true,
  "created_at": "2026-08-07T12:00:00Z",
  "modified_at": "2026-08-07T12:00:00Z"
}
```
**Response (400 Bad Request)**:
```json
{
  "timestamp": "2026-08-07T12:00:00Z",
  "status": 400,
  "error": "Bad Request",
  "message": "full_name must be unique",
  "path": "/api/auxiliary"
}
```

### 2. List Auxiliaries
- **Method**: `GET`
- **Path**: `/`
- **Description**: Retrieves a list of active (non-deleted) auxiliaries. (Supports pagination if matching Users module).

**Response (200 OK)**:
```json
[
  {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "full_name": "John Doe",
    "is_active": true,
    "created_at": "2026-08-07T12:00:00Z",
    "modified_at": "2026-08-07T12:00:00Z"
  }
]
```

### 3. Update Auxiliary
- **Method**: `PUT` (or `PATCH`)
- **Path**: `/{id}`
- **Description**: Updates an existing auxiliary's details.

**Request Body**:
```json
{
  "full_name": "John Doe Updated",
  "is_active": false
}
```

**Response (200 OK)**:
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "full_name": "John Doe Updated",
  "is_active": false,
  "created_at": "2026-08-07T12:00:00Z",
  "modified_at": "2026-08-07T13:00:00Z"
}
```

### 4. Delete Auxiliary (Soft Delete)
- **Method**: `DELETE`
- **Path**: `/{id}`
- **Description**: Soft-deletes the auxiliary.

**Response (204 No Content)**:
Empty body.
