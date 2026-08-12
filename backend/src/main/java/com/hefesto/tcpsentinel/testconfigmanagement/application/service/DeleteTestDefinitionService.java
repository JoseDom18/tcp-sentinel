package com.hefesto.tcpsentinel.testconfigmanagement.application.service;

import com.hefesto.tcpsentinel.testconfigmanagement.application.port.in.DeleteTestDefinitionUseCase;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.CheckTestExecutionHistoryPort;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.DeleteTestDefinitionPort;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.LoadTestDefinitionPort;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.UpdateTestDefinitionStatePort;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinitionStatus;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.exception.TestConfigNotFoundException;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

/**
 * Service implementing DeleteTestDefinitionUseCase with soft-delete/archiving for executed tests.
 */
@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class DeleteTestDefinitionService implements DeleteTestDefinitionUseCase {

    private final LoadTestDefinitionPort loadTestDefinitionPort;
    private final DeleteTestDefinitionPort deleteTestDefinitionPort;
    private final UpdateTestDefinitionStatePort updateTestDefinitionStatePort;
    private final CheckTestExecutionHistoryPort checkTestExecutionHistoryPort;

    @Override
    @Transactional
    public void deleteTestDefinition(UUID id) {
        if (id == null) {
            throw new IllegalArgumentException("TestDefinition ID cannot be null");
        }

        if (!loadTestDefinitionPort.loadById(id).isPresent()) {
            throw new TestConfigNotFoundException(id);
        }

        boolean hasHistory = checkTestExecutionHistoryPort != null && checkTestExecutionHistoryPort.hasExecutionHistory(id);

        if (hasHistory) {
            // Soft delete by archiving to preserve historical execution logs
            updateTestDefinitionStatePort.updateStatus(id, TestDefinitionStatus.ARCHIVED);
        } else {
            // Hard physical delete for unexecuted tests
            deleteTestDefinitionPort.deleteById(id);
        }
    }
}
