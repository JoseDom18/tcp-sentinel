package com.hefesto.tcpsentinel.testconfigmanagement.domain.exception;

import java.util.UUID;

/**
 * Domain Exception thrown when an action cannot be performed because historical execution logs exist.
 */
public class TestExecutionHistoryExistsException extends RuntimeException {

    public TestExecutionHistoryExistsException(UUID id) {
        super("Test definition with ID: " + id + " has historical execution records and cannot be permanently deleted.");
    }
}
