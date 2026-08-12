package com.hefesto.tcpsentinel.testconfigmanagement.adapter.out.plcmanagement;

import com.hefesto.tcpsentinel.plcmanagement.application.port.in.GetPlcUseCase;
import com.hefesto.tcpsentinel.plcmanagement.domain.exceptions.PlcNotFoundException;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.LoadPlcPort;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;

import java.util.UUID;

@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class PlcAdapter implements LoadPlcPort {

    private final GetPlcUseCase getPlcUseCase;

    @Override
    public boolean existsPlcById(UUID plcId) {
        if (plcId == null) {
            return false;
        }
        try {
            getPlcUseCase.getPlc(plcId);
            return true;
        } catch (PlcNotFoundException e) {
            return false;
        }
    }
}
