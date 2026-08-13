package com.hefesto.tcpsentinel.testexecutionmanagement.application.service;

import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.ReadPlcVariableCommand;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.ReadPlcRegisterPort;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class ReadPlcVariableServiceTest {

    private ReadPlcRegisterPort readPlcRegisterPort;
    private ReadPlcVariableService service;

    @BeforeEach
    void setUp() {
        readPlcRegisterPort = mock(ReadPlcRegisterPort.class);
        service = new ReadPlcVariableService(readPlcRegisterPort);
    }

    @Test
    @DisplayName("Should read variable value from port given valid command")
    void readVariableValue() {
        UUID plcId = UUID.randomUUID();
        String address = "R100";
        when(readPlcRegisterPort.readVariableValue(plcId, address)).thenReturn("45.2");

        ReadPlcVariableCommand command = new ReadPlcVariableCommand(plcId, address);
        String val = service.readPlcVariable(command);

        assertEquals("45.2", val);
        verify(readPlcRegisterPort).readVariableValue(plcId, address);
    }

    @Test
    @DisplayName("Should throw IllegalArgumentException when command is null")
    void throwOnNullCommand() {
        assertThrows(IllegalArgumentException.class, () -> service.readPlcVariable(null));
    }
}
