package com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in;

import com.hefesto.tcpsentinel.testexecutionmanagement.domain.TestExecution;

import java.util.List;

public interface GetTestExecutionsUseCase {
    List<TestExecution> getTestExecutions(boolean includeArchived);
}
