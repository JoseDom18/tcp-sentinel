package com.hefesto.tcpsentinel.testexecutionmanagement.adapter.in.web;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.hefesto.tcpsentinel.testexecutionmanagement.domain.ExecutionCheckpointResult;
import com.hefesto.tcpsentinel.testexecutionmanagement.domain.TestExecution;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

public record TestExecutionResponse(
        UUID id,
        UUID testDefinitionId,
        int testDefinitionVersion,
        String testName,
        String status,
        String overallResult,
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
        List<AuxiliaryResponse> auxiliaries,
        List<CheckpointResultResponse> checkpointResults
) {
    public static TestExecutionResponse fromDomain(TestExecution domain) {
        List<AuxiliaryResponse> auxes = domain.getAuxiliaries() != null
                ? domain.getAuxiliaries().stream().map(a -> new AuxiliaryResponse(a.getAuxiliaryId(), a.getAuxiliaryName())).collect(Collectors.toList())
                : List.of();

        List<CheckpointResultResponse> chks = domain.getCheckpointResults() != null
                ? domain.getCheckpointResults().stream().map(CheckpointResultResponse::fromDomain).collect(Collectors.toList())
                : List.of();

        String testName = extractTestName(domain.getConfigSnapshot());

        return new TestExecutionResponse(
                domain.getId(),
                domain.getTestDefinitionId(),
                domain.getTestDefinitionVersion(),
                testName,
                domain.getStatus().name(),
                domain.getOverallResult() != null ? domain.getOverallResult().name() : null,
                domain.getExecutionDate(),
                domain.getOperatorId(),
                domain.getOperatorName(),
                domain.getTotalCheckpoints(),
                domain.getPassedCount(),
                domain.getFailedCount(),
                domain.getSkippedCount(),
                domain.getExecutionDurationSeconds(),
                domain.getConfigSnapshot(),
                domain.isArchived(),
                domain.getArchivedAt(),
                domain.getStartedAt(),
                domain.getCompletedAt(),
                auxes,
                chks
        );
    }

    private static String extractTestName(String configSnapshot) {
        if (configSnapshot == null || configSnapshot.isBlank()) {
            return null;
        }
        try {
            JsonNode node = new ObjectMapper().readTree(configSnapshot);
            if (node.has("name") && !node.get("name").isNull()) {
                return node.get("name").asText();
            }
        } catch (Exception ignored) {}
        return null;
    }

    public record AuxiliaryResponse(UUID auxiliaryId, String auxiliaryName) {}

    public record CheckpointResultResponse(
            UUID id,
            int sequenceOrder,
            UUID checkpointId,
            String checkpointPrompt,
            boolean isPlcRequired,
            UUID mappedPlcId,
            String plcName,
            String variableAddress,
            String resultStatus,
            String userComment,
            String measuredValue,
            String targetStandardType,
            String targetValue1,
            String targetValue2,
            LocalDateTime readTimestamp,
            int retryCount
    ) {
        public static CheckpointResultResponse fromDomain(ExecutionCheckpointResult domain) {
            return new CheckpointResultResponse(
                    domain.getId(),
                    domain.getSequenceOrder(),
                    domain.getCheckpointId(),
                    domain.getCheckpointPrompt(),
                    domain.isPlcRequired(),
                    domain.getMappedPlcId(),
                    domain.getPlcName(),
                    domain.getVariableAddress(),
                    domain.getResultStatus().name(),
                    domain.getUserComment(),
                    domain.getMeasuredValue(),
                    domain.getTargetStandardType(),
                    domain.getTargetValue1(),
                    domain.getTargetValue2(),
                    domain.getReadTimestamp(),
                    domain.getRetryCount()
            );
        }
    }
}
