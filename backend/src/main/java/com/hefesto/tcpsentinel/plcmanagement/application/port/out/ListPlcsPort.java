package com.hefesto.tcpsentinel.plcmanagement.application.port.out;

import com.hefesto.tcpsentinel.plcmanagement.domain.Plc;

import java.util.List;

public interface ListPlcsPort {
    List<Plc> listAllPlcs();
}
