package com.hefesto.tcpsentinel.auxiliary.domain.exceptions;

public class AuxiliaryAlreadyExistsException extends RuntimeException {
    public AuxiliaryAlreadyExistsException(String fullName) {
        super("An auxiliary with the name '" + fullName + "' already exists.");
    }
}
