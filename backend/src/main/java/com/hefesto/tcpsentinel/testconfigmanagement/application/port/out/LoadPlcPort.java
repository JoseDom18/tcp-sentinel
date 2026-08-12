package com.hefesto.tcpsentinel.testconfigmanagement.application.port.out;

import java.util.UUID;

/**
 * Outbound port for verifying PLC existence.
 */
public interface LoadPlcPort {

    boolean existsPlcById(UUID plcId);
}
