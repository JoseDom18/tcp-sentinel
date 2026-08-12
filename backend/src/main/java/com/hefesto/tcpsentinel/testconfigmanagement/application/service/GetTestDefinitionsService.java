package com.hefesto.tcpsentinel.testconfigmanagement.application.service;

import com.hefesto.tcpsentinel.testconfigmanagement.application.port.in.GetTestDefinitionsQuery;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.LoadAllTestDefinitionsPort;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinition;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Service implementing GetTestDefinitionsQuery.
 */
@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class GetTestDefinitionsService implements GetTestDefinitionsQuery {

    private final LoadAllTestDefinitionsPort loadAllTestDefinitionsPort;

    @Override
    @Transactional(readOnly = true)
    public List<TestDefinition> getTestDefinitions(String search) {
        return loadAllTestDefinitionsPort.loadAll(search);
    }
}
