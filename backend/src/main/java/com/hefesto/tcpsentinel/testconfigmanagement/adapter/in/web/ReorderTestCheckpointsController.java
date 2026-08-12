package com.hefesto.tcpsentinel.testconfigmanagement.adapter.in.web;

import com.hefesto.tcpsentinel.testconfigmanagement.application.port.in.ReorderCheckpointsCommand;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.in.ReorderCheckpointsUseCase;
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
 * Controller for reordering checkpoints of a TestDefinition.
 * Single endpoint: PUT /api/v1/test-definitions/{id}/checkpoints/reorder
 */
@RestController
@RequestMapping("/api/v1/test-definitions")
@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class ReorderTestCheckpointsController {

    private final ReorderCheckpointsUseCase reorderCheckpointsUseCase;

    @PutMapping("/{id}/checkpoints/reorder")
    @PreAuthorize("hasRole('ADMINISTRADOR')")
    public ResponseEntity<TestDefinitionDetailResponse> reorderCheckpoints(
            @PathVariable UUID id,
            @RequestBody ReorderCheckpointsRequest request
    ) {
        ReorderCheckpointsCommand command = new ReorderCheckpointsCommand(id, request.checkpointIdsInOrder());
        TestDefinition updated = reorderCheckpointsUseCase.reorderCheckpoints(command);
        return ResponseEntity.ok(TestDefinitionDetailResponse.fromDomain(updated));
    }

    public record ReorderCheckpointsRequest(
            List<UUID> checkpointIdsInOrder
    ) {}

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
                            c.getMappedPlcVariableId()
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
                UUID mappedPlcVariableId
        ) {}
    }
}
