package com.hefesto.tcpsentinel.auxiliary.application.service;

import com.hefesto.tcpsentinel.auxiliary.application.port.in.CreateAuxiliaryCommand;
import com.hefesto.tcpsentinel.auxiliary.application.port.in.CreateAuxiliaryUseCase;
import com.hefesto.tcpsentinel.auxiliary.application.port.out.CheckAuxiliaryNameUniquePort;
import com.hefesto.tcpsentinel.auxiliary.application.port.out.SaveAuxiliaryPort;
import com.hefesto.tcpsentinel.auxiliary.domain.Auxiliary;
import com.hefesto.tcpsentinel.auxiliary.domain.exceptions.AuxiliaryAlreadyExistsException;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.transaction.annotation.Transactional;

@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class CreateAuxiliaryService implements CreateAuxiliaryUseCase {

    private final CheckAuxiliaryNameUniquePort checkNameUniquePort;
    private final SaveAuxiliaryPort saveAuxiliaryPort;

    @Override
    @Transactional
    public Auxiliary createAuxiliary(CreateAuxiliaryCommand command) {
        if (!checkNameUniquePort.isNameUnique(command.getFullName())) {
            throw new AuxiliaryAlreadyExistsException(command.getFullName());
        }

        Auxiliary newAuxiliary = Auxiliary.generateNew(command.getFullName());
        saveAuxiliaryPort.saveAuxiliary(newAuxiliary);
        
        return newAuxiliary;
    }
}
