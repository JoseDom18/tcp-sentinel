package com.hefesto.tcpsentinel.testconfigmanagement.application.port.out;

import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinition;

/**
 * Outbound port for saving or updating a TestDefinition domain entity.
 */
public interface SaveTestDefinitionPort {

    TestDefinition save(TestDefinition testDefinition);
}
