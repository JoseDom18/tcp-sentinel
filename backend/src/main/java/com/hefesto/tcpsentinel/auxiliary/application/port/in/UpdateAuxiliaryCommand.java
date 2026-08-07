package com.hefesto.tcpsentinel.auxiliary.application.port.in;

import lombok.Getter;
import java.util.UUID;

@Getter
public class UpdateAuxiliaryCommand {
    private final UUID id;
    private final String fullName;
    private final boolean isActive;

    public UpdateAuxiliaryCommand(UUID id, String fullName, boolean isActive) {
        if (id == null) {
            throw new IllegalArgumentException("id must not be null");
        }
        if (fullName == null || fullName.trim().isEmpty()) {
            throw new IllegalArgumentException("fullName must not be blank");
        }
        if (fullName.length() > 255) {
            throw new IllegalArgumentException("fullName must not exceed 255 characters");
        }
        this.id = id;
        this.fullName = fullName;
        this.isActive = isActive;
    }
}
