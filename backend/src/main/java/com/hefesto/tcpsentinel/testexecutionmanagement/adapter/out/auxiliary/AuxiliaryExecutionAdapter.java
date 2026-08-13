package com.hefesto.tcpsentinel.testexecutionmanagement.adapter.out.auxiliary;

import com.hefesto.tcpsentinel.auxiliary.application.port.in.ListAuxiliariesQuery;
import com.hefesto.tcpsentinel.auxiliary.application.port.in.ListAuxiliariesUseCase;
import com.hefesto.tcpsentinel.auxiliary.domain.Auxiliary;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.LoadAuxiliaryPort;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@RequiredArgsConstructor(access = AccessLevel.PUBLIC)
public class AuxiliaryExecutionAdapter implements LoadAuxiliaryPort {


    private final ListAuxiliariesUseCase listAuxiliariesUseCase;

    @Override
    public Optional<AuxiliaryDetails> loadAuxiliaryById(UUID auxiliaryId) {
        if (auxiliaryId == null) {
            return Optional.empty();
        }
        List<Auxiliary> list = listAuxiliariesUseCase.listAuxiliaries(new ListAuxiliariesQuery());

        return list.stream()
                .filter(a -> a.getId().equals(auxiliaryId))
                .findFirst()
                .map(a -> new AuxiliaryDetails(a.getId(), a.getFullName()));

    }
}
