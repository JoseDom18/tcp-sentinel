# Research: Auxiliaries CRUD

## Overview

No specific research items were identified in the technical context since this is a standard CRUD feature following the established Hexagonal Architecture patterns in the constitution.

## Decisions

- **Soft Delete Pattern**: Will use the existing `isActive` boolean flag for soft deletions, matching the pattern used in the `users` table. Setting `isActive` to false will effectively soft-delete the auxiliary.
- **Uniqueness Enforcement**: The system-wide `full_name` uniqueness constraint will be enforced at the database level using a `UNIQUE` index. The backend will catch the corresponding `DataIntegrityViolationException` and translate it into a semantic 400 Bad Request error per the Constitution.
