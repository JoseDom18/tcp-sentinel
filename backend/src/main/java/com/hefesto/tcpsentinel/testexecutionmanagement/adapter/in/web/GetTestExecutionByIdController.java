package com.hefesto.tcpsentinel.testexecutionmanagement.adapter.in.web;

import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.GetTestExecutionByIdUseCase;
import com.hefesto.tcpsentinel.testexecutionmanagement.domain.TestExecution;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/api/test-executions")
@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class GetTestExecutionByIdController {

    private final GetTestExecutionByIdUseCase getTestExecutionByIdUseCase;

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMINISTRADOR', 'OPERADOR')")
    public ResponseEntity<TestExecutionResponse> getTestExecutionById(@PathVariable UUID id) {
        TestExecution execution = getTestExecutionByIdUseCase.getTestExecutionById(id);
        return ResponseEntity.ok(TestExecutionResponse.fromDomain(execution));
    }
}
