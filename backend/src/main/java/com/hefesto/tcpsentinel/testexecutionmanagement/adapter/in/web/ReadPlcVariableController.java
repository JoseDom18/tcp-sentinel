package com.hefesto.tcpsentinel.testexecutionmanagement.adapter.in.web;

import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.ReadPlcVariableCommand;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.ReadPlcVariableUseCase;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.UUID;

@RestController
@RequestMapping("/api/test-executions/plc")
@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class ReadPlcVariableController {

    private final ReadPlcVariableUseCase readPlcVariableUseCase;

    @PostMapping("/{plcId}/read-variable")
    @PreAuthorize("hasAnyRole('ADMINISTRADOR', 'OPERADOR')")
    public ResponseEntity<ReadVariableResponse> readVariable(
            @PathVariable UUID plcId,
            @RequestBody ReadVariableRequest request
    ) {
        ReadPlcVariableCommand command = new ReadPlcVariableCommand(plcId, request.variableAddress());
        String val = readPlcVariableUseCase.readPlcVariable(command);
        return ResponseEntity.ok(new ReadVariableResponse(plcId, request.variableAddress(), val, LocalDateTime.now()));
    }

    public record ReadVariableRequest(
            String variableAddress
    ) {}

    public record ReadVariableResponse(
            UUID plcId,
            String variableAddress,
            String value,
            LocalDateTime timestamp
    ) {}
}
