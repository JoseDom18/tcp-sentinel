package com.hefesto.tcpsentinel.testexecutionmanagement.application.service;

import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.CompleteTestExecutionUseCase;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.LoadTestExecutionPort;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.SaveTestExecutionPort;
import com.hefesto.tcpsentinel.testexecutionmanagement.domain.TestExecution;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class CompleteTestExecutionService implements CompleteTestExecutionUseCase {

    private final LoadTestExecutionPort loadTestExecutionPort;
    private final SaveTestExecutionPort saveTestExecutionPort;

    @Override
    @Transactional
    public TestExecution completeTestExecution(UUID testExecutionId) {
        if (testExecutionId == null) {
            throw new IllegalArgumentException("testExecutionId cannot be null");
        }

        TestExecution execution = loadTestExecutionPort.loadById(testExecutionId)
                .orElseThrow(() -> new IllegalArgumentException("TestExecution with ID " + testExecutionId + " not found"));

        execution.completeExecution();

        return saveTestExecutionPort.save(execution);
    }
}
