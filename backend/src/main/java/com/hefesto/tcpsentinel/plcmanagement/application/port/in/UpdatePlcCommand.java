package com.hefesto.tcpsentinel.plcmanagement.application.port.in;

import com.hefesto.tcpsentinel.plcmanagement.domain.DataType;
import lombok.Builder;
import lombok.Getter;

import java.util.List;
import java.util.UUID;

@Getter
public class UpdatePlcCommand {
    private final UUID id;
    private final String name;
    private final String ipAddress;
    private final int port;
    private final int totalExpectedRegisters;
    private final List<MappingCommand> mappings;

    @Builder
    public UpdatePlcCommand(UUID id, String name, String ipAddress, int port, int totalExpectedRegisters, List<MappingCommand> mappings) {
        if (id == null) {
            throw new IllegalArgumentException("id must not be null");
        }
        if (name == null || name.trim().isEmpty()) {
            throw new IllegalArgumentException("name must not be blank");
        }
        if (ipAddress == null || ipAddress.trim().isEmpty()) {
            throw new IllegalArgumentException("ipAddress must not be blank");
        }
        if (port < 1 || port > 65535) {
            throw new IllegalArgumentException("port must be between 1 and 65535");
        }
        if (totalExpectedRegisters < 1) {
            throw new IllegalArgumentException("totalExpectedRegisters must be greater than 0");
        }
        this.id = id;
        this.name = name;
        this.ipAddress = ipAddress;
        this.port = port;
        this.totalExpectedRegisters = totalExpectedRegisters;
        this.mappings = mappings;
    }

    @Getter
    public static class MappingCommand {
        private final UUID id;
        private final String name;
        private final int registerNumber;
        private final DataType dataType;
        private final Integer bitNumber;
        private final String description;

        @Builder
        public MappingCommand(UUID id, String name, int registerNumber, DataType dataType, Integer bitNumber, String description) {
            if (name == null || name.trim().isEmpty()) {
                throw new IllegalArgumentException("mapping name must not be blank");
            }
            if (registerNumber < 0) {
                throw new IllegalArgumentException("registerNumber must be non-negative");
            }
            if (dataType == null) {
                throw new IllegalArgumentException("dataType must not be null");
            }
            this.id = id;
            this.name = name;
            this.registerNumber = registerNumber;
            this.dataType = dataType;
            this.bitNumber = bitNumber;
            this.description = description;
        }
    }
}

