package com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in;

import com.hefesto.tcpsentinel.testexecutionmanagement.domain.TestExecution;

public interface RecordCheckpointResultUseCase {
    TestExecution recordCheckpointResult(RecordCheckpointResultCommand command);
}
