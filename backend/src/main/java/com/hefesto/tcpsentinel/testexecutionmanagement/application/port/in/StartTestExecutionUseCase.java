package com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in;

import com.hefesto.tcpsentinel.testexecutionmanagement.domain.TestExecution;

public interface StartTestExecutionUseCase {
    TestExecution startTestExecution(StartTestExecutionCommand command);
}
