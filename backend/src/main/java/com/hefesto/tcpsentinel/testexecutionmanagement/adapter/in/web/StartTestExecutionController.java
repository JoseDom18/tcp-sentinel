package com.hefesto.tcpsentinel.testexecutionmanagement.adapter.in.web;

import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.StartTestExecutionCommand;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.StartTestExecutionUseCase;
import com.hefesto.tcpsentinel.testexecutionmanagement.domain.TestExecution;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/test-executions")
@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class StartTestExecutionController {

    private final StartTestExecutionUseCase startTestExecutionUseCase;

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMINISTRADOR', 'OPERADOR')")
    public ResponseEntity<TestExecutionResponse> startExecution(@RequestBody StartExecutionRequest request) {
        StartTestExecutionCommand command = new StartTestExecutionCommand(
                request.testDefinitionId(),
                request.operatorId(),
                request.operatorName(),
                request.auxiliaryIds()
        );
        TestExecution started = startTestExecutionUseCase.startTestExecution(command);
        return ResponseEntity.status(HttpStatus.CREATED).body(TestExecutionResponse.fromDomain(started));
    }

    public record StartExecutionRequest(
            UUID testDefinitionId,
            UUID operatorId,
            String operatorName,
            List<UUID> auxiliaryIds
    ) {}
}
