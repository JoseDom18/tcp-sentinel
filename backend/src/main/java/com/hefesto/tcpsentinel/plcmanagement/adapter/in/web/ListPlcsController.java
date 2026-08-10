package com.hefesto.tcpsentinel.plcmanagement.adapter.in.web;

import com.hefesto.tcpsentinel.plcmanagement.application.port.in.ListPlcsUseCase;
import com.hefesto.tcpsentinel.plcmanagement.domain.DataType;
import com.hefesto.tcpsentinel.plcmanagement.domain.Plc;
import com.hefesto.tcpsentinel.plcmanagement.domain.RegisterMapping;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/plcs")
@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class ListPlcsController {

    private final ListPlcsUseCase listPlcsUseCase;

    @GetMapping
    public ResponseEntity<List<ListPlcsResponse>> listPlcs() {
        List<Plc> plcs = listPlcsUseCase.listAllPlcs();
        List<ListPlcsResponse> response = plcs.stream()
                .map(ListPlcsResponse::fromDomain)
                .collect(Collectors.toList());
        return ResponseEntity.ok(response);
    }

    public record ListPlcsResponse(
            UUID id,
            String name,
            String ipAddress,
            int port,
            int totalExpectedRegisters,
            LocalDateTime creationDate,
            LocalDateTime modifiedAt,
            List<MappingResponse> mappings
    ) {
        public static ListPlcsResponse fromDomain(Plc plc) {
            return new ListPlcsResponse(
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
