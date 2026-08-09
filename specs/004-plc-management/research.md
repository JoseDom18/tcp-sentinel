# Phase 0: Research & Decisions

## Decision 1: Register Uniqueness Strategy
- **Decision**: The combination of `Register Number` + `Bit Number` (if applicable) must be unique within a PLC. `Register Name` must also be unique.
- **Rationale**: Many PLC alarms use individual bits in the same register. Requiring unique register numbers would make boolean arrays impossible to map.
- **Alternatives considered**: Requiring strict Register Number uniqueness, which would break boolean alarm patterns.

## Decision 2: Payload Sizing
- **Decision**: Added `Data Type` to mappings (Boolean, Int16, Int32, Float32) and `Total Expected Registers` to the PLC entity.
- **Rationale**: Enables early validation of mapped addresses vs PLC capacity and determines exact byte boundaries for binary protocol reading.
- **Alternatives considered**: Explicit length fields (redundant with type) or inferring from test execution (too late, risks runtime crashes).
