package com.hefesto.tcpsentinel.testexecutionmanagement.adapter.in.web;

import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.AbortTestExecutionUseCase;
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
public class AbortTestExecutionController {

    private final AbortTestExecutionUseCase abortTestExecutionUseCase;

    @PostMapping("/{id}/abort")
    @PreAuthorize("hasAnyRole('ADMINISTRADOR', 'OPERADOR')")
    public ResponseEntity<TestExecutionResponse> abortExecution(@PathVariable UUID id) {
        TestExecution aborted = abortTestExecutionUseCase.abortTestExecution(id);
        return ResponseEntity.ok(TestExecutionResponse.fromDomain(aborted));
    }
}
