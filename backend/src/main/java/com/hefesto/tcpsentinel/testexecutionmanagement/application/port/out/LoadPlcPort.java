package com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out;

import java.util.UUID;

public interface LoadPlcPort {
    boolean existsPlcById(UUID plcId);
    PlcDetails getPlcDetails(UUID plcId);

    record PlcDetails(
            UUID id,
            String name,
            String ipAddress,
            int port
    ) {}
}
