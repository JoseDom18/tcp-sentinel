package com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out;

import java.util.Optional;
import java.util.UUID;

public interface LoadAuxiliaryPort {
    Optional<AuxiliaryDetails> loadAuxiliaryById(UUID auxiliaryId);

    record AuxiliaryDetails(
            UUID id,
            String fullName
    ) {}
}
