# Phase 0: Outline & Research

## Decision 1: Authentication Transport (JWT via HttpOnly Cookies)
- **Decision**: Transmit JWT tokens securely using HttpOnly cookies instead of Authorization headers or LocalStorage.
- **Rationale**: HttpOnly cookies prevent client-side scripts (JavaScript) from accessing the token, which effectively mitigates Cross-Site Scripting (XSS) attacks. Given this is an industrial control system UI, security is paramount.
- **Alternatives considered**: Storing JWT in `localStorage` and passing via `Authorization: Bearer <token>` (Prone to XSS). 

## Decision 2: Sidebar Menu Rendering (Role-based)
- **Decision**: The sidebar will dynamically filter options based on the user's role (Operador vs Administrador) provided by the JWT claims or a user info endpoint.
- **Rationale**: Prevents users from seeing modules they cannot access, reducing confusion and improving UX.
- **Alternatives considered**: Static sidebar where all items are shown, but clicking unauthorized ones results in a 403 error (Bad UX).

## Decision 3: Framework and Architecture Structure
- **Decision**: Two separate root folders (`backend/` and `frontend/`), both following Hexagonal Architecture (Ports and Adapters) grouped by Feature (`auth`, `layout`).
- **Rationale**: Complies with the constitution rules. Ensures domain logic remains pure and decoupled from frameworks (Spring / React).
- **Alternatives considered**: Standard MVC or layered architecture (Rejected by constitution).

## Decision 4: Global Exception Handling (Backend)
- **Decision**: Implement a `@ControllerAdvice` (`GlobalExceptionHandler`) in a cross-cutting `common` module to intercept application exceptions and translate them into standardized JSON error responses.
- **Rationale**: Ensures the frontend receives consistent and clear HTTP responses (e.g., 401 for incorrect passwords, 400 for validation errors), facilitating uniform error rendering on the UI across all features.
- **Alternatives considered**: Handling exceptions individually in each Controller (Code duplication, inconsistent error schemas).

## Decision 5: Initial Database Seeding (Admin User)
- **Decision**: Inject the initial administrator upon application startup (via a Liquibase data migration script or a Spring Boot `CommandLineRunner`). The credentials are:
  - **name**: jose domingo
  - **last_name**: hernandez
  - **user_name**: iscjosedomingo@gmail.com
  - **password**: admin123
  - **rol**: ADMINISTRADOR
- **Rationale**: The system requires a root/admin account to be present immediately after deployment to allow initial login and system configuration without manual database manipulation.
- **Alternatives considered**: Manual SQL inserts (Prone to human error, not reproducible across environments).
