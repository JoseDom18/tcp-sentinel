package com.hefesto.tcpsentinel.testconfigmanagement.application.port.out;

import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinitionStatus;

import java.util.UUID;

/**
 * Outbound port for updating status of a TestDefinition.
 */
public interface UpdateTestDefinitionStatePort {

    void updateStatus(UUID id, TestDefinitionStatus status);
}
