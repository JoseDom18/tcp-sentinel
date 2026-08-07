package com.hefesto.tcpsentinel.auxiliary.application.service;

import com.hefesto.tcpsentinel.auxiliary.application.port.in.ListAuxiliariesQuery;
import com.hefesto.tcpsentinel.auxiliary.application.port.in.ListAuxiliariesUseCase;
import com.hefesto.tcpsentinel.auxiliary.application.port.out.LoadAuxiliariesPort;
import com.hefesto.tcpsentinel.auxiliary.domain.Auxiliary;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;

import java.util.List;

@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class ListAuxiliariesService implements ListAuxiliariesUseCase {

    private final LoadAuxiliariesPort loadAuxiliariesPort;

    @Override
    public List<Auxiliary> listAuxiliaries(ListAuxiliariesQuery query) {
        return loadAuxiliariesPort.loadAllAuxiliaries();
    }
}
