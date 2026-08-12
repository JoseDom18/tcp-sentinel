package com.hefesto.tcpsentinel.testconfigmanagement.application.port.in;

import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinition;

/**
 * Inbound port interface for reordering test checkpoints.
 */
public interface ReorderCheckpointsUseCase {

    TestDefinition reorderCheckpoints(ReorderCheckpointsCommand command);
}
