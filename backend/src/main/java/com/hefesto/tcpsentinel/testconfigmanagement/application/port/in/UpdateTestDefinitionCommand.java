package com.hefesto.tcpsentinel.testconfigmanagement.application.port.in;

import lombok.Getter;

import java.util.Collections;
import java.util.List;
import java.util.UUID;

/**
 * Immutable command object for updating an existing TestDefinition.
 */
@Getter
public class UpdateTestDefinitionCommand {

    private final UUID id;
    private final String name;
    private final String description;
    private final List<UUID> assignedPlcIds;
    private final List<CheckpointCommand> checkpoints;

    public UpdateTestDefinitionCommand(
            UUID id,
            String name,
            String description,
            List<UUID> assignedPlcIds,
            List<CheckpointCommand> checkpoints
    ) {
        if (id == null) {
            throw new IllegalArgumentException("TestDefinition ID cannot be null");
        }
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("Test name must not be null or blank");
        }
        if (name.length() > 100) {
            throw new IllegalArgumentException("Test name cannot exceed 100 characters");
        }
        this.id = id;
        this.name = name.trim();
        this.description = description != null ? description.trim() : "";
        this.assignedPlcIds = assignedPlcIds != null ? Collections.unmodifiableList(assignedPlcIds) : Collections.emptyList();
        this.checkpoints = checkpoints != null ? Collections.unmodifiableList(checkpoints) : Collections.emptyList();
    }

    @Getter
    public static class CheckpointCommand {
        private final UUID id;
        private final String prompt;
        private final int sequenceOrder;
        private final boolean isPlcRequired;
        private final UUID mappedPlcId;
        private final UUID mappedPlcVariableId;
        private final String standardType;
        private final String targetValue1;
        private final String targetValue2;

        public CheckpointCommand(
                UUID id,
                String prompt,
                int sequenceOrder,
                boolean isPlcRequired,
                UUID mappedPlcId,
                UUID mappedPlcVariableId,
                String standardType,
                String targetValue1,
                String targetValue2
        ) {
            if (prompt == null || prompt.isBlank()) {
                throw new IllegalArgumentException("Checkpoint prompt must not be null or blank");
            }
            if (prompt.length() > 300) {
                throw new IllegalArgumentException("Checkpoint prompt cannot exceed 300 characters");
            }
            if (sequenceOrder < 1) {
                throw new IllegalArgumentException("Sequence order must be a positive integer");
            }
            if (isPlcRequired && (mappedPlcId == null || mappedPlcVariableId == null)) {
                throw new IllegalArgumentException("mappedPlcId and mappedPlcVariableId are required when isPlcRequired is true");
            }
            this.id = id;
            this.prompt = prompt.trim();
            this.sequenceOrder = sequenceOrder;
            this.isPlcRequired = isPlcRequired;
            this.mappedPlcId = isPlcRequired ? mappedPlcId : null;
            this.mappedPlcVariableId = isPlcRequired ? mappedPlcVariableId : null;
            this.standardType = isPlcRequired && standardType != null ? standardType.trim() : null;
            this.targetValue1 = isPlcRequired && targetValue1 != null ? targetValue1.trim() : null;
            this.targetValue2 = isPlcRequired && targetValue2 != null ? targetValue2.trim() : null;
        }

        public CheckpointCommand(
                UUID id,
                String prompt,
                int sequenceOrder,
                boolean isPlcRequired,
                UUID mappedPlcId,
                UUID mappedPlcVariableId
        ) {
            this(id, prompt, sequenceOrder, isPlcRequired, mappedPlcId, mappedPlcVariableId, null, null, null);
        }
    }
}

