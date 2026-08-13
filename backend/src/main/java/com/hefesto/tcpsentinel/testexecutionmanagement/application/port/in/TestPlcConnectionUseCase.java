package com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in;

import java.util.UUID;

public interface TestPlcConnectionUseCase {
    boolean testPlcConnection(UUID plcId);
}
