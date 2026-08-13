package com.hefesto.tcpsentinel.testconfigmanagement.application.service;

import com.hefesto.tcpsentinel.testconfigmanagement.application.port.in.UpdateTestStatusUseCase;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.LoadTestDefinitionPort;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.SaveTestDefinitionPort;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinition;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinitionStatus;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.exception.TestConfigNotFoundException;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class UpdateTestStatusService implements UpdateTestStatusUseCase {

    private final LoadTestDefinitionPort loadTestDefinitionPort;
    private final SaveTestDefinitionPort saveTestDefinitionPort;

    @Override
    @Transactional
    public TestDefinition updateStatus(UUID id, TestDefinitionStatus newStatus) {
        TestDefinition test = loadTestDefinitionPort.loadById(id)
                .orElseThrow(() -> new TestConfigNotFoundException(id));
        if (newStatus == TestDefinitionStatus.ACTIVE) {
            test.publish();
        } else if (newStatus == TestDefinitionStatus.ARCHIVED) {
            test.archive();
        }
        return saveTestDefinitionPort.save(test);
    }
}
