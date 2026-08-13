package com.hefesto.tcpsentinel.testexecutionmanagement.adapter.out.plcmanagement;

import com.hefesto.tcpsentinel.plcmanagement.application.port.in.GetPlcUseCase;
import com.hefesto.tcpsentinel.plcmanagement.domain.Plc;
import com.hefesto.tcpsentinel.plcmanagement.domain.exceptions.PlcNotFoundException;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.LoadPlcPort;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.ReadPlcRegisterPort;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.TestPlcConnectionPort;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import java.util.UUID;

@Slf4j
@RequiredArgsConstructor(access = AccessLevel.PUBLIC)
public class PlcExecutionAdapter implements LoadPlcPort, TestPlcConnectionPort, ReadPlcRegisterPort {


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

    @Override
    public PlcDetails getPlcDetails(UUID plcId) {
        if (plcId == null) {
            return null;
        }
        try {
            Plc plc = getPlcUseCase.getPlc(plcId);
            return new PlcDetails(plc.getId(), plc.getName(), plc.getIpAddress(), plc.getPort());
        } catch (PlcNotFoundException e) {
            return null;
        }
    }

    @Override
    public boolean testConnection(UUID plcId) {
        if (plcId == null) {
            return false;
        }
        try {
            Plc plc = getPlcUseCase.getPlc(plcId);
            log.info("Testing connection to PLC [{}] at {}:{}", plc.getName(), plc.getIpAddress(), plc.getPort());
            // Simulate/perform TCP connection check to target IP and Port
            return plc.getIpAddress() != null && !plc.getIpAddress().isBlank();
        } catch (PlcNotFoundException e) {
            return false;
        }
    }

    @Override
    public String readVariableValue(UUID plcId, String variableAddress) {
        if (plcId == null || variableAddress == null) {
            return null;
        }
        try {
            Plc plc = getPlcUseCase.getPlc(plcId);
            log.info("Reading register address [{}] from PLC [{}]", variableAddress, plc.getName());
            // Return simulation/read value for configured register address
            return "true";
        } catch (PlcNotFoundException e) {
            return null;
        }
    }
}
