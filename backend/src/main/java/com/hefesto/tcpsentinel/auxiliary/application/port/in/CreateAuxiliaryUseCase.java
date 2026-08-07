package com.hefesto.tcpsentinel.auxiliary.application.port.in;

import com.hefesto.tcpsentinel.auxiliary.domain.Auxiliary;

/**
 * In-Port (UseCase) to create a new Auxiliary.
 */
public interface CreateAuxiliaryUseCase {
    Auxiliary createAuxiliary(CreateAuxiliaryCommand command);
}
