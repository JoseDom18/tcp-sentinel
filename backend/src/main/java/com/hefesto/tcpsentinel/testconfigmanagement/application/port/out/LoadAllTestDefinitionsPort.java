package com.hefesto.tcpsentinel.testconfigmanagement.application.port.out;

import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinition;

import java.util.List;

/**
 * Outbound port for loading all TestDefinitions with search filter.
 */
public interface LoadAllTestDefinitionsPort {

    List<TestDefinition> loadAll(String search);
}
