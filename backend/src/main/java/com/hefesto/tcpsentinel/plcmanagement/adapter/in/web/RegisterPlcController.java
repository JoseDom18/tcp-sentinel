package com.hefesto.tcpsentinel.plcmanagement.adapter.in.web;

import com.hefesto.tcpsentinel.plcmanagement.application.port.in.RegisterPlcCommand;
import com.hefesto.tcpsentinel.plcmanagement.application.port.in.RegisterPlcUseCase;
import com.hefesto.tcpsentinel.plcmanagement.domain.DataType;
import com.hefesto.tcpsentinel.plcmanagement.domain.Plc;
import com.hefesto.tcpsentinel.plcmanagement.domain.RegisterMapping;
import jakarta.validation.Valid;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/plcs")
@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class RegisterPlcController {

    private final RegisterPlcUseCase registerPlcUseCase;

    @PostMapping
    public ResponseEntity<RegisterPlcResponse> registerPlc(@Valid @RequestBody RegisterPlcRequest request) {
        RegisterPlcCommand command = RegisterPlcCommand.builder()
                .name(request.name())
                .ipAddress(request.ipAddress())
                .port(request.port())
                .totalExpectedRegisters(request.totalExpectedRegisters())
                .mappings(request.mappings() != null ? request.mappings().stream().map(mappingReq ->
                        RegisterPlcCommand.MappingCommand.builder()
                                .name(mappingReq.name())
                                .registerNumber(mappingReq.registerNumber())
                                .dataType(mappingReq.dataType())
                                .bitNumber(mappingReq.bitNumber())
                                .description(mappingReq.description())
                                .build()
                ).collect(Collectors.toList()) : null)
                .build();

        Plc plc = registerPlcUseCase.registerPlc(command);
        return ResponseEntity.status(HttpStatus.CREATED).body(RegisterPlcResponse.fromDomain(plc));
    }

    public record RegisterPlcRequest(
            String name,
            String ipAddress,
            int port,
            int totalExpectedRegisters,
            List<MappingRequest> mappings
    ) {}

    public record MappingRequest(
            String name,
            int registerNumber,
            DataType dataType,
            Integer bitNumber,
            String description
    ) {}

    public record RegisterPlcResponse(
            UUID id,
            String name,
            String ipAddress,
            int port,
            int totalExpectedRegisters,
            LocalDateTime creationDate,
            LocalDateTime modifiedAt,
            List<MappingResponse> mappings
    ) {
        public static RegisterPlcResponse fromDomain(Plc plc) {
            return new RegisterPlcResponse(
                    plc.getId(),
                    plc.getName(),
                    plc.getIpAddress(),
                    plc.getPort(),
                    plc.getTotalExpectedRegisters(),
                    plc.getCreationDate(),
                    plc.getModifiedAt(),
                    plc.getMappings() != null ? plc.getMappings().stream()
                            .map(MappingResponse::fromDomain)
                            .collect(Collectors.toList()) : null
            );
        }
    }

    public record MappingResponse(
            UUID id,
            String name,
            int registerNumber,
            DataType dataType,
            Integer bitNumber,
            String description
    ) {
        public static MappingResponse fromDomain(RegisterMapping mapping) {
            return new MappingResponse(
                    mapping.getId(),
                    mapping.getName(),
                    mapping.getRegisterNumber(),
                    mapping.getDataType(),
                    mapping.getBitNumber(),
                    mapping.getDescription()
            );
        }
    }
}
