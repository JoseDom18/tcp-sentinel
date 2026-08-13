package com.hefesto.tcpsentinel.testexecutionmanagement.domain;

import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;


/**
 * Aggregate root representing an active or completed Test Execution session.
 */
@Getter
@AllArgsConstructor(access = AccessLevel.PACKAGE)
public class TestExecution {

    public enum OverallResult {
        PASSED,
        FAILED
    }

    private final UUID id;
    private final UUID testDefinitionId;
    private final int testDefinitionVersion;
    private ExecutionStatus status;
    private OverallResult overallResult;
    private final LocalDateTime executionDate;
    private final UUID operatorId;
    private final String operatorName;
    private int totalCheckpoints;
    private int passedCount;
    private int failedCount;
    private int skippedCount;
    private Integer executionDurationSeconds;
    private final String configSnapshot;
    private boolean isArchived;
    private LocalDateTime archivedAt;
    private final LocalDateTime startedAt;
    private LocalDateTime completedAt;
    private final List<AuxiliaryInfo> auxiliaries;
    private final List<ExecutionCheckpointResult> checkpointResults;

    @Getter
    @AllArgsConstructor
    public static class AuxiliaryInfo {
        private final UUID auxiliaryId;
        private final String auxiliaryName;
    }

    public static TestExecution create(
            UUID testDefinitionId,
            int testDefinitionVersion,
            UUID operatorId,
            String operatorName,
            List<AuxiliaryInfo> auxiliaries,
            String configSnapshot,
            List<ExecutionCheckpointResult> initialCheckpoints
    ) {
        if (testDefinitionId == null) {
            throw new IllegalArgumentException("testDefinitionId cannot be null");
        }
        if (operatorId == null || operatorName == null || operatorName.isBlank()) {
            throw new IllegalArgumentException("Operator ID and name are required");
        }
        if (configSnapshot == null || configSnapshot.isBlank()) {
            throw new IllegalArgumentException("configSnapshot cannot be null or blank");
        }

        LocalDateTime now = LocalDateTime.now();
        List<ExecutionCheckpointResult> chks = initialCheckpoints != null ? new ArrayList<>(initialCheckpoints) : new ArrayList<>();
        return new TestExecution(
                UUID.randomUUID(),
                testDefinitionId,
                testDefinitionVersion,
                ExecutionStatus.IN_PROGRESS,
                null,
                now,
                operatorId,
                operatorName.trim(),
                chks.size(),
                0,
                0,
                chks.size(),
                null,
                configSnapshot,
                false,
                null,
                now,
                null,
                auxiliaries != null ? new ArrayList<>(auxiliaries) : new ArrayList<>(),
                chks
        );
    }

    public static TestExecution reconstitute(
            UUID id,
            UUID testDefinitionId,
            int testDefinitionVersion,
            ExecutionStatus status,
            OverallResult overallResult,
            LocalDateTime executionDate,
            UUID operatorId,
            String operatorName,
            int totalCheckpoints,
            int passedCount,
            int failedCount,
            int skippedCount,
            Integer executionDurationSeconds,
            String configSnapshot,
            boolean isArchived,
            LocalDateTime archivedAt,
            LocalDateTime startedAt,
            LocalDateTime completedAt,
            List<AuxiliaryInfo> auxiliaries,
            List<ExecutionCheckpointResult> checkpointResults
    ) {
        return new TestExecution(
                id,
                testDefinitionId,
                testDefinitionVersion,
                status,
                overallResult,
                executionDate,
                operatorId,
                operatorName,
                totalCheckpoints,
                passedCount,
                failedCount,
                skippedCount,
                executionDurationSeconds,
                configSnapshot,
                isArchived,
                archivedAt,
                startedAt,
                completedAt,
                auxiliaries != null ? new ArrayList<>(auxiliaries) : new ArrayList<>(),
                checkpointResults != null ? new ArrayList<>(checkpointResults) : new ArrayList<>()
        );
    }

    public void updateCheckpointResult(UUID checkpointId, ExecutionCheckpointResult.ResultStatus resultStatus, String comment, String measuredVal, int retryCount) {
        if (this.status != ExecutionStatus.IN_PROGRESS) {
            throw new IllegalStateException("Cannot update checkpoint results on a non-active test execution session");
        }
        for (ExecutionCheckpointResult res : checkpointResults) {
            if (res.getCheckpointId().equals(checkpointId)) {
                res.recordResult(resultStatus, comment, measuredVal, retryCount);
                recalculateCounts();
                return;
            }
        }
        throw new IllegalArgumentException("Checkpoint ID " + checkpointId + " not found in this test execution");
    }

    public void completeExecution() {
        if (this.status != ExecutionStatus.IN_PROGRESS) {
            throw new IllegalStateException("Execution session is not in progress");
        }
        this.completedAt = LocalDateTime.now();
        this.status = ExecutionStatus.COMPLETED;
        this.executionDurationSeconds = (int) Duration.between(this.startedAt, this.completedAt).toSeconds();
        recalculateCounts();
        this.overallResult = (this.failedCount == 0 && this.skippedCount == 0) ? OverallResult.PASSED : OverallResult.FAILED;
    }

    public void abortExecution() {
        if (this.status != ExecutionStatus.IN_PROGRESS) {
            throw new IllegalStateException("Execution session is not in progress");
        }
        this.completedAt = LocalDateTime.now();
        this.status = ExecutionStatus.ABORTED;
        this.executionDurationSeconds = (int) Duration.between(this.startedAt, this.completedAt).toSeconds();
        recalculateCounts();
        this.overallResult = OverallResult.FAILED;
    }

    public void archive() {
        if (this.isArchived) {
            return;
        }
        this.isArchived = true;
        this.archivedAt = LocalDateTime.now();
    }

    private void recalculateCounts() {
        int passed = 0;
        int failed = 0;
        int skipped = 0;
        for (ExecutionCheckpointResult r : checkpointResults) {
            if (r.getResultStatus() == ExecutionCheckpointResult.ResultStatus.PASSED) {
                passed++;
            } else if (r.getResultStatus() == ExecutionCheckpointResult.ResultStatus.FAILED) {
                failed++;
            } else {
                skipped++;
            }
        }
        this.totalCheckpoints = checkpointResults.size();
        this.passedCount = passed;
        this.failedCount = failed;
        this.skippedCount = skipped;
    }
}
