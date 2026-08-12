package com.hefesto.tcpsentinel.plcmanagement.application.service;

import com.hefesto.tcpsentinel.plcmanagement.application.port.in.DeletePlcUseCase;
import com.hefesto.tcpsentinel.plcmanagement.application.port.out.CheckPlcTestAssociationPort;
import com.hefesto.tcpsentinel.plcmanagement.application.port.out.DeletePlcPort;
import com.hefesto.tcpsentinel.plcmanagement.domain.exceptions.PlcInUseException;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;

import java.util.UUID;

@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
class DeletePlcService implements DeletePlcUseCase {

    private final DeletePlcPort deletePlcPort;
    private final CheckPlcTestAssociationPort checkPlcTestAssociationPort;

    @Override
    public void deletePlc(UUID id) {
        if (checkPlcTestAssociationPort != null && checkPlcTestAssociationPort.isPlcAssignedToTest(id)) {
            throw new PlcInUseException("Cannot delete PLC with ID " + id + " because it is currently assigned to one or more test definitions.");
        }
        deletePlcPort.deletePlc(id);
    }
}
