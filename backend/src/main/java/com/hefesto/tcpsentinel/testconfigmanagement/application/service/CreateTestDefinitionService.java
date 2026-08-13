package com.hefesto.tcpsentinel.testconfigmanagement.application.service;

import com.hefesto.tcpsentinel.testconfigmanagement.application.port.in.CreateTestDefinitionCommand;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.in.CreateTestDefinitionUseCase;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.LoadPlcPort;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.SaveTestDefinitionPort;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestCheckpoint;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinition;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

/**
 * Application service implementing CreateTestDefinitionUseCase.
 */
@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class CreateTestDefinitionService implements CreateTestDefinitionUseCase {

    private final SaveTestDefinitionPort saveTestDefinitionPort;
    private final LoadPlcPort loadPlcPort;

    @Override
    @Transactional
    public TestDefinition createTestDefinition(CreateTestDefinitionCommand command) {
        if (command == null) {
            throw new IllegalArgumentException("CreateTestDefinitionCommand cannot be null");
        }

        // Validate assigned PLCs exist if loadPlcPort is provided
        if (command.getAssignedPlcIds() != null && loadPlcPort != null) {
            for (UUID plcId : command.getAssignedPlcIds()) {
                if (!loadPlcPort.existsPlcById(plcId)) {
                    throw new IllegalArgumentException("Assigned PLC with ID " + plcId + " does not exist");
                }
            }
        }

        UUID tempDefinitionId = UUID.randomUUID();
        List<TestCheckpoint> domainCheckpoints = new ArrayList<>();
        if (command.getCheckpoints() != null) {
            for (CreateTestDefinitionCommand.CheckpointCommand chkCmd : command.getCheckpoints()) {
                com.hefesto.tcpsentinel.testconfigmanagement.domain.EvaluationStandard std = null;
                if (chkCmd.isPlcRequired() && chkCmd.getStandardType() != null) {
                    std = com.hefesto.tcpsentinel.testconfigmanagement.domain.EvaluationStandard.create(
                            com.hefesto.tcpsentinel.testconfigmanagement.domain.EvaluationStandard.StandardType.valueOf(chkCmd.getStandardType()),
                            chkCmd.getTargetValue1(),
                            chkCmd.getTargetValue2()
                    );
                }
                TestCheckpoint domainChk = TestCheckpoint.create(
                        tempDefinitionId,
                        chkCmd.getPrompt(),
                        chkCmd.getSequenceOrder(),
                        chkCmd.isPlcRequired(),
                        chkCmd.getMappedPlcId(),
                        chkCmd.getMappedPlcVariableId(),
                        command.getAssignedPlcIds(),
                        std
                );
                domainCheckpoints.add(domainChk);
            }
        }


        TestDefinition testDefinition = TestDefinition.create(
                command.getName(),
                command.getDescription(),
                command.getAssignedPlcIds(),
                domainCheckpoints
        );

        return saveTestDefinitionPort.save(testDefinition);
    }
}
