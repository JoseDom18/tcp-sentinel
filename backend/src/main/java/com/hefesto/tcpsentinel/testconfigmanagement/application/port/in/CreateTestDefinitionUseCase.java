package com.hefesto.tcpsentinel.testconfigmanagement.application.port.in;

import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinition;

/**
 * Inbound port interface for creating a TestDefinition.
 */
public interface CreateTestDefinitionUseCase {

    TestDefinition createTestDefinition(CreateTestDefinitionCommand command);
}
