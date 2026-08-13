package com.hefesto.tcpsentinel.testexecutionmanagement.domain;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

class TestExecutionTest {

    @Test
    @DisplayName("Should create TestExecution in IN_PROGRESS status with assigned metadata")
    void createTestExecution() {
        UUID testDefId = UUID.randomUUID();
        UUID operatorId = UUID.randomUUID();

        TestExecution execution = TestExecution.create(
                testDefId,
                1,
                operatorId,
                "Juan Pérez",
                List.of(new TestExecution.AuxiliaryInfo(UUID.randomUUID(), "Auxiliar 1")),
                "{\"name\":\"Config Snapshot\"}",
                List.of()
        );

        assertNotNull(execution.getId());
        assertEquals(testDefId, execution.getTestDefinitionId());
        assertEquals("Juan Pérez", execution.getOperatorName());
        assertEquals(ExecutionStatus.IN_PROGRESS, execution.getStatus());
        assertFalse(execution.isArchived());
    }

    @Test
    @DisplayName("Should calculate passed and failed counts and complete execution")
    void completeTestExecutionCalculation() {
        UUID execId = UUID.randomUUID();
        UUID chkId1 = UUID.randomUUID();
        UUID chkId2 = UUID.randomUUID();

        ExecutionCheckpointResult result1 = ExecutionCheckpointResult.create(
                execId,
                1,
                chkId1,
                "Comprobar presión inicial",
                false,
                null,
                null,
                null,
                null,
                null,
                null
        );

        ExecutionCheckpointResult result2 = ExecutionCheckpointResult.create(
                execId,
                2,
                chkId2,
                "Comprobar temperatura",
                false,
                null,
                null,
                null,
                null,
                null,
                null
        );

        TestExecution execution = TestExecution.create(
                UUID.randomUUID(),
                1,
                UUID.randomUUID(),
                "Operador Test",
                List.of(),
                "{\"snapshot\":\"data\"}",
                List.of(result1, result2)
        );

        execution.updateCheckpointResult(chkId1, ExecutionCheckpointResult.ResultStatus.PASSED, "Todo OK", null, 0);
        execution.updateCheckpointResult(chkId2, ExecutionCheckpointResult.ResultStatus.FAILED, "Fuera de rango", "15.0", 1);

        execution.completeExecution();

        assertEquals(ExecutionStatus.COMPLETED, execution.getStatus());
        assertEquals(1, execution.getPassedCount());
        assertEquals(1, execution.getFailedCount());
        assertEquals(0, execution.getSkippedCount());
        assertEquals(TestExecution.OverallResult.FAILED, execution.getOverallResult());
        assertNotNull(execution.getCompletedAt());
        assertTrue(execution.getExecutionDurationSeconds() >= 0);
    }

    @Test
    @DisplayName("Should abort execution session and set status to ABORTED")
    void abortTestExecution() {
        TestExecution execution = TestExecution.create(
                UUID.randomUUID(),
                1,
                UUID.randomUUID(),
                "Operador Test",
                List.of(),
                "{\"snapshot\":\"data\"}",
                List.of()
        );

        execution.abortExecution();

        assertEquals(ExecutionStatus.ABORTED, execution.getStatus());
        assertEquals(TestExecution.OverallResult.FAILED, execution.getOverallResult());
        assertNotNull(execution.getCompletedAt());
        assertNotNull(execution.getExecutionDurationSeconds());
    }
}
