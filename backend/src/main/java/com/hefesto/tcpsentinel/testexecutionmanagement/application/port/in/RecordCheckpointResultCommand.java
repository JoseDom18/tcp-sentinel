package com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in;

import com.hefesto.tcpsentinel.testexecutionmanagement.domain.ExecutionCheckpointResult;
import lombok.Getter;

import java.util.UUID;

@Getter
public class RecordCheckpointResultCommand {

    private final UUID testExecutionId;
    private final UUID checkpointId;
    private final ExecutionCheckpointResult.ResultStatus resultStatus;
    private final String userComment;
    private final String measuredValue;
    private final int retryCount;

    public RecordCheckpointResultCommand(
            UUID testExecutionId,
            UUID checkpointId,
            ExecutionCheckpointResult.ResultStatus resultStatus,
            String userComment,
            String measuredValue,
            int retryCount
    ) {
        if (testExecutionId == null || checkpointId == null || resultStatus == null) {
            throw new IllegalArgumentException("testExecutionId, checkpointId and resultStatus are required");
        }
        this.testExecutionId = testExecutionId;
        this.checkpointId = checkpointId;
        this.resultStatus = resultStatus;
        this.userComment = userComment != null ? userComment.trim() : "";
        this.measuredValue = measuredValue;
        this.retryCount = Math.max(0, retryCount);
    }
}
