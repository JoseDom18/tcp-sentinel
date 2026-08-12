package com.hefesto.tcpsentinel.testconfigmanagement.application.port.out;

import java.util.UUID;

/**
 * Outbound port interface for checking if a PLC is associated with any TestDefinition.
 */
public interface CheckPlcAssignedToTestPort {

    boolean isPlcAssignedToTest(UUID plcId);
}
