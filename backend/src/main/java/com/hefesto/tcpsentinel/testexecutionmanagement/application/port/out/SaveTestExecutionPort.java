package com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out;

import com.hefesto.tcpsentinel.testexecutionmanagement.domain.TestExecution;

public interface SaveTestExecutionPort {
    TestExecution save(TestExecution testExecution);
}
