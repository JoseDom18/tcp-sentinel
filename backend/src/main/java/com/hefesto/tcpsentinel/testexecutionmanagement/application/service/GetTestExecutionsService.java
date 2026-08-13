package com.hefesto.tcpsentinel.testexecutionmanagement.application.service;

import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.GetTestExecutionsUseCase;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.LoadTestExecutionPort;
import com.hefesto.tcpsentinel.testexecutionmanagement.domain.TestExecution;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;

import java.util.List;

@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class GetTestExecutionsService implements GetTestExecutionsUseCase {

    private final LoadTestExecutionPort loadTestExecutionPort;

    @Override
    public List<TestExecution> getTestExecutions(boolean includeArchived) {
        return loadTestExecutionPort.loadAll(includeArchived);
    }
}
