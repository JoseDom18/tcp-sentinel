package com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out;

import com.hefesto.tcpsentinel.testexecutionmanagement.domain.TestExecution;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface LoadTestExecutionPort {
    Optional<TestExecution> loadById(UUID id);
    List<TestExecution> loadAll(boolean includeArchived);
}
