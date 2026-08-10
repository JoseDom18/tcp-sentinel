package com.hefesto.tcpsentinel.plcmanagement.application.service;

import com.hefesto.tcpsentinel.plcmanagement.application.port.in.GetPlcUseCase;
import com.hefesto.tcpsentinel.plcmanagement.application.port.out.LoadPlcPort;
import com.hefesto.tcpsentinel.plcmanagement.domain.Plc;
import com.hefesto.tcpsentinel.plcmanagement.domain.exceptions.PlcNotFoundException;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
class GetPlcService implements GetPlcUseCase {

    private final LoadPlcPort loadPlcPort;

    @Override
    @Transactional(readOnly = true)
    public Plc getPlc(UUID id) {
        return loadPlcPort.loadPlc(id)
                .orElseThrow(() -> new PlcNotFoundException("PLC with ID " + id + " not found"));
    }
}
