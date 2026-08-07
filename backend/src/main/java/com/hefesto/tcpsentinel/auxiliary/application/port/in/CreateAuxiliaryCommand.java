package com.hefesto.tcpsentinel.auxiliary.application.port.in;

import lombok.Getter;

/**
 * Command for creating a new Auxiliary.
 * Ensures structural validity upon creation.
 */
@Getter
public class CreateAuxiliaryCommand {
    private final String fullName;

    public CreateAuxiliaryCommand(String fullName) {
        if (fullName == null || fullName.trim().isEmpty()) {
            throw new IllegalArgumentException("fullName must not be blank");
        }
        if (fullName.length() > 255) {
            throw new IllegalArgumentException("fullName must not exceed 255 characters");
        }
        this.fullName = fullName;
    }
}
