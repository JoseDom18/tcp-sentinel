package com.hefesto.tcpsentinel.auxiliary.application.port.out;

import java.util.UUID;

public interface CheckAuxiliaryNameUniqueForUpdatePort {
    boolean isNameUniqueForUpdate(String fullName, UUID currentId);
}
