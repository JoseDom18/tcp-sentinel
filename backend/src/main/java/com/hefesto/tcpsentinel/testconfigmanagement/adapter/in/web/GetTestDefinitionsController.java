package com.hefesto.tcpsentinel.testconfigmanagement.adapter.in.web;

import com.hefesto.tcpsentinel.testconfigmanagement.application.port.in.GetTestDefinitionsQuery;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinition;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

/**
 * Controller for querying all TestDefinitions.
 * Single endpoint: GET /api/v1/test-definitions
 */
@RestController
@RequestMapping("/api/v1/test-definitions")
@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class GetTestDefinitionsController {

    private final GetTestDefinitionsQuery getTestDefinitionsQuery;

    @GetMapping
    @PreAuthorize("hasRole('ADMINISTRADOR')")
    public ResponseEntity<List<TestDefinitionSummaryResponse>> getTestDefinitions(@RequestParam(required = false) String search) {
        List<TestDefinition> tests = getTestDefinitionsQuery.getTestDefinitions(search);
        List<TestDefinitionSummaryResponse> response = tests.stream()
                .map(TestDefinitionSummaryResponse::fromDomain)
                .collect(Collectors.toList());
        return ResponseEntity.ok(response);
    }

    public record TestDefinitionSummaryResponse(
            UUID id,
            String name,
            String description,
            int version,
            String status,
            LocalDateTime createdAt,
            LocalDateTime updatedAt,
            List<UUID> assignedPlcIds,
            int checkpointCount
    ) {
        public static TestDefinitionSummaryResponse fromDomain(TestDefinition domain) {
            return new TestDefinitionSummaryResponse(
                    domain.getId(),
                    domain.getName(),
                    domain.getDescription(),
                    domain.getVersion(),
                    domain.getStatus().name(),
                    domain.getCreatedAt(),
                    domain.getUpdatedAt(),
                    domain.getAssignedPlcIds(),
                    domain.getCheckpoints() != null ? domain.getCheckpoints().size() : 0
            );
        }
    }
}
