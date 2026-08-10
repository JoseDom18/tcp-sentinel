package com.hefesto.tcpsentinel.plcmanagement.domain;

import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.UUID;

@Getter
@AllArgsConstructor(access = AccessLevel.PRIVATE)
public class RegisterMapping {
    private UUID id;
    private String name;
    private int registerNumber;
    private DataType dataType;
    private Integer bitNumber;
    private String description;

    public static RegisterMapping create(UUID id, String name, int registerNumber, DataType dataType, Integer bitNumber, String description) {
        return new RegisterMapping(id != null ? id : UUID.randomUUID(), name, registerNumber, dataType, bitNumber, description);
    }

    public static RegisterMapping create(String name, int registerNumber, DataType dataType, Integer bitNumber, String description) {
        return create(null, name, registerNumber, dataType, bitNumber, description);
    }
    
    public static RegisterMapping reconstitute(UUID id, String name, int registerNumber, DataType dataType, Integer bitNumber, String description) {
        return new RegisterMapping(id, name, registerNumber, dataType, bitNumber, description);
    }
}

