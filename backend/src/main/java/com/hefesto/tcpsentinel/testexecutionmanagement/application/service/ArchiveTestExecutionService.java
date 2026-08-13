package com.hefesto.tcpsentinel.testexecutionmanagement.application.service;

import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.ArchiveTestExecutionUseCase;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.LoadTestExecutionPort;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.SaveTestExecutionPort;
import com.hefesto.tcpsentinel.testexecutionmanagement.domain.TestExecution;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class ArchiveTestExecutionService implements ArchiveTestExecutionUseCase {

    private final LoadTestExecutionPort loadTestExecutionPort;
    private final SaveTestExecutionPort saveTestExecutionPort;

    @Override
    @Transactional
    public void archiveTestExecution(UUID id) {
        if (id == null) {
            return;
        }
        TestExecution execution = loadTestExecutionPort.loadById(id)
                .orElseThrow(() -> new IllegalArgumentException("TestExecution with ID " + id + " not found"));

        execution.archive();
        saveTestExecutionPort.save(execution);
    }
}
