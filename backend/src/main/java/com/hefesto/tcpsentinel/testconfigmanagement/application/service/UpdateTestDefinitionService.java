package com.hefesto.tcpsentinel.testconfigmanagement.application.service;

import com.hefesto.tcpsentinel.testconfigmanagement.application.port.in.UpdateTestDefinitionCommand;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.in.UpdateTestDefinitionUseCase;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.CheckTestExecutionHistoryPort;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.LoadPlcPort;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.LoadTestDefinitionPort;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.SaveTestDefinitionPort;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestCheckpoint;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinition;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.exception.TestConfigNotFoundException;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

/**
 * Service implementing UpdateTestDefinitionUseCase with automatic versioning safeguards for executed tests.
 */
@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class UpdateTestDefinitionService implements UpdateTestDefinitionUseCase {

    private final LoadTestDefinitionPort loadTestDefinitionPort;
    private final SaveTestDefinitionPort saveTestDefinitionPort;
    private final CheckTestExecutionHistoryPort checkTestExecutionHistoryPort;
    private final LoadPlcPort loadPlcPort;

    @Override
    @Transactional
    public TestDefinition updateTestDefinition(UpdateTestDefinitionCommand command) {
        if (command == null) {
            throw new IllegalArgumentException("UpdateTestDefinitionCommand cannot be null");
        }

        TestDefinition existingTest = loadTestDefinitionPort.loadById(command.getId())
                .orElseThrow(() -> new TestConfigNotFoundException(command.getId()));

        // Validate assigned PLCs exist if loadPlcPort is provided
        if (command.getAssignedPlcIds() != null && loadPlcPort != null) {
            for (UUID plcId : command.getAssignedPlcIds()) {
                if (!loadPlcPort.existsPlcById(plcId)) {
                    throw new IllegalArgumentException("Assigned PLC with ID " + plcId + " does not exist");
                }
            }
        }

        List<TestCheckpoint> newDomainCheckpoints = new ArrayList<>();
        if (command.getCheckpoints() != null) {
            for (UpdateTestDefinitionCommand.CheckpointCommand chkCmd : command.getCheckpoints()) {
                com.hefesto.tcpsentinel.testconfigmanagement.domain.EvaluationStandard std = null;
                if (chkCmd.isPlcRequired() && chkCmd.getStandardType() != null) {
                    std = com.hefesto.tcpsentinel.testconfigmanagement.domain.EvaluationStandard.create(
                            com.hefesto.tcpsentinel.testconfigmanagement.domain.EvaluationStandard.StandardType.valueOf(chkCmd.getStandardType()),
                            chkCmd.getTargetValue1(),
                            chkCmd.getTargetValue2()
                    );
                }
                TestCheckpoint domainChk = TestCheckpoint.update(
                        chkCmd.getId(),
                        existingTest.getId(),
                        chkCmd.getPrompt(),
                        chkCmd.getSequenceOrder(),
                        chkCmd.isPlcRequired(),
                        chkCmd.getMappedPlcId(),
                        chkCmd.getMappedPlcVariableId(),
                        command.getAssignedPlcIds(),
                        std
                );
                newDomainCheckpoints.add(domainChk);
            }
        }


        boolean hasHistory = checkTestExecutionHistoryPort != null && checkTestExecutionHistoryPort.hasExecutionHistory(existingTest.getId());

        if (hasHistory) {
            // Archive existing version to preserve historical logs
            existingTest.archive();
            saveTestDefinitionPort.save(existingTest);

            // Spawn new incremental version v+1
            TestDefinition newVersion = existingTest.createNewVersion(
                    command.getName(),
                    command.getDescription(),
                    command.getAssignedPlcIds(),
                    newDomainCheckpoints
            );
            return saveTestDefinitionPort.save(newVersion);
        } else {
            // Direct in-place update for unexecuted tests
            existingTest.updateDetails(
                    command.getName(),
                    command.getDescription(),
                    command.getAssignedPlcIds(),
                    newDomainCheckpoints
            );
            return saveTestDefinitionPort.save(existingTest);
        }
    }
}
