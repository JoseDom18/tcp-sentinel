package com.hefesto.tcpsentinel.auxiliary.application.service;

import com.hefesto.tcpsentinel.auxiliary.application.port.in.UpdateAuxiliaryCommand;
import com.hefesto.tcpsentinel.auxiliary.application.port.in.UpdateAuxiliaryUseCase;
import com.hefesto.tcpsentinel.auxiliary.application.port.out.CheckAuxiliaryNameUniqueForUpdatePort;
import com.hefesto.tcpsentinel.auxiliary.application.port.out.LoadAuxiliaryPort;
import com.hefesto.tcpsentinel.auxiliary.application.port.out.SaveAuxiliaryPort;
import com.hefesto.tcpsentinel.auxiliary.domain.Auxiliary;
import com.hefesto.tcpsentinel.auxiliary.domain.exceptions.AuxiliaryAlreadyExistsException;
import com.hefesto.tcpsentinel.auxiliary.domain.exceptions.AuxiliaryNotFoundException;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.transaction.annotation.Transactional;

@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class UpdateAuxiliaryService implements UpdateAuxiliaryUseCase {

    private final LoadAuxiliaryPort loadAuxiliaryPort;
    private final CheckAuxiliaryNameUniqueForUpdatePort checkNameUniquePort;
    private final SaveAuxiliaryPort saveAuxiliaryPort;

    @Override
    @Transactional
    public Auxiliary updateAuxiliary(UpdateAuxiliaryCommand command) {
        Auxiliary auxiliary = loadAuxiliaryPort.loadAuxiliary(command.getId())
                .orElseThrow(() -> new AuxiliaryNotFoundException(command.getId()));

        if (!auxiliary.getFullName().equals(command.getFullName())) {
            if (!checkNameUniquePort.isNameUniqueForUpdate(command.getFullName(), command.getId())) {
                throw new AuxiliaryAlreadyExistsException(command.getFullName());
            }
            auxiliary = auxiliary.updateFullName(command.getFullName());
        }

        if (auxiliary.isActive() != command.isActive()) {
            auxiliary = auxiliary.updateActiveStatus(command.isActive());
        }

        saveAuxiliaryPort.saveAuxiliary(auxiliary);
        
        return auxiliary;
    }
}
