package com.hefesto.tcpsentinel.plcmanagement.adapter.out.testconfig;

import com.hefesto.tcpsentinel.plcmanagement.application.port.out.CheckPlcTestAssociationPort;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.in.CheckPlcAssignedToTestQuery;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;

import java.util.UUID;

@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class CheckPlcTestAssociationAdapter implements CheckPlcTestAssociationPort {

    private final CheckPlcAssignedToTestQuery checkPlcAssignedToTestQuery;

    @Override
    public boolean isPlcAssignedToTest(UUID plcId) {
        return checkPlcAssignedToTestQuery != null && checkPlcAssignedToTestQuery.isPlcAssignedToTest(plcId);
    }
}
