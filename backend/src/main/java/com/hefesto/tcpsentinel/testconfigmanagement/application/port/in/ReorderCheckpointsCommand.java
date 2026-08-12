package com.hefesto.tcpsentinel.testconfigmanagement.application.port.in;

import lombok.Getter;

import java.util.Collections;
import java.util.List;
import java.util.UUID;

/**
 * Immutable command object for reordering checkpoints of a TestDefinition.
 */
@Getter
public class ReorderCheckpointsCommand {

    private final UUID testDefinitionId;
    private final List<UUID> checkpointIdsInOrder;

    public ReorderCheckpointsCommand(UUID testDefinitionId, List<UUID> checkpointIdsInOrder) {
        if (testDefinitionId == null) {
            throw new IllegalArgumentException("testDefinitionId cannot be null");
        }
        if (checkpointIdsInOrder == null || checkpointIdsInOrder.isEmpty()) {
            throw new IllegalArgumentException("checkpointIdsInOrder cannot be null or empty");
        }
        this.testDefinitionId = testDefinitionId;
        this.checkpointIdsInOrder = Collections.unmodifiableList(checkpointIdsInOrder);
    }
}
