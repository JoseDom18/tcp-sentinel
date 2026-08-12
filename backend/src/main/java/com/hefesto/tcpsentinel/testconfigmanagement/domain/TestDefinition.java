package com.hefesto.tcpsentinel.testconfigmanagement.domain;

import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

/**
 * Domain entity (Aggregate Root) representing a TestDefinition template.
 */
@Getter
@AllArgsConstructor(access = AccessLevel.PACKAGE)
public class TestDefinition {

    private final UUID id;
    private String name;
    private String description;
    private int version;
    private TestDefinitionStatus status;
    private final LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private final List<UUID> assignedPlcIds;
    private final List<TestCheckpoint> checkpoints;

    public static TestDefinition create(
            String name,
            String description,
            List<UUID> assignedPlcIds,
            List<TestCheckpoint> checkpoints
    ) {
        validateName(name);
        UUID newId = UUID.randomUUID();
        LocalDateTime now = LocalDateTime.now();
        List<UUID> plcs = assignedPlcIds != null ? new ArrayList<>(assignedPlcIds) : new ArrayList<>();
        List<TestCheckpoint> chks = checkpoints != null ? new ArrayList<>(checkpoints) : new ArrayList<>();

        return new TestDefinition(
                newId,
                name.trim(),
                description != null ? description.trim() : "",
                1,
                TestDefinitionStatus.DRAFT,
                now,
                now,
                plcs,
                chks
        );
    }

    public static TestDefinition reconstitute(
            UUID id,
            String name,
            String description,
            int version,
            TestDefinitionStatus status,
            LocalDateTime createdAt,
            LocalDateTime updatedAt,
            List<UUID> assignedPlcIds,
            List<TestCheckpoint> checkpoints
    ) {
        return new TestDefinition(
                id,
                name,
                description,
                version,
                status,
                createdAt,
                updatedAt,
                assignedPlcIds != null ? assignedPlcIds : new ArrayList<>(),
                checkpoints != null ? checkpoints : new ArrayList<>()
        );
    }

    public void updateDetails(
            String name,
            String description,
            List<UUID> newAssignedPlcIds,
            List<TestCheckpoint> newCheckpoints
    ) {
        validateName(name);
        this.name = name.trim();
        this.description = description != null ? description.trim() : "";
        this.updatedAt = LocalDateTime.now();

        if (newAssignedPlcIds != null) {
            this.assignedPlcIds.clear();
            this.assignedPlcIds.addAll(newAssignedPlcIds);
        }

        if (newCheckpoints != null) {
            this.checkpoints.clear();
            this.checkpoints.addAll(newCheckpoints);
        }

        // Clean up checkpoints mapping variables to PLCs that are no longer assigned
        for (TestCheckpoint chk : this.checkpoints) {
            if (chk.isPlcRequired() && chk.getMappedPlcId() != null && !this.assignedPlcIds.contains(chk.getMappedPlcId())) {
                chk.clearPlcMapping();
            }
        }
    }

    public TestDefinition createNewVersion(
            String newName,
            String newDescription,
            List<UUID> newAssignedPlcIds,
            List<TestCheckpoint> newCheckpoints
    ) {
        validateName(newName);
        LocalDateTime now = LocalDateTime.now();

        return new TestDefinition(
                UUID.randomUUID(),
                newName.trim(),
                newDescription != null ? newDescription.trim() : "",
                this.version + 1,
                TestDefinitionStatus.ACTIVE,
                now,
                now,
                newAssignedPlcIds != null ? new ArrayList<>(newAssignedPlcIds) : new ArrayList<>(this.assignedPlcIds),
                newCheckpoints != null ? new ArrayList<>(newCheckpoints) : new ArrayList<>(this.checkpoints)
        );
    }

    public void archive() {
        this.status = TestDefinitionStatus.ARCHIVED;
        this.updatedAt = LocalDateTime.now();
    }

    public void publish() {
        this.status = TestDefinitionStatus.ACTIVE;
        this.updatedAt = LocalDateTime.now();
    }

    private static void validateName(String name) {
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("TestDefinition name cannot be null or blank");
        }
        if (name.length() > 100) {
            throw new IllegalArgumentException("TestDefinition name cannot exceed 100 characters");
        }
    }
}
