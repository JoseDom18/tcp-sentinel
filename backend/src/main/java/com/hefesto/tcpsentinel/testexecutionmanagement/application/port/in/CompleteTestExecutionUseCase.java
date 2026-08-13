package com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in;

import com.hefesto.tcpsentinel.testexecutionmanagement.domain.TestExecution;

import java.util.UUID;

public interface CompleteTestExecutionUseCase {
    TestExecution completeTestExecution(UUID testExecutionId);
}
