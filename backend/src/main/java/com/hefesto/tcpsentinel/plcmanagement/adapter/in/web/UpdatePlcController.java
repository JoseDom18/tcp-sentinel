package com.hefesto.tcpsentinel.plcmanagement.adapter.in.web;

import com.hefesto.tcpsentinel.plcmanagement.application.port.in.UpdatePlcCommand;
import com.hefesto.tcpsentinel.plcmanagement.application.port.in.UpdatePlcUseCase;
import com.hefesto.tcpsentinel.plcmanagement.domain.DataType;
import com.hefesto.tcpsentinel.plcmanagement.domain.Plc;
import com.hefesto.tcpsentinel.plcmanagement.domain.RegisterMapping;
import jakarta.validation.Valid;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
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
public class UpdatePlcController {

    private final UpdatePlcUseCase updatePlcUseCase;

    @PutMapping("/{id}")
    public ResponseEntity<UpdatePlcResponse> updatePlc(@PathVariable UUID id, @Valid @RequestBody UpdatePlcRequest request) {
        UpdatePlcCommand command = UpdatePlcCommand.builder()
                .id(id)
                .name(request.name())
                .ipAddress(request.ipAddress())
                .port(request.port())
                .totalExpectedRegisters(request.totalExpectedRegisters())
                .mappings(request.mappings() != null ? request.mappings().stream().map(mappingReq ->
                        UpdatePlcCommand.MappingCommand.builder()
                                .id(mappingReq.id())
                                .name(mappingReq.name())
                                .registerNumber(mappingReq.registerNumber())
                                .dataType(mappingReq.dataType())
                                .bitNumber(mappingReq.bitNumber())
                                .description(mappingReq.description())
                                .build()
                ).collect(Collectors.toList()) : null)
                .build();

        Plc plc = updatePlcUseCase.updatePlc(command);
        return ResponseEntity.ok(UpdatePlcResponse.fromDomain(plc));
    }

    public record UpdatePlcRequest(
            String name,
            String ipAddress,
            int port,
            int totalExpectedRegisters,
            List<MappingRequest> mappings
    ) {}

    public record MappingRequest(
            UUID id,
            String name,
            int registerNumber,
            DataType dataType,
            Integer bitNumber,
            String description
    ) {}


    public record UpdatePlcResponse(
            UUID id,
            String name,
            String ipAddress,
            int port,
            int totalExpectedRegisters,
            LocalDateTime creationDate,
            LocalDateTime modifiedAt,
            List<MappingResponse> mappings
    ) {
        public static UpdatePlcResponse fromDomain(Plc plc) {
            return new UpdatePlcResponse(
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
