package com.hefesto.tcpsentinel.plcmanagement.application.service;

import com.hefesto.tcpsentinel.plcmanagement.application.port.in.UpdatePlcCommand;
import com.hefesto.tcpsentinel.plcmanagement.application.port.in.UpdatePlcUseCase;
import com.hefesto.tcpsentinel.plcmanagement.application.port.out.LoadPlcPort;
import com.hefesto.tcpsentinel.plcmanagement.application.port.out.UpdatePlcPort;
import com.hefesto.tcpsentinel.plcmanagement.domain.Plc;
import com.hefesto.tcpsentinel.plcmanagement.domain.RegisterMapping;
import com.hefesto.tcpsentinel.plcmanagement.domain.exceptions.PlcAlreadyExistsException;
import com.hefesto.tcpsentinel.plcmanagement.domain.exceptions.PlcNotFoundException;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.transaction.annotation.Transactional;

import java.util.stream.Collectors;

@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
class UpdatePlcService implements UpdatePlcUseCase {

    private final LoadPlcPort loadPlcPort;
    private final UpdatePlcPort updatePlcPort;

    @Override
    @Transactional
    public Plc updatePlc(UpdatePlcCommand command) {
        Plc existingPlc = loadPlcPort.loadPlc(command.getId())
                .orElseThrow(() -> new PlcNotFoundException("PLC with ID " + command.getId() + " not found."));

        if (!existingPlc.getName().equals(command.getName()) && loadPlcPort.existsByName(command.getName())) {
            throw new PlcAlreadyExistsException("PLC with name " + command.getName() + " already exists.");
        }

        existingPlc.updateDetails(
                command.getName(),
                command.getIpAddress(),
                command.getPort(),
                command.getTotalExpectedRegisters(),
                command.getMappings() != null ? command.getMappings().stream().map(cmd ->
                        RegisterMapping.create(
                                cmd.getId(),
                                cmd.getName(),
                                cmd.getRegisterNumber(),
                                cmd.getDataType(),
                                cmd.getBitNumber(),
                                cmd.getDescription()
                        )
                ).collect(Collectors.toList()) : null
        );


        existingPlc.validateMappings();

        return updatePlcPort.updatePlc(existingPlc);
    }

}
