package com.hefesto.tcpsentinel.testexecutionmanagement.application.service;

import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.TestPlcConnectionUseCase;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.TestPlcConnectionPort;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;

import java.util.UUID;

@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class TestPlcConnectionService implements TestPlcConnectionUseCase {

    private final TestPlcConnectionPort testPlcConnectionPort;

    @Override
    public boolean testPlcConnection(UUID plcId) {
        if (plcId == null) {
            return false;
        }
        return testPlcConnectionPort.testConnection(plcId);
    }
}
