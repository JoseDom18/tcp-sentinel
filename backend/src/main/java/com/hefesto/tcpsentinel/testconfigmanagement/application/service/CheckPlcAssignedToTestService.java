package com.hefesto.tcpsentinel.testconfigmanagement.application.service;

import com.hefesto.tcpsentinel.testconfigmanagement.application.port.in.CheckPlcAssignedToTestQuery;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.CheckPlcAssignedToTestPort;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
class CheckPlcAssignedToTestService implements CheckPlcAssignedToTestQuery {

    private final CheckPlcAssignedToTestPort checkPlcAssignedToTestPort;

    @Override
    @Transactional(readOnly = true)
    public boolean isPlcAssignedToTest(UUID plcId) {
        return checkPlcAssignedToTestPort.isPlcAssignedToTest(plcId);
    }
}
