package com.hefesto.tcpsentinel.testconfigmanagement.domain;

import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.UUID;

/**
 * Domain entity representing the junction association between a TestDefinition and a PLC.
 */
@Getter
@AllArgsConstructor(access = AccessLevel.PACKAGE)
public class TestPLC {

    private final UUID testDefinitionId;
    private final UUID plcId;

    public static TestPLC create(UUID testDefinitionId, UUID plcId) {
        if (testDefinitionId == null || plcId == null) {
            throw new IllegalArgumentException("testDefinitionId and plcId must not be null");
        }
        return new TestPLC(testDefinitionId, plcId);
    }
}
