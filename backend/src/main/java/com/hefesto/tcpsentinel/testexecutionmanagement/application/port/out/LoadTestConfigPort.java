package com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out;

import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinition;

import java.util.Optional;
import java.util.UUID;

public interface LoadTestConfigPort {
    Optional<TestDefinition> loadTestDefinitionById(UUID testDefinitionId);
}
