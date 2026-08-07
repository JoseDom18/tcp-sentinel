package com.hefesto.tcpsentinel.auxiliary.application.port.out;

/**
 * Out-Port to check if an auxiliary name is unique in persistence.
 */
public interface CheckAuxiliaryNameUniquePort {
    boolean isNameUnique(String fullName);
}
