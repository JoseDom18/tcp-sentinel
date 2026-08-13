package com.hefesto.tcpsentinel.testconfigmanagement.adapter.in.web;

import com.hefesto.tcpsentinel.testconfigmanagement.application.port.in.CreateTestDefinitionCommand;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.in.CreateTestDefinitionUseCase;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinition;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

/**
 * Web Controller for creating a new TestDefinition.
 * Strictly manages one single endpoint: POST /api/test-definitions
 */
@RestController
@RequestMapping("/api/test-definitions")
@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class CreateTestDefinitionController {

    private final CreateTestDefinitionUseCase createTestDefinitionUseCase;

    @PostMapping
    @PreAuthorize("hasRole('ADMINISTRADOR')")
    public ResponseEntity<TestDefinitionResponse> createTestDefinition(@RequestBody CreateTestDefinitionRequest request) {
        List<CreateTestDefinitionCommand.CheckpointCommand> chkCommands = request.checkpoints() != null
                ? request.checkpoints().stream()
                .map(c -> new CreateTestDefinitionCommand.CheckpointCommand(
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

        CreateTestDefinitionCommand command = new CreateTestDefinitionCommand(
                request.name(),
                request.description(),
                request.assignedPlcIds(),
                chkCommands
        );

        TestDefinition created = createTestDefinitionUseCase.createTestDefinition(command);
        return ResponseEntity.status(HttpStatus.CREATED).body(TestDefinitionResponse.fromDomain(created));
    }

    public record CreateTestDefinitionRequest(
            String name,
            String description,
            List<UUID> assignedPlcIds,
            List<CheckpointRequest> checkpoints
    ) {
        public record CheckpointRequest(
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

    public record TestDefinitionResponse(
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
        public static TestDefinitionResponse fromDomain(TestDefinition domain) {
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

            return new TestDefinitionResponse(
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

