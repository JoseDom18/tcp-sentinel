package com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out;

import java.util.UUID;

public interface TestPlcConnectionPort {
    boolean testConnection(UUID plcId);
}
