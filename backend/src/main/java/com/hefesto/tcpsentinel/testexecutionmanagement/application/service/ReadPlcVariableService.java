package com.hefesto.tcpsentinel.testexecutionmanagement.application.service;

import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.ReadPlcVariableCommand;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.ReadPlcVariableUseCase;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.ReadPlcRegisterPort;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class ReadPlcVariableService implements ReadPlcVariableUseCase {

    private final ReadPlcRegisterPort readPlcRegisterPort;

    @Override
    public String readPlcVariable(ReadPlcVariableCommand command) {
        if (command == null) {
            throw new IllegalArgumentException("ReadPlcVariableCommand cannot be null");
        }
        return readPlcRegisterPort.readVariableValue(command.getPlcId(), command.getVariableAddress());
    }
}
