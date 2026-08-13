package com.hefesto.tcpsentinel.testexecutionmanagement.domain;

import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDateTime;
import java.util.UUID;

/**
 * Domain entity representing the execution result of an individual checkpoint/question.
 */
@Getter
@AllArgsConstructor(access = AccessLevel.PACKAGE)
public class ExecutionCheckpointResult {

    public enum ResultStatus {
        PASSED,
        FAILED,
        SKIPPED
    }

    private final UUID id;
    private final UUID testExecutionId;
    private final int sequenceOrder;
    private final UUID checkpointId;
    private final String checkpointPrompt;
    private final boolean isPlcRequired;
    private final UUID mappedPlcId;
    private final String plcName;
    private final String variableAddress;
    private ResultStatus resultStatus;
    private String userComment;
    private String measuredValue;
    private String targetStandardType;
    private String targetValue1;
    private String targetValue2;
    private LocalDateTime readTimestamp;
    private int retryCount;

    public static ExecutionCheckpointResult create(
            UUID testExecutionId,
            int sequenceOrder,
            UUID checkpointId,
            String checkpointPrompt,
            boolean isPlcRequired,
            UUID mappedPlcId,
            String plcName,
            String variableAddress,
            String targetStandardType,
            String targetValue1,
            String targetValue2
    ) {
        return new ExecutionCheckpointResult(
                UUID.randomUUID(),
                testExecutionId,
                sequenceOrder,
                checkpointId,
                checkpointPrompt,
                isPlcRequired,
                mappedPlcId,
                plcName,
                variableAddress,
                ResultStatus.SKIPPED,
                "",
                null,
                targetStandardType,
                targetValue1,
                targetValue2,
                null,
                0
        );
    }

    public static ExecutionCheckpointResult reconstitute(
            UUID id,
            UUID testExecutionId,
            int sequenceOrder,
            UUID checkpointId,
            String checkpointPrompt,
            boolean isPlcRequired,
            UUID mappedPlcId,
            String plcName,
            String variableAddress,
            ResultStatus resultStatus,
            String userComment,
            String measuredValue,
            String targetStandardType,
            String targetValue1,
            String targetValue2,
            LocalDateTime readTimestamp,
            int retryCount
    ) {
        return new ExecutionCheckpointResult(
                id,
                testExecutionId,
                sequenceOrder,
                checkpointId,
                checkpointPrompt,
                isPlcRequired,
                mappedPlcId,
                plcName,
                variableAddress,
                resultStatus,
                userComment,
                measuredValue,
                targetStandardType,
                targetValue1,
                targetValue2,
                readTimestamp,
                retryCount
        );
    }

    public void recordResult(ResultStatus status, String comment, String measuredVal, int retries) {
        this.resultStatus = status != null ? status : ResultStatus.FAILED;
        this.userComment = comment != null ? comment.trim() : "";
        this.measuredValue = measuredVal;
        this.readTimestamp = LocalDateTime.now();
        this.retryCount = retries;
    }
}
