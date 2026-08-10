package com.hefesto.tcpsentinel.plcmanagement.domain.exceptions;

public class PlcInUseException extends RuntimeException {
    public PlcInUseException(String message) {
        super(message);
    }
}
