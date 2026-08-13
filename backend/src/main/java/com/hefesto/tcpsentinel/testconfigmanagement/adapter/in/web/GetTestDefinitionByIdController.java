package com.hefesto.tcpsentinel.testconfigmanagement.adapter.in.web;

import com.hefesto.tcpsentinel.testconfigmanagement.application.port.in.GetTestDefinitionByIdQuery;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinition;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

/**
 * Controller for fetching a single TestDefinition by ID.
 * Single endpoint: GET /api/test-definitions/{id}
 */
@RestController
@RequestMapping("/api/test-definitions")
@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class GetTestDefinitionByIdController {

    private final GetTestDefinitionByIdQuery getTestDefinitionByIdQuery;

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMINISTRADOR')")
    public ResponseEntity<TestDefinitionDetailResponse> getTestDefinitionById(@PathVariable UUID id) {
        TestDefinition test = getTestDefinitionByIdQuery.getTestDefinitionById(id);
        return ResponseEntity.ok(TestDefinitionDetailResponse.fromDomain(test));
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

