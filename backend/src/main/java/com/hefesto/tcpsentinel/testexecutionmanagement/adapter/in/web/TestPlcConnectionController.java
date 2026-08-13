package com.hefesto.tcpsentinel.testexecutionmanagement.adapter.in.web;

import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.TestPlcConnectionUseCase;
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
@RequestMapping("/api/test-executions/plc")
@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class TestPlcConnectionController {

    private final TestPlcConnectionUseCase testPlcConnectionUseCase;

    @PostMapping("/{plcId}/test-connection")
    @PreAuthorize("hasAnyRole('ADMINISTRADOR', 'OPERADOR')")
    public ResponseEntity<PlcConnectionResponse> testConnection(@PathVariable UUID plcId) {
        boolean connected = testPlcConnectionUseCase.testPlcConnection(plcId);
        return ResponseEntity.ok(new PlcConnectionResponse(plcId, connected, connected ? "PLC connected successfully" : "Connection failed"));
    }

    public record PlcConnectionResponse(
            UUID plcId,
            boolean connected,
            String message
    ) {}
}
