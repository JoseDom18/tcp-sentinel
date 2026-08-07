package com.hefesto.tcpsentinel.auxiliary.application.port.out;

import com.hefesto.tcpsentinel.auxiliary.domain.Auxiliary;
import java.util.List;

/**
 * Out-Port to load Auxiliaries from persistence.
 */
public interface LoadAuxiliariesPort {
    List<Auxiliary> loadAllAuxiliaries();
}
