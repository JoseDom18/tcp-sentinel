package com.hefesto.tcpsentinel.auxiliary.application.port.in;

import com.hefesto.tcpsentinel.auxiliary.domain.Auxiliary;

import java.util.List;

/**
 * In-Port (UseCase) to list all Auxiliaries.
 */
public interface ListAuxiliariesUseCase {
    List<Auxiliary> listAuxiliaries(ListAuxiliariesQuery query);
}
