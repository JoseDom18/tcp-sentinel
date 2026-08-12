package com.hefesto.tcpsentinel.testconfigmanagement.application.service;

import com.hefesto.tcpsentinel.testconfigmanagement.application.port.in.GetTestDefinitionByIdQuery;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.LoadTestDefinitionPort;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinition;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.exception.TestConfigNotFoundException;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

/**
 * Service implementing GetTestDefinitionByIdQuery.
 */
@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class GetTestDefinitionByIdService implements GetTestDefinitionByIdQuery {

    private final LoadTestDefinitionPort loadTestDefinitionPort;

    @Override
    @Transactional(readOnly = true)
    public TestDefinition getTestDefinitionById(UUID id) {
        return loadTestDefinitionPort.loadById(id)
                .orElseThrow(() -> new TestConfigNotFoundException(id));
    }
}
