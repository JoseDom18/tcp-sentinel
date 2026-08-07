package com.hefesto.tcpsentinel.auxiliary.application.port.out;

import com.hefesto.tcpsentinel.auxiliary.domain.Auxiliary;

/**
 * Out-Port to save an Auxiliary to persistence.
 */
public interface SaveAuxiliaryPort {
    void saveAuxiliary(Auxiliary auxiliary);
}
