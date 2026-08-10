package com.hefesto.tcpsentinel.plcmanagement.application.service;

import com.hefesto.tcpsentinel.plcmanagement.application.port.in.RegisterPlcCommand;
import com.hefesto.tcpsentinel.plcmanagement.application.port.in.RegisterPlcUseCase;
import com.hefesto.tcpsentinel.plcmanagement.application.port.out.LoadPlcPort;
import com.hefesto.tcpsentinel.plcmanagement.application.port.out.SavePlcPort;
import com.hefesto.tcpsentinel.plcmanagement.domain.Plc;
import com.hefesto.tcpsentinel.plcmanagement.domain.RegisterMapping;
import com.hefesto.tcpsentinel.plcmanagement.domain.exceptions.PlcAlreadyExistsException;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.transaction.annotation.Transactional;

import java.util.stream.Collectors;

@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
class RegisterPlcService implements RegisterPlcUseCase {

    private final SavePlcPort savePlcPort;
    private final LoadPlcPort loadPlcPort;

    @Override
    @Transactional
    public Plc registerPlc(RegisterPlcCommand command) {
        if (loadPlcPort.existsByName(command.getName())) {
            throw new PlcAlreadyExistsException("PLC with name " + command.getName() + " already exists.");
        }

        Plc plc = Plc.create(
                command.getName(),
                command.getIpAddress(),
                command.getPort(),
                command.getTotalExpectedRegisters(),
                command.getMappings() != null ? command.getMappings().stream().map(cmd ->
                        RegisterMapping.create(
                                cmd.getName(),
                                cmd.getRegisterNumber(),
                                cmd.getDataType(),
                                cmd.getBitNumber(),
                                cmd.getDescription()
                        )
                ).collect(Collectors.toList()) : null
        );
        plc.validateMappings();

        return savePlcPort.savePlc(plc);
    }
}
