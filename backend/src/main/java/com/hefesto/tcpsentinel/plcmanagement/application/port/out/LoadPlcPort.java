package com.hefesto.tcpsentinel.plcmanagement.application.port.out;

import com.hefesto.tcpsentinel.plcmanagement.domain.Plc;

import java.util.Optional;
import java.util.UUID;

public interface LoadPlcPort {
    Optional<Plc> loadPlc(UUID id);
    Optional<Plc> loadPlcByName(String name);
    boolean existsByName(String name);
}
