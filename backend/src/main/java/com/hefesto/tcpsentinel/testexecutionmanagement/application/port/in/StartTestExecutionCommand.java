package com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in;

import lombok.Getter;

import java.util.Collections;
import java.util.List;
import java.util.UUID;

@Getter
public class StartTestExecutionCommand {

    private final UUID testDefinitionId;
    private final UUID operatorId;
    private final String operatorName;
    private final List<UUID> auxiliaryIds;

    public StartTestExecutionCommand(UUID testDefinitionId, UUID operatorId, String operatorName, List<UUID> auxiliaryIds) {
        if (testDefinitionId == null) {
            throw new IllegalArgumentException("testDefinitionId cannot be null");
        }
        if (operatorId == null || operatorName == null || operatorName.isBlank()) {
            throw new IllegalArgumentException("operatorId and operatorName are required");
        }
        this.testDefinitionId = testDefinitionId;
        this.operatorId = operatorId;
        this.operatorName = operatorName.trim();
        this.auxiliaryIds = auxiliaryIds != null ? Collections.unmodifiableList(auxiliaryIds) : Collections.emptyList();
    }
}
