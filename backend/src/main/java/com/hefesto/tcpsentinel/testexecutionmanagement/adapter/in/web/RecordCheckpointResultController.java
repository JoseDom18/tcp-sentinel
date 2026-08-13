package com.hefesto.tcpsentinel.testexecutionmanagement.adapter.in.web;

import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.RecordCheckpointResultCommand;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.RecordCheckpointResultUseCase;
import com.hefesto.tcpsentinel.testexecutionmanagement.domain.ExecutionCheckpointResult;
import com.hefesto.tcpsentinel.testexecutionmanagement.domain.TestExecution;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/api/test-executions")
@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class RecordCheckpointResultController {

    private final RecordCheckpointResultUseCase recordCheckpointResultUseCase;

    @PostMapping("/{id}/checkpoint-results")
    @PreAuthorize("hasAnyRole('ADMINISTRADOR', 'OPERADOR')")
    public ResponseEntity<TestExecutionResponse> recordResult(
            @PathVariable UUID id,
            @RequestBody RecordResultRequest request
    ) {
        RecordCheckpointResultCommand command = new RecordCheckpointResultCommand(
                id,
                request.checkpointId(),
                ExecutionCheckpointResult.ResultStatus.valueOf(request.resultStatus()),
                request.userComment(),
                request.measuredValue(),
                request.retryCount()
        );
        TestExecution updated = recordCheckpointResultUseCase.recordCheckpointResult(command);
        return ResponseEntity.ok(TestExecutionResponse.fromDomain(updated));
    }

    public record RecordResultRequest(
            UUID checkpointId,
            String resultStatus,
            String userComment,
            String measuredValue,
            int retryCount
    ) {}
}
