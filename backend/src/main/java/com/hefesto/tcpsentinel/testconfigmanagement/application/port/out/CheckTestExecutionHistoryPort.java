package com.hefesto.tcpsentinel.testconfigmanagement.application.port.out;

import java.util.UUID;

/**
 * Outbound port for checking whether a TestDefinition has historical execution records.
 */
public interface CheckTestExecutionHistoryPort {

    boolean hasExecutionHistory(UUID testDefinitionId);
}
