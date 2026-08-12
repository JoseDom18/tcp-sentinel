package com.hefesto.tcpsentinel.testconfigmanagement.application.service;

import com.hefesto.tcpsentinel.testconfigmanagement.application.port.in.ReorderCheckpointsCommand;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.in.ReorderCheckpointsUseCase;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.LoadTestDefinitionPort;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.SaveTestDefinitionPort;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestCheckpoint;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinition;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.exception.TestConfigNotFoundException;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.transaction.annotation.Transactional;

import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

/**
 * Application service for reordering checkpoints in a TestDefinition.
 */
@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class ReorderCheckpointsService implements ReorderCheckpointsUseCase {

    private final LoadTestDefinitionPort loadTestDefinitionPort;
    private final SaveTestDefinitionPort saveTestDefinitionPort;

    @Override
    @Transactional
    public TestDefinition reorderCheckpoints(ReorderCheckpointsCommand command) {
        if (command == null) {
            throw new IllegalArgumentException("ReorderCheckpointsCommand cannot be null");
        }

        TestDefinition test = loadTestDefinitionPort.loadById(command.getTestDefinitionId())
                .orElseThrow(() -> new TestConfigNotFoundException(command.getTestDefinitionId()));

        List<UUID> orderedIds = command.getCheckpointIdsInOrder();
        List<TestCheckpoint> checkpoints = test.getCheckpoints() != null ? test.getCheckpoints()
                : Collections.emptyList();
        Map<UUID, TestCheckpoint> checkpointMap = checkpoints.stream()
                .collect(Collectors.toMap(chk -> chk.getId(), chk -> chk));

        for (int i = 0; i < orderedIds.size(); i++) {
            UUID chkId = orderedIds.get(i);
            TestCheckpoint chk = checkpointMap.get(chkId);
            if (chk != null) {
                chk.updateSequenceOrder(i + 1);
            }
        }

        return saveTestDefinitionPort.save(test);
    }
}
