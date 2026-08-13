package com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in;

import lombok.Getter;

import java.util.UUID;

@Getter
public class ReadPlcVariableCommand {
    private final UUID plcId;
    private final String variableAddress;

    public ReadPlcVariableCommand(UUID plcId, String variableAddress) {
        if (plcId == null || variableAddress == null || variableAddress.isBlank()) {
            throw new IllegalArgumentException("plcId and variableAddress are required");
        }
        this.plcId = plcId;
        this.variableAddress = variableAddress.trim();
    }
}
