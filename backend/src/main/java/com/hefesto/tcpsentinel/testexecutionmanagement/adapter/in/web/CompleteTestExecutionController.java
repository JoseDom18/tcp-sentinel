package com.hefesto.tcpsentinel.testexecutionmanagement.adapter.in.web;

import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.CompleteTestExecutionUseCase;
import com.hefesto.tcpsentinel.testexecutionmanagement.domain.TestExecution;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/api/test-executions")
@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class CompleteTestExecutionController {

    private final CompleteTestExecutionUseCase completeTestExecutionUseCase;

    @PostMapping("/{id}/complete")
    @PreAuthorize("hasAnyRole('ADMINISTRADOR', 'OPERADOR')")
    public ResponseEntity<TestExecutionResponse> completeExecution(@PathVariable UUID id) {
        TestExecution completed = completeTestExecutionUseCase.completeTestExecution(id);
        return ResponseEntity.ok(TestExecutionResponse.fromDomain(completed));
    }
}
