package com.hefesto.tcpsentinel.testconfigmanagement.application.port.in;

import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinition;

/**
 * Inbound port interface for updating an existing TestDefinition.
 */
public interface UpdateTestDefinitionUseCase {

    TestDefinition updateTestDefinition(UpdateTestDefinitionCommand command);
}
