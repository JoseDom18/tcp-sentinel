package com.hefesto.tcpsentinel.testconfigmanagement.domain.exception;

import java.util.UUID;

/**
 * Domain Exception thrown when a requested TestDefinition is not found.
 */
public class TestConfigNotFoundException extends RuntimeException {

    public TestConfigNotFoundException(UUID id) {
        super("Test definition not found with ID: " + id);
    }
}
