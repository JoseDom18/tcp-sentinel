package com.hefesto.tcpsentinel.auxiliary.application.port.in;

import com.hefesto.tcpsentinel.auxiliary.domain.Auxiliary;

public interface UpdateAuxiliaryUseCase {
    Auxiliary updateAuxiliary(UpdateAuxiliaryCommand command);
}
