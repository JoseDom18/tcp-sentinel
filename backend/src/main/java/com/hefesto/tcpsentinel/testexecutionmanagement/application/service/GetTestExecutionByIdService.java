package com.hefesto.tcpsentinel.testexecutionmanagement.application.service;

import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.GetTestExecutionByIdUseCase;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.LoadTestExecutionPort;
import com.hefesto.tcpsentinel.testexecutionmanagement.domain.TestExecution;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;

import java.util.UUID;

@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class GetTestExecutionByIdService implements GetTestExecutionByIdUseCase {

    private final LoadTestExecutionPort loadTestExecutionPort;

    @Override
    public TestExecution getTestExecutionById(UUID id) {
        if (id == null) {
            throw new IllegalArgumentException("id cannot be null");
        }
        return loadTestExecutionPort.loadById(id)
                .orElseThrow(() -> new IllegalArgumentException("TestExecution with ID " + id + " not found"));
    }
}
