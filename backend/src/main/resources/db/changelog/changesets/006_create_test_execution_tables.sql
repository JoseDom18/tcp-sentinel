-- liquibase formatted sql

-- changeset hefesto:6
CREATE TABLE test_executions (
    id UUID PRIMARY KEY,
    test_definition_id UUID NOT NULL,
    test_definition_version INT NOT NULL,
    status VARCHAR(30) NOT NULL,
    overall_result VARCHAR(30) NULL,
    execution_date TIMESTAMP NOT NULL,
    operator_id UUID NOT NULL,
    operator_name VARCHAR(150) NOT NULL,
    total_checkpoints INT NOT NULL DEFAULT 0,
    passed_count INT NOT NULL DEFAULT 0,
    failed_count INT NOT NULL DEFAULT 0,
    skipped_count INT NOT NULL DEFAULT 0,
    execution_duration_seconds INT NULL,
    config_snapshot JSONB NOT NULL,
    is_archived BOOLEAN NOT NULL DEFAULT FALSE,
    archived_at TIMESTAMP NULL,
    started_at TIMESTAMP NOT NULL,
    completed_at TIMESTAMP NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_test_executions_status ON test_executions(status);
CREATE INDEX idx_test_executions_archived ON test_executions(is_archived);

CREATE TABLE execution_checkpoint_results (
    id UUID PRIMARY KEY,
    test_execution_id UUID NOT NULL REFERENCES test_executions(id) ON DELETE CASCADE,
    sequence_order INT NOT NULL,
    checkpoint_id UUID NOT NULL,
    checkpoint_prompt VARCHAR(300) NOT NULL,
    is_plc_required BOOLEAN NOT NULL DEFAULT FALSE,
    mapped_plc_id UUID NULL,
    plc_name VARCHAR(150) NULL,
    variable_address VARCHAR(100) NULL,
    result_status VARCHAR(30) NOT NULL,
    user_comment TEXT NULL,
    measured_value VARCHAR(100) NULL,
    target_standard_type VARCHAR(30) NULL,
    target_value1 VARCHAR(100) NULL,
    target_value2 VARCHAR(100) NULL,
    read_timestamp TIMESTAMP NULL,
    retry_count INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_exec_cp_results_execution_id ON execution_checkpoint_results(test_execution_id);

CREATE TABLE test_execution_auxiliaries (
    test_execution_id UUID NOT NULL REFERENCES test_executions(id) ON DELETE CASCADE,
    auxiliary_id UUID NOT NULL,
    auxiliary_name VARCHAR(150) NOT NULL,
    PRIMARY KEY (test_execution_id, auxiliary_id)
);

-- rollback DROP TABLE test_execution_auxiliaries;
-- rollback DROP TABLE execution_checkpoint_results;
-- rollback DROP TABLE test_executions;
