package com.hefesto.tcpsentinel.plcmanagement.application.service;

import com.hefesto.tcpsentinel.plcmanagement.application.port.in.DeletePlcUseCase;
import com.hefesto.tcpsentinel.plcmanagement.application.port.out.DeletePlcPort;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;

import java.util.UUID;

@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
class DeletePlcService implements DeletePlcUseCase {

    private final DeletePlcPort deletePlcPort;

    @Override
    public void deletePlc(UUID id) {
        // Business logic to check if it's used in a test configuration would go here
        // For now we just call the persistence layer, SQL ON DELETE CASCADE handles mappings
        // Application layer checks can be added when Test Configuration module is implemented.
        deletePlcPort.deletePlc(id);
    }
}
