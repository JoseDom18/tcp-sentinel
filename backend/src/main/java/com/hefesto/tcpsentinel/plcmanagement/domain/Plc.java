package com.hefesto.tcpsentinel.plcmanagement.domain;

import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Getter
@AllArgsConstructor(access = AccessLevel.PRIVATE)
public class Plc {
    private UUID id;
    private String name;
    private String ipAddress;
    private int port;
    private int totalExpectedRegisters;
    private LocalDateTime creationDate;
    private LocalDateTime modifiedAt;
    private List<RegisterMapping> mappings;

    public static Plc create(String name, String ipAddress, int port, int totalExpectedRegisters, List<RegisterMapping> mappings) {
        return new Plc(
                UUID.randomUUID(),
                name,
                ipAddress,
                port,
                totalExpectedRegisters,
                LocalDateTime.now(),
                LocalDateTime.now(),
                mappings != null ? new ArrayList<>(mappings) : new ArrayList<>()
        );
    }

    public static Plc reconstitute(UUID id, String name, String ipAddress, int port, int totalExpectedRegisters, LocalDateTime creationDate, LocalDateTime modifiedAt, List<RegisterMapping> mappings) {
        return new Plc(
                id,
                name,
                ipAddress,
                port,
                totalExpectedRegisters,
                creationDate,
                modifiedAt,
                mappings != null ? mappings : new ArrayList<>()
        );
    }

    public void updateDetails(String name, String ipAddress, int port, int totalExpectedRegisters, List<RegisterMapping> newMappings) {
        this.name = name;
        this.ipAddress = ipAddress;
        this.port = port;
        this.totalExpectedRegisters = totalExpectedRegisters;
        
        this.mappings.clear();
        if (newMappings != null) {
            this.mappings.addAll(newMappings);
        }
        
        this.modifiedAt = LocalDateTime.now();
    }

    public void validateMappings() {
        for (RegisterMapping m : this.mappings) {
            int length = m.getDataType().getLength();
            if (m.getRegisterNumber() + length > this.totalExpectedRegisters) {
                throw new IllegalArgumentException(String.format("Register %d with length %d is out of bounds, max allowed is %d", m.getRegisterNumber(), length, this.totalExpectedRegisters));
            }
        }
    }
}
