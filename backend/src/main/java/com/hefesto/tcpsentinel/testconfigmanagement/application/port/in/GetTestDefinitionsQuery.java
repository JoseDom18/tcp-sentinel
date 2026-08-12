package com.hefesto.tcpsentinel.testconfigmanagement.application.port.in;

import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinition;

import java.util.List;

/**
 * Inbound query interface for listing all TestDefinitions with search filtering.
 */
public interface GetTestDefinitionsQuery {

    List<TestDefinition> getTestDefinitions(String search);
}
