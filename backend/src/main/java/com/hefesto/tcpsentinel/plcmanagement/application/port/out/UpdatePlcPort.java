package com.hefesto.tcpsentinel.plcmanagement.application.port.out;

import com.hefesto.tcpsentinel.plcmanagement.domain.Plc;

public interface UpdatePlcPort {
    Plc updatePlc(Plc plc);
}
