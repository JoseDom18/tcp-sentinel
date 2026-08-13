package com.hefesto.tcpsentinel.testconfigmanagement.application.port.in;

import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinition;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinitionStatus;

import java.util.UUID;

public interface UpdateTestStatusUseCase {
    TestDefinition updateStatus(UUID id, TestDefinitionStatus newStatus);
}
