package com.hefesto.tcpsentinel.plcmanagement.application.port.out;

import java.util.UUID;

/**
 * Outbound port for checking whether a PLC is associated with any TestDefinition.
 */
public interface CheckPlcTestAssociationPort {

    boolean isPlcAssignedToTest(UUID plcId);
}
