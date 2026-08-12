package com.hefesto.tcpsentinel.testconfigmanagement.domain;

import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.List;
import java.util.UUID;

/**
 * Domain entity representing an individual question or checkpoint within a TestDefinition.
 */
@Getter
@AllArgsConstructor(access = AccessLevel.PACKAGE)
public class TestCheckpoint {

    private final UUID id;
    private final UUID testDefinitionId;
    private final String prompt;
    private int sequenceOrder;
    private final boolean isPlcRequired;
    private UUID mappedPlcId;
    private UUID mappedPlcVariableId;

    public static TestCheckpoint create(
            UUID testDefinitionId,
            String prompt,
            int sequenceOrder,
            boolean isPlcRequired,
            UUID mappedPlcId,
            UUID mappedPlcVariableId,
            List<UUID> assignedPlcIds
    ) {
        validate(prompt, isPlcRequired, mappedPlcId, mappedPlcVariableId, assignedPlcIds);
        return new TestCheckpoint(
                UUID.randomUUID(),
                testDefinitionId,
                prompt.trim(),
                sequenceOrder,
                isPlcRequired,
                isPlcRequired ? mappedPlcId : null,
                isPlcRequired ? mappedPlcVariableId : null
        );
    }

    public static TestCheckpoint reconstitute(
            UUID id,
            UUID testDefinitionId,
            String prompt,
            int sequenceOrder,
            boolean isPlcRequired,
            UUID mappedPlcId,
            UUID mappedPlcVariableId
    ) {
        return new TestCheckpoint(
                id,
                testDefinitionId,
                prompt,
                sequenceOrder,
                isPlcRequired,
                mappedPlcId,
                mappedPlcVariableId
        );
    }

    public static TestCheckpoint update(
            UUID id,
            UUID testDefinitionId,
            String prompt,
            int sequenceOrder,
            boolean isPlcRequired,
            UUID mappedPlcId,
            UUID mappedPlcVariableId,
            List<UUID> assignedPlcIds
    ) {
        validate(prompt, isPlcRequired, mappedPlcId, mappedPlcVariableId, assignedPlcIds);
        return new TestCheckpoint(
                id != null ? id : UUID.randomUUID(),
                testDefinitionId,
                prompt.trim(),
                sequenceOrder,
                isPlcRequired,
                isPlcRequired ? mappedPlcId : null,
                isPlcRequired ? mappedPlcVariableId : null
        );
    }

    public void updateSequenceOrder(int newOrder) {
        if (newOrder < 1) {
            throw new IllegalArgumentException("Sequence order must be a positive integer");
        }
        this.sequenceOrder = newOrder;
    }

    public void clearPlcMapping() {
        this.mappedPlcId = null;
        this.mappedPlcVariableId = null;
    }

    private static void validate(
            String prompt,
            boolean isPlcRequired,
            UUID mappedPlcId,
            UUID mappedPlcVariableId,
            List<UUID> assignedPlcIds
    ) {
        if (prompt == null || prompt.isBlank()) {
            throw new IllegalArgumentException("Checkpoint prompt text must not be null or blank");
        }
        if (prompt.length() > 300) {
            throw new IllegalArgumentException("Checkpoint prompt cannot exceed 300 characters");
        }
        if (isPlcRequired) {
            if (mappedPlcId == null || mappedPlcVariableId == null) {
                throw new IllegalArgumentException("mappedPlcId and mappedPlcVariableId are required when isPlcRequired is true");
            }
            if (assignedPlcIds != null && !assignedPlcIds.contains(mappedPlcId)) {
                throw new IllegalArgumentException("Selected PLC variable is not from a PLC assigned to this test");
            }
        }
    }
}
