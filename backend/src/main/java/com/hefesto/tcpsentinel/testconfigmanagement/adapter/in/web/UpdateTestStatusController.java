package com.hefesto.tcpsentinel.testconfigmanagement.adapter.in.web;


import com.hefesto.tcpsentinel.testconfigmanagement.application.port.in.UpdateTestStatusUseCase;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinition;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinitionStatus;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/api/test-definitions")
@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class UpdateTestStatusController {

    private final UpdateTestStatusUseCase updateTestStatusUseCase;

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMINISTRADOR')")
    public ResponseEntity<CreateTestDefinitionController.TestDefinitionResponse> updateStatus(
            @PathVariable UUID id,
            @RequestBody UpdateStatusRequest request
    ) {
        TestDefinitionStatus newStatus = TestDefinitionStatus.valueOf(request.status().toUpperCase());
        TestDefinition updated = updateTestStatusUseCase.updateStatus(id, newStatus);
        return ResponseEntity.ok(CreateTestDefinitionController.TestDefinitionResponse.fromDomain(updated));
    }

    public record UpdateStatusRequest(String status) {}
}
