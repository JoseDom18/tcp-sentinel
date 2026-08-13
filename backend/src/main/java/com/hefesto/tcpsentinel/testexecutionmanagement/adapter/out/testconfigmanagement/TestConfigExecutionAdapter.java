package com.hefesto.tcpsentinel.testexecutionmanagement.adapter.out.testconfigmanagement;

import com.hefesto.tcpsentinel.testconfigmanagement.application.port.in.GetTestDefinitionByIdQuery;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinition;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.exception.TestConfigNotFoundException;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.LoadTestConfigPort;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;

import java.util.Optional;
import java.util.UUID;

@RequiredArgsConstructor(access = AccessLevel.PUBLIC)
public class TestConfigExecutionAdapter implements LoadTestConfigPort {


    private final GetTestDefinitionByIdQuery getTestDefinitionByIdQuery;

    @Override
    public Optional<TestDefinition> loadTestDefinitionById(UUID testDefinitionId) {
        if (testDefinitionId == null) {
            return Optional.empty();
        }
        try {
            TestDefinition test = getTestDefinitionByIdQuery.getTestDefinitionById(testDefinitionId);
            return Optional.ofNullable(test);
        } catch (TestConfigNotFoundException e) {
            return Optional.empty();
        }
    }
}
