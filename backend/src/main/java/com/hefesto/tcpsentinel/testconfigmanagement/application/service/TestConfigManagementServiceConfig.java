package com.hefesto.tcpsentinel.testconfigmanagement.application.service;

import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.CheckPlcAssignedToTestPort;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.CheckTestExecutionHistoryPort;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.DeleteTestDefinitionPort;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.LoadAllTestDefinitionsPort;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.LoadPlcPort;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.LoadTestDefinitionPort;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.SaveTestDefinitionPort;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.UpdateTestDefinitionStatePort;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
class TestConfigManagementServiceConfig {

    @Bean
    CheckPlcAssignedToTestService checkPlcAssignedToTestService(CheckPlcAssignedToTestPort checkPlcAssignedToTestPort) {
        return new CheckPlcAssignedToTestService(checkPlcAssignedToTestPort);
    }

    @Bean
    CreateTestDefinitionService createTestDefinitionService(
            SaveTestDefinitionPort saveTestDefinitionPort,
            LoadPlcPort loadPlcPort
    ) {
        return new CreateTestDefinitionService(saveTestDefinitionPort, loadPlcPort);
    }

    @Bean
    GetTestDefinitionsService getTestDefinitionsService(LoadAllTestDefinitionsPort loadAllTestDefinitionsPort) {
        return new GetTestDefinitionsService(loadAllTestDefinitionsPort);
    }

    @Bean
    GetTestDefinitionByIdService getTestDefinitionByIdService(LoadTestDefinitionPort loadTestDefinitionPort) {
        return new GetTestDefinitionByIdService(loadTestDefinitionPort);
    }

    @Bean
    UpdateTestDefinitionService updateTestDefinitionService(
            LoadTestDefinitionPort loadTestDefinitionPort,
            SaveTestDefinitionPort saveTestDefinitionPort,
            CheckTestExecutionHistoryPort checkTestExecutionHistoryPort,
            LoadPlcPort loadPlcPort
    ) {
        return new UpdateTestDefinitionService(
                loadTestDefinitionPort,
                saveTestDefinitionPort,
                checkTestExecutionHistoryPort,
                loadPlcPort
        );
    }

    @Bean
    DeleteTestDefinitionService deleteTestDefinitionService(
            LoadTestDefinitionPort loadTestDefinitionPort,
            DeleteTestDefinitionPort deleteTestDefinitionPort,
            UpdateTestDefinitionStatePort updateTestDefinitionStatePort,
            CheckTestExecutionHistoryPort checkTestExecutionHistoryPort
    ) {
        return new DeleteTestDefinitionService(
                loadTestDefinitionPort,
                deleteTestDefinitionPort,
                updateTestDefinitionStatePort,
                checkTestExecutionHistoryPort
        );
    }

    @Bean
    ReorderCheckpointsService reorderCheckpointsService(
            LoadTestDefinitionPort loadTestDefinitionPort,
            SaveTestDefinitionPort saveTestDefinitionPort
    ) {
        return new ReorderCheckpointsService(loadTestDefinitionPort, saveTestDefinitionPort);
    }

    @Bean
    com.hefesto.tcpsentinel.testconfigmanagement.application.port.in.UpdateTestStatusUseCase updateTestStatusUseCase(
            LoadTestDefinitionPort loadTestDefinitionPort,
            SaveTestDefinitionPort saveTestDefinitionPort
    ) {
        return new UpdateTestStatusService(loadTestDefinitionPort, saveTestDefinitionPort);
    }
}


