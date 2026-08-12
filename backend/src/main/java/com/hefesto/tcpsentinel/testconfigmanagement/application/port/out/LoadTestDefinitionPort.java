package com.hefesto.tcpsentinel.testconfigmanagement.application.port.out;

import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinition;

import java.util.Optional;
import java.util.UUID;

/**
 * Outbound port for loading a single TestDefinition by ID.
 */
public interface LoadTestDefinitionPort {

    Optional<TestDefinition> loadById(UUID id);
}
