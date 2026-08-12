package com.hefesto.tcpsentinel.testconfigmanagement.adapter.in.web;

import com.hefesto.tcpsentinel.testconfigmanagement.application.port.in.DeleteTestDefinitionUseCase;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

/**
 * Controller for deleting or archiving a TestDefinition.
 * Single endpoint: DELETE /api/v1/test-definitions/{id}
 */
@RestController
@RequestMapping("/api/v1/test-definitions")
@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class DeleteTestDefinitionController {

    private final DeleteTestDefinitionUseCase deleteTestDefinitionUseCase;

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMINISTRADOR')")
    public ResponseEntity<Void> deleteTestDefinition(@PathVariable UUID id) {
        deleteTestDefinitionUseCase.deleteTestDefinition(id);
        return ResponseEntity.noContent().build();
    }
}
