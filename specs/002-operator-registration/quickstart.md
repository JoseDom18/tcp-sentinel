# Validation Quickstart: Operator Registration

Use these scenarios to validate the feature end-to-end once implemented.

## Prerequisites
- Backend running on `http://localhost:8080`
- Frontend running on `http://localhost:80`
- Database running and migrated
- An initial admin user exists in the database (e.g. from `DatabaseSeeder.java`).

## Scenario 1: Admin Creates Operator (Registration)

1. Open the frontend and log in as an **Administrator**.
2. Navigate to the **Users** module (table should be visible).
3. Click **Nuevo usuario** (New User).
4. Enter `operator123` as Username and select `OPERATOR` as Role.
5. Click **Guardar** (Save).
6. **Validation**: The table should update and show `operator123` with status `Inactivo`.

## Scenario 2: Operator Claims Account (Setup)

1. Log out of the admin account.
2. On the login screen, click **Nuevo usuario**.
3. In the modal, enter `operator123` and continue.
4. **Validation**: The form should expand to ask for Password, Confirm Password, Name, and Last Name. (If you enter a fake username like `invalid`, it should show an error).
5. Fill the form: Name=`John`, Last Name=`Doe`, Password=`Password123` (matching the Confirm Password field).
6. Click **Confirmar** (Confirm).
7. **Validation**: Success message appears, modal closes.

## Scenario 3: Operator Logs In

1. On the login screen, enter `operator123` and `Password123`.
2. **Validation**: You should successfully log in and see the dashboard/system.

## Scenario 4: Admin Soft Deletes Operator

1. Log in as **Administrator**.
2. Go to the **Users** module.
3. Locate `operator123` in the table.
4. Click the **Delete** (Trash) icon.
5. **Validation**: The user's status changes to `Inactivo`.
6. Log out.
7. Attempt to log in as `operator123`.
8. **Validation**: The login should fail with a "User inactive/forbidden" error.
