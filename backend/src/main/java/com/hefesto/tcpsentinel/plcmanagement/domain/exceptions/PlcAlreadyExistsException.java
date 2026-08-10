package com.hefesto.tcpsentinel.plcmanagement.domain.exceptions;

public class PlcAlreadyExistsException extends RuntimeException {
    public PlcAlreadyExistsException(String message) {
        super(message);
    }
}
