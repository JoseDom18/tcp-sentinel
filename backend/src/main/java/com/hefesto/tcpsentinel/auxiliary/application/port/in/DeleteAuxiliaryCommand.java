package com.hefesto.tcpsentinel.auxiliary.application.port.in;

import lombok.Getter;
import java.util.UUID;

@Getter
public class DeleteAuxiliaryCommand {
    private final UUID id;

    public DeleteAuxiliaryCommand(UUID id) {
        if (id == null) {
            throw new IllegalArgumentException("id must not be null");
        }
        this.id = id;
    }
}
