package com.hefesto.tcpsentinel.testconfigmanagement.application.port.out;

import java.util.UUID;

/**
 * Outbound port for deleting a TestDefinition by ID.
 */
public interface DeleteTestDefinitionPort {

    void deleteById(UUID id);
}
