# Data Model: Operator Registration

## Database

The existing table `users` created via Liquibase (`001_create_users_table.yaml`) already supports all required fields:

```yaml
- column: name (VARCHAR(100), not null)
- column: last_name (VARCHAR(100), not null)
- column: user_name (VARCHAR(50), not null, unique)
- column: password (VARCHAR(255), not null)
- column: rol (VARCHAR(20), not null)
- column: is_active (BOOLEAN, not null, default true)
- column: create_at (TIMESTAMP, not null)
- column: modified_at (TIMESTAMP, not null)
```

No new database tables or columns are required. Note that `user_name` already has a `unique` constraint in the database, preventing duplicate usernames. This is critical for security.

## Domain Entities

### User (Frontend `src/users/domain/User.ts`)
```typescript
export interface User {
  id: string; // Represented as UUID string, though DB uses BIGINT/UUID (depends on JPA entity).
  name: string;
  lastName: string;
  userName: string;
  role: 'ADMIN' | 'OPERATOR';
  isActive: boolean;
  createdAt?: Date;
  modifiedAt?: Date;
}
```

### User (Backend `src/main/java/com/hefesto/tcpsentinel/users/domain/User.java`)
We already have `com.hefesto.tcpsentinel.auth.domain.User`. We will reuse or migrate it if necessary. The existing domain model should have:
- `id`
- `name`
- `lastName`
- `userName`
- `password` (Hashed)
- `role`
- `isActive`

### Operator Setup Data (Frontend -> Backend)
For the account claiming process, the domain handles validation objects:
- `ValidateUsernameCommand`: `{ userName: string }`
  - **Invariant**: The user associated with `userName` MUST exist AND MUST be `isActive = false` AND MUST have the default placeholder name ('Por definir'). If the user is already active, this command must fail to prevent account takeover.
- `SetupAccountCommand`: `{ userName: string, password: string, name: string, lastName: string }`
  - **Invariant**: The target user must also be `isActive = false` at the time of execution.
