package com.hefesto.tcpsentinel.auxiliary.application.port.out;

import com.hefesto.tcpsentinel.auxiliary.domain.Auxiliary;
import java.util.Optional;
import java.util.UUID;

public interface LoadAuxiliaryPort {
    Optional<Auxiliary> loadAuxiliary(UUID id);
}
