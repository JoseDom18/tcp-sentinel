package com.hefesto.tcpsentinel.testexecutionmanagement.adapter.in.web;

import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.ArchiveTestExecutionUseCase;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/api/test-executions")
@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class ArchiveTestExecutionController {

    private final ArchiveTestExecutionUseCase archiveTestExecutionUseCase;

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMINISTRADOR')")
    public ResponseEntity<Void> archiveExecution(@PathVariable UUID id) {
        archiveTestExecutionUseCase.archiveTestExecution(id);
        return ResponseEntity.noContent().build();
    }
}
