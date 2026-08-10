package com.hefesto.tcpsentinel.plcmanagement.application.port.in;

import com.hefesto.tcpsentinel.plcmanagement.domain.Plc;

import java.util.List;

public interface ListPlcsUseCase {
    List<Plc> listAllPlcs();
}
