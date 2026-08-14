package com.hefesto.tcpsentinel.testexecutionmanagement.adapter.in.web;

import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.ArchiveTestExecutionUseCase;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;

class ArchiveTestExecutionControllerTest {

    private ArchiveTestExecutionUseCase archiveTestExecutionUseCase;
    private ArchiveTestExecutionController controller;

    @BeforeEach
    void setUp() {
        archiveTestExecutionUseCase = mock(ArchiveTestExecutionUseCase.class);
        controller = new ArchiveTestExecutionController(archiveTestExecutionUseCase);
    }

    @Test
    @DisplayName("Should invoke archiveTestExecutionUseCase and return 204 No Content")
    void archiveExecution_ShouldReturnNoContent() {
        UUID executionId = UUID.randomUUID();

        ResponseEntity<Void> response = controller.archiveExecution(executionId);

        assertEquals(HttpStatus.NO_CONTENT, response.getStatusCode());
        verify(archiveTestExecutionUseCase).archiveTestExecution(executionId);
    }
}
