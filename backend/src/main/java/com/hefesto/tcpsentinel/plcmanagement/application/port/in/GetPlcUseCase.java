package com.hefesto.tcpsentinel.plcmanagement.application.port.in;

import com.hefesto.tcpsentinel.plcmanagement.domain.Plc;

import java.util.UUID;

public interface GetPlcUseCase {
    Plc getPlc(UUID id);
}
