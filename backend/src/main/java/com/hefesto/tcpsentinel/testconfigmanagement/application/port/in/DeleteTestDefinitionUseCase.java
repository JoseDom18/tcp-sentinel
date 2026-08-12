package com.hefesto.tcpsentinel.testconfigmanagement.application.port.in;

import java.util.UUID;

/**
 * Inbound port interface for deleting or archiving a TestDefinition.
 */
public interface DeleteTestDefinitionUseCase {

    void deleteTestDefinition(UUID id);
}
