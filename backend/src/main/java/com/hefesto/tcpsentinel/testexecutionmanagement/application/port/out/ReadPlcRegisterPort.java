package com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out;

import java.util.UUID;

public interface ReadPlcRegisterPort {
    String readVariableValue(UUID plcId, String variableAddress);
}
