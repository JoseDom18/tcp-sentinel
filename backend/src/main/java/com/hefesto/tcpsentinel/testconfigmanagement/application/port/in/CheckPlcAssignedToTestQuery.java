package com.hefesto.tcpsentinel.testconfigmanagement.application.port.in;

import java.util.UUID;

/**
 * Inbound query interface for checking if a PLC is associated with any TestDefinition.
 */
public interface CheckPlcAssignedToTestQuery {

    boolean isPlcAssignedToTest(UUID plcId);
}
