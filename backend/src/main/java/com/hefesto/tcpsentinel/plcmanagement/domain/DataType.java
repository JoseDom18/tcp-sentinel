package com.hefesto.tcpsentinel.plcmanagement.domain;

public enum DataType {
    BOOLEAN(1),
    INT16(1),
    INT32(2),
    FLOAT32(2);

    private final int length;

    DataType(int length) {
        this.length = length;
    }

    public int getLength() {
        return length;
    }
}
