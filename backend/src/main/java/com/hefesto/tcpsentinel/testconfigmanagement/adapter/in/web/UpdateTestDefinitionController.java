package com.hefesto.tcpsentinel.testconfigmanagement.adapter.in.web;

import com.hefesto.tcpsentinel.testconfigmanagement.application.port.in.UpdateTestDefinitionCommand;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.in.UpdateTestDefinitionUseCase;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinition;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

/**
 * Controller for updating a TestDefinition.
 * Single endpoint: PUT /api/test-definitions/{id}
 */
@RestController
@RequestMapping("/api/test-definitions")
@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class UpdateTestDefinitionController {

    private final UpdateTestDefinitionUseCase updateTestDefinitionUseCase;

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMINISTRADOR')")
    public ResponseEntity<TestDefinitionDetailResponse> updateTestDefinition(
            @PathVariable UUID id,
            @RequestBody UpdateTestDefinitionRequest request
    ) {
        List<UpdateTestDefinitionCommand.CheckpointCommand> chkCommands = request.checkpoints() != null
                ? request.checkpoints().stream()
                .map(c -> new UpdateTestDefinitionCommand.CheckpointCommand(
                        c.id(),
                        c.prompt(),
                        c.sequenceOrder(),
                        c.isPlcRequired(),
                        c.mappedPlcId(),
                        c.mappedPlcVariableId(),
                        c.standardType(),
                        c.targetValue1(),
                        c.targetValue2()
                ))
                .collect(Collectors.toList())
                : List.of();

        UpdateTestDefinitionCommand command = new UpdateTestDefinitionCommand(
                id,
                request.name(),
                request.description(),
                request.assignedPlcIds(),
                chkCommands
        );

        TestDefinition updated = updateTestDefinitionUseCase.updateTestDefinition(command);
        return ResponseEntity.ok(TestDefinitionDetailResponse.fromDomain(updated));
    }

    public record UpdateTestDefinitionRequest(
            String name,
            String description,
            List<UUID> assignedPlcIds,
            List<CheckpointRequest> checkpoints
    ) {
        public record CheckpointRequest(
                UUID id,
                String prompt,
                int sequenceOrder,
                boolean isPlcRequired,
                UUID mappedPlcId,
                UUID mappedPlcVariableId,
                String standardType,
                String targetValue1,
                String targetValue2
        ) {}
    }

    public record TestDefinitionDetailResponse(
            UUID id,
            String name,
            String description,
            int version,
            String status,
            LocalDateTime createdAt,
            LocalDateTime updatedAt,
            List<UUID> assignedPlcIds,
            List<CheckpointResponse> checkpoints
    ) {
        public static TestDefinitionDetailResponse fromDomain(TestDefinition domain) {
            List<CheckpointResponse> chks = domain.getCheckpoints() != null
                    ? domain.getCheckpoints().stream()
                    .map(c -> new CheckpointResponse(
                            c.getId(),
                            c.getPrompt(),
                            c.getSequenceOrder(),
                            c.isPlcRequired(),
                            c.getMappedPlcId(),
                            c.getMappedPlcVariableId(),
                            c.getEvaluationStandard() != null ? c.getEvaluationStandard().getStandardType().name() : null,
                            c.getEvaluationStandard() != null ? c.getEvaluationStandard().getTargetValue1() : null,
                            c.getEvaluationStandard() != null ? c.getEvaluationStandard().getTargetValue2() : null
                    ))
                    .collect(Collectors.toList())
                    : List.of();

            return new TestDefinitionDetailResponse(
                    domain.getId(),
                    domain.getName(),
                    domain.getDescription(),
                    domain.getVersion(),
                    domain.getStatus().name(),
                    domain.getCreatedAt(),
                    domain.getUpdatedAt(),
                    domain.getAssignedPlcIds(),
                    chks
            );
        }

        public record CheckpointResponse(
                UUID id,
                String prompt,
                int sequenceOrder,
                boolean isPlcRequired,
                UUID mappedPlcId,
                UUID mappedPlcVariableId,
                String standardType,
                String targetValue1,
                String targetValue2
        ) {}
    }
}

