package com.hefesto.tcpsentinel.testexecutionmanagement.adapter.out.plcmanagement;

import com.hefesto.tcpsentinel.plcmanagement.application.port.in.GetPlcUseCase;
import com.hefesto.tcpsentinel.plcmanagement.domain.DataType;
import com.hefesto.tcpsentinel.plcmanagement.domain.Plc;
import com.hefesto.tcpsentinel.plcmanagement.domain.RegisterMapping;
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
    private final ModbusTcpClientHelper modbusTcpClientHelper;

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
            log.info("Testing Modbus TCP connection to PLC [{}] at {}:{}", plc.getName(), plc.getIpAddress(), plc.getPort());
            return modbusTcpClientHelper.testConnection(plc.getIpAddress(), plc.getPort());
        } catch (PlcNotFoundException e) {
            log.warn("PLC [{}] not found for connection test", plcId);
            return false;
        }
    }

    @Override
    public String readVariableValue(UUID plcId, String variableAddress) {
        if (plcId == null || variableAddress == null || variableAddress.isBlank()) {
            return null;
        }
        try {
            Plc plc = getPlcUseCase.getPlc(plcId);
            log.info("Reading register address [{}] from PLC [{}] ({}:{})", variableAddress, plc.getName(), plc.getIpAddress(), plc.getPort());

            RegisterMapping mapping = findMapping(plc, variableAddress);
            int regNumber;
            DataType dataType;
            Integer bitNumber;

            if (mapping != null) {
                regNumber = mapping.getRegisterNumber();
                dataType = mapping.getDataType();
                bitNumber = mapping.getBitNumber();
            } else {
                try {
                    regNumber = Integer.parseInt(variableAddress.trim());
                    dataType = DataType.INT16;
                    bitNumber = null;
                } catch (NumberFormatException e) {
                    log.warn("Could not find register mapping or parse integer address for [{}] on PLC [{}]", variableAddress, plc.getName());
                    return null;
                }
            }

            return modbusTcpClientHelper.readVariableValue(
                    plc.getIpAddress(),
                    plc.getPort(),
                    regNumber,
                    dataType,
                    bitNumber
            );
        } catch (PlcNotFoundException e) {
            log.warn("PLC [{}] not found for reading variable [{}]", plcId, variableAddress);
            return null;
        }
    }

    private RegisterMapping findMapping(Plc plc, String address) {
        if (plc.getMappings() == null || plc.getMappings().isEmpty()) {
            return null;
        }
        for (RegisterMapping m : plc.getMappings()) {
            if ((m.getId() != null && address.equalsIgnoreCase(m.getId().toString()))
                    || address.equalsIgnoreCase(m.getName())
                    || address.equals(String.valueOf(m.getRegisterNumber()))) {
                return m;
            }
        }
        return null;
    }
}

