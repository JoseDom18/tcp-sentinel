package com.hefesto.tcpsentinel.testexecutionmanagement.application.service;

import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.RecordCheckpointResultCommand;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.RecordCheckpointResultUseCase;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.LoadTestExecutionPort;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.SaveTestExecutionPort;
import com.hefesto.tcpsentinel.testexecutionmanagement.domain.TestExecution;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.transaction.annotation.Transactional;

@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class RecordCheckpointResultService implements RecordCheckpointResultUseCase {

    private final LoadTestExecutionPort loadTestExecutionPort;
    private final SaveTestExecutionPort saveTestExecutionPort;

    @Override
    @Transactional
    public TestExecution recordCheckpointResult(RecordCheckpointResultCommand command) {
        if (command == null) {
            throw new IllegalArgumentException("RecordCheckpointResultCommand cannot be null");
        }

        TestExecution execution = loadTestExecutionPort.loadById(command.getTestExecutionId())
                .orElseThrow(() -> new IllegalArgumentException("TestExecution with ID " + command.getTestExecutionId() + " not found"));

        execution.updateCheckpointResult(
                command.getCheckpointId(),
                command.getResultStatus(),
                command.getUserComment(),
                command.getMeasuredValue(),
                command.getRetryCount()
        );

        return saveTestExecutionPort.save(execution);
    }
}
