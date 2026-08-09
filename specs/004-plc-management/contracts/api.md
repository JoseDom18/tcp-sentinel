# API Contracts

## POST /api/plcs
**Request**:
```json
{
  "name": "Machine 1",
  "ipAddress": "192.168.1.100",
  "port": 502,
  "totalExpectedRegisters": 100
}
```
**Response**: 201 Created with Location header.

## PUT /api/plcs/{id}
**Request**:
```json
{
  "name": "Machine 1 Updated",
  "ipAddress": "192.168.1.100",
  "port": 502,
  "totalExpectedRegisters": 100,
  "mappings": [
    {
      "name": "Alarm1",
      "registerNumber": 40001,
      "dataType": "BOOLEAN",
      "bitNumber": 0,
      "description": "High temp alarm"
    }
  ]
}
```
**Response**: 200 OK

## GET /api/plcs
**Response**: 200 OK
```json
[
  {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "name": "Machine 1",
    "ipAddress": "192.168.1.100",
    "port": 502,
    "totalExpectedRegisters": 100,
    "creationDate": "2026-08-09T14:00:00Z"
  }
]
```

## GET /api/plcs/{id}
**Response**: 200 OK
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "name": "Machine 1",
  "ipAddress": "192.168.1.100",
  "port": 502,
  "totalExpectedRegisters": 100,
  "creationDate": "2026-08-09T14:00:00Z",
  "mappings": [
    {
      "id": "abc...",
      "name": "Alarm1",
      "registerNumber": 40001,
      "dataType": "BOOLEAN",
      "bitNumber": 0,
      "description": "High temp alarm"
    }
  ]
}
```

## DELETE /api/plcs/{id}
**Response**: 204 No Content
*(Returns 409 Conflict if in use by tests)*
