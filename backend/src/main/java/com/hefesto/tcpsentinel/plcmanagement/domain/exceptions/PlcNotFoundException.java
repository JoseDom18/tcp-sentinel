package com.hefesto.tcpsentinel.plcmanagement.domain.exceptions;

public class PlcNotFoundException extends RuntimeException {
    public PlcNotFoundException(String message) {
        super(message);
    }
}
