# Quickstart & Validation

## Prerequisites
- Backend running on port 8080
- Frontend running on port 3000
- Admin user logged in (JWT token available)

## Validation Scenario 1: Create PLC and Mapping
1. Navigate to `/admin/plcs` in the Frontend.
2. Click the FAB button to "Add PLC".
3. Fill out: Name="Oven", IP="10.0.0.5", Port=502, Total Expected Registers=10.
4. Add a Mapping: Name="Temp", Register=0, Type="INT16", Desc="Temperature".
5. Save. 
**Expected**: The PLC appears in the list.

## Validation Scenario 2: Validation Bounds
1. Edit the "Oven" PLC.
2. Add a Mapping: Name="Out of Bounds", Register=10, Type="INT32".
3. Save.
**Expected**: An HTTP 400 Bad Request is returned by the API with a message indicating the mapping exceeds the Total Expected Registers (10 + 2 > 10). The UI displays this error nicely.
