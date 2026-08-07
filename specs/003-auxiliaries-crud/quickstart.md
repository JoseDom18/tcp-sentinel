# Quickstart: Auxiliaries CRUD

## Prerequisites
- Backend running locally (`mvn spring-boot:run`)
- Frontend running locally (`pnpm run dev`)
- Authenticated session as Admin/Operator (for API calls below, ensure Authorization header is present if required by global security config).

## Validation Scenarios (API)

### 1. Create an Auxiliary
```bash
curl -X POST http://localhost:8080/api/auxiliary \
  -H "Content-Type: application/json" \
  -d '{"full_name": "Test Auxiliary"}'
```
**Expected Outcome**: 201 Created with the generated UUID.

### 2. Verify Uniqueness
```bash
# Run the exact same command again
curl -X POST http://localhost:8080/api/auxiliary \
  -H "Content-Type: application/json" \
  -d '{"full_name": "Test Auxiliary"}'
```
**Expected Outcome**: 400 Bad Request with a semantic error message about duplicate name.

### 3. List Auxiliaries
```bash
curl -X GET http://localhost:8080/api/auxiliary
```
**Expected Outcome**: 200 OK with a JSON array containing the "Test Auxiliary".

### 4. Delete Auxiliary
```bash
# Replace UUID with the ID from step 1
curl -X DELETE http://localhost:8080/api/auxiliary/<UUID>
```
**Expected Outcome**: 204 No Content. Calling GET /api/auxiliary again should return an empty array or an array without this specific auxiliary.

## Validation Scenarios (UI)
1. Navigate to the `/auxiliaries` page in the web application. Verify the table shows name, status, and actions.
2. Click "Add Auxiliary", fill the modal form, and submit. Verify the auxiliary appears in the table.
3. Click "Edit" on the newly created auxiliary. A modal should open where `created_at` and `modified_at` are read-only. Change the name and toggle the active status. Verify it updates visually in the table.
4. Delete the auxiliary via the table actions. Verify it disappears from the table.
