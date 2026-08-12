package com.hefesto.tcpsentinel.testconfigmanagement.application.port.in;

import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinition;

import java.util.UUID;

/**
 * Inbound query interface for fetching a single TestDefinition by ID.
 */
public interface GetTestDefinitionByIdQuery {

    TestDefinition getTestDefinitionById(UUID id);
}
