package com.hefesto.tcpsentinel.auxiliary.application.service;

import com.hefesto.tcpsentinel.auxiliary.application.port.in.DeleteAuxiliaryCommand;
import com.hefesto.tcpsentinel.auxiliary.application.port.in.DeleteAuxiliaryUseCase;
import com.hefesto.tcpsentinel.auxiliary.application.port.out.LoadAuxiliaryPort;
import com.hefesto.tcpsentinel.auxiliary.application.port.out.SaveAuxiliaryPort;
import com.hefesto.tcpsentinel.auxiliary.domain.Auxiliary;
import com.hefesto.tcpsentinel.auxiliary.domain.exceptions.AuxiliaryNotFoundException;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.transaction.annotation.Transactional;

@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class DeleteAuxiliaryService implements DeleteAuxiliaryUseCase {

    private final LoadAuxiliaryPort loadAuxiliaryPort;
    private final SaveAuxiliaryPort saveAuxiliaryPort;

    @Override
    @Transactional
    public void deleteAuxiliary(DeleteAuxiliaryCommand command) {
        Auxiliary auxiliary = loadAuxiliaryPort.loadAuxiliary(command.getId())
                .orElseThrow(() -> new AuxiliaryNotFoundException(command.getId()));

        if (auxiliary.isActive()) {
            Auxiliary deletedAuxiliary = auxiliary.updateActiveStatus(false);
            saveAuxiliaryPort.saveAuxiliary(deletedAuxiliary);
        }
    }
}
