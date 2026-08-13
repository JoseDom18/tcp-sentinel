package com.hefesto.tcpsentinel.testexecutionmanagement.application.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestCheckpoint;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinition;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.StartTestExecutionCommand;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.StartTestExecutionUseCase;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.LoadAuxiliaryPort;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.LoadPlcPort;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.LoadTestConfigPort;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.SaveTestExecutionPort;
import com.hefesto.tcpsentinel.testexecutionmanagement.domain.ExecutionCheckpointResult;
import com.hefesto.tcpsentinel.testexecutionmanagement.domain.TestExecution;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class StartTestExecutionService implements StartTestExecutionUseCase {

    private final LoadTestConfigPort loadTestConfigPort;
    private final LoadPlcPort loadPlcPort;
    private final LoadAuxiliaryPort loadAuxiliaryPort;
    private final SaveTestExecutionPort saveTestExecutionPort;
    private final ObjectMapper objectMapper;

    @Override
    @Transactional
    public TestExecution startTestExecution(StartTestExecutionCommand command) {
        if (command == null) {
            throw new IllegalArgumentException("StartTestExecutionCommand cannot be null");
        }

        TestDefinition testDef = loadTestConfigPort.loadTestDefinitionById(command.getTestDefinitionId())
                .orElseThrow(() -> new IllegalArgumentException("TestDefinition with ID " + command.getTestDefinitionId() + " not found"));

        List<TestExecution.AuxiliaryInfo> auxiliaries = new ArrayList<>();
        if (command.getAuxiliaryIds() != null) {
            for (UUID auxId : command.getAuxiliaryIds()) {
                loadAuxiliaryPort.loadAuxiliaryById(auxId)
                        .ifPresent(details -> auxiliaries.add(new TestExecution.AuxiliaryInfo(details.id(), details.fullName())));
            }
        }

        String snapshotJson;
        try {
            snapshotJson = objectMapper.writeValueAsString(testDef);
        } catch (JsonProcessingException e) {
            snapshotJson = "{\"id\":\"" + testDef.getId() + "\",\"name\":\"" + testDef.getName() + "\"}";
        }

        List<ExecutionCheckpointResult> initialResults = new ArrayList<>();
        if (testDef.getCheckpoints() != null) {
            for (TestCheckpoint chk : testDef.getCheckpoints()) {
                String plcName = null;
                String varAddress = null;

                if (chk.isPlcRequired() && chk.getMappedPlcId() != null) {
                    LoadPlcPort.PlcDetails plcDetails = loadPlcPort.getPlcDetails(chk.getMappedPlcId());
                    if (plcDetails != null) {
                        plcName = plcDetails.name();
                    }
                    if (chk.getMappedPlcVariableId() != null) {
                        varAddress = chk.getMappedPlcVariableId().toString();
                    }
                }

                String stdType = chk.getEvaluationStandard() != null ? chk.getEvaluationStandard().getStandardType().name() : null;
                String val1 = chk.getEvaluationStandard() != null ? chk.getEvaluationStandard().getTargetValue1() : null;
                String val2 = chk.getEvaluationStandard() != null ? chk.getEvaluationStandard().getTargetValue2() : null;

                ExecutionCheckpointResult res = ExecutionCheckpointResult.create(
                        null,
                        chk.getSequenceOrder(),
                        chk.getId(),
                        chk.getPrompt(),
                        chk.isPlcRequired(),
                        chk.getMappedPlcId(),
                        plcName,
                        varAddress,
                        stdType,
                        val1,
                        val2
                );
                initialResults.add(res);
            }
        }

        TestExecution execution = TestExecution.create(
                testDef.getId(),
                testDef.getVersion(),
                command.getOperatorId(),
                command.getOperatorName(),
                auxiliaries,
                snapshotJson,
                initialResults
        );

        return saveTestExecutionPort.save(execution);
    }
}
