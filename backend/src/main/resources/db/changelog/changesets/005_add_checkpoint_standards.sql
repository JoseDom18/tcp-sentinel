-- liquibase formatted sql

-- changeset hefesto:5
ALTER TABLE test_checkpoints
    ADD COLUMN standard_type VARCHAR(30) NULL,
    ADD COLUMN target_value1 VARCHAR(100) NULL,
    ADD COLUMN target_value2 VARCHAR(100) NULL;

-- rollback ALTER TABLE test_checkpoints DROP COLUMN target_value2, DROP COLUMN target_value1, DROP COLUMN standard_type;
