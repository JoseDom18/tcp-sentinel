package com.hefesto.tcpsentinel.plcmanagement.application.service;

import com.hefesto.tcpsentinel.plcmanagement.application.port.in.ListPlcsUseCase;
import com.hefesto.tcpsentinel.plcmanagement.application.port.out.ListPlcsPort;
import com.hefesto.tcpsentinel.plcmanagement.domain.Plc;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
class ListPlcsService implements ListPlcsUseCase {

    private final ListPlcsPort listPlcsPort;

    @Override
    @Transactional(readOnly = true)
    public List<Plc> listAllPlcs() {
        return listPlcsPort.listAllPlcs();
    }
}
