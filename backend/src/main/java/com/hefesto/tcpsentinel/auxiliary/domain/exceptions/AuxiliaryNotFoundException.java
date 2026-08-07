package com.hefesto.tcpsentinel.auxiliary.domain.exceptions;

import java.util.UUID;

public class AuxiliaryNotFoundException extends RuntimeException {
    public AuxiliaryNotFoundException(UUID id) {
        super("Auxiliary with ID " + id + " not found");
    }
}
