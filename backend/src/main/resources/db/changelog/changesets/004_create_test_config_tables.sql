-- liquibase formatted sql

-- changeset hefesto:4
CREATE TABLE test_definitions (
    id UUID PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description VARCHAR(500),
    version INT NOT NULL DEFAULT 1,
    status VARCHAR(20) NOT NULL DEFAULT 'DRAFT',
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);

CREATE TABLE test_plcs (
    test_definition_id UUID NOT NULL REFERENCES test_definitions(id) ON DELETE CASCADE,
    plc_id UUID NOT NULL REFERENCES plc(id) ON DELETE RESTRICT,
    PRIMARY KEY (test_definition_id, plc_id)
);

CREATE TABLE test_checkpoints (
    id UUID PRIMARY KEY,
    test_definition_id UUID NOT NULL REFERENCES test_definitions(id) ON DELETE CASCADE,
    prompt VARCHAR(300) NOT NULL,
    sequence_order INT NOT NULL,
    is_plc_required BOOLEAN NOT NULL DEFAULT FALSE,
    mapped_plc_id UUID REFERENCES plc(id) ON DELETE SET NULL,
    mapped_plc_variable_id UUID REFERENCES plc_register_mapping(id) ON DELETE SET NULL,
    CONSTRAINT uq_test_checkpoint_order UNIQUE (test_definition_id, sequence_order)
);

CREATE INDEX idx_test_definitions_status ON test_definitions(status);
CREATE INDEX idx_test_checkpoints_test_def ON test_checkpoints(test_definition_id);

-- rollback DROP TABLE test_checkpoints;
-- rollback DROP TABLE test_plcs;
-- rollback DROP TABLE test_definitions;
