package com.hefesto.tcpsentinel.plcmanagement.application.port.in;

import com.hefesto.tcpsentinel.plcmanagement.domain.Plc;

public interface RegisterPlcUseCase {
    Plc registerPlc(RegisterPlcCommand command);
}
