-- liquibase formatted sql

-- changeset josed:3
CREATE TABLE plc (
    id UUID PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    ip_address VARCHAR(45) NOT NULL,
    port INT NOT NULL,
    total_expected_registers INT NOT NULL,
    creation_date TIMESTAMP NOT NULL,
    modified_at TIMESTAMP NOT NULL
);

CREATE TABLE plc_register_mapping (
    id UUID PRIMARY KEY,
    plc_id UUID NOT NULL,
    name VARCHAR(255) NOT NULL,
    register_number INT NOT NULL,
    data_type VARCHAR(50) NOT NULL,
    bit_number INT,
    description TEXT,
    CONSTRAINT fk_plc_register_mapping_plc FOREIGN KEY (plc_id) REFERENCES plc (id) ON DELETE CASCADE,
    CONSTRAINT uq_plc_id_name UNIQUE (plc_id, name)
);
-- rollback DROP TABLE plc_register_mapping;
-- rollback DROP TABLE plc;
