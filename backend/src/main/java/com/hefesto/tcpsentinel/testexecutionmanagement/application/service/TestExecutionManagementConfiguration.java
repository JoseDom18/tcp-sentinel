package com.hefesto.tcpsentinel.testexecutionmanagement.application.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hefesto.tcpsentinel.auxiliary.application.port.in.ListAuxiliariesUseCase;
import com.hefesto.tcpsentinel.plcmanagement.application.port.in.GetPlcUseCase;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.in.GetTestDefinitionByIdQuery;
import com.hefesto.tcpsentinel.testexecutionmanagement.adapter.out.auxiliary.AuxiliaryExecutionAdapter;
import com.hefesto.tcpsentinel.testexecutionmanagement.adapter.out.persistence.TestExecutionPersistenceAdapter;
import com.hefesto.tcpsentinel.testexecutionmanagement.adapter.out.persistence.TestExecutionSpringDataRepository;
import com.hefesto.tcpsentinel.testexecutionmanagement.adapter.out.plcmanagement.ModbusTcpClientHelper;
import com.hefesto.tcpsentinel.testexecutionmanagement.adapter.out.plcmanagement.PlcExecutionAdapter;
import com.hefesto.tcpsentinel.testexecutionmanagement.adapter.out.testconfigmanagement.TestConfigExecutionAdapter;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.AbortTestExecutionUseCase;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.ArchiveTestExecutionUseCase;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.CompleteTestExecutionUseCase;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.GetTestExecutionByIdUseCase;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.GetTestExecutionsUseCase;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.ReadPlcVariableUseCase;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.RecordCheckpointResultUseCase;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.StartTestExecutionUseCase;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.in.TestPlcConnectionUseCase;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.LoadAuxiliaryPort;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.LoadPlcPort;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.LoadTestConfigPort;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.LoadTestExecutionPort;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.ReadPlcRegisterPort;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.SaveTestExecutionPort;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.TestPlcConnectionPort;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class TestExecutionManagementConfiguration {

    @Bean
    TestExecutionPersistenceAdapter testExecutionPersistenceAdapter(TestExecutionSpringDataRepository repository) {
        return new TestExecutionPersistenceAdapter(repository);
    }

    @Bean
    TestConfigExecutionAdapter testConfigExecutionAdapter(GetTestDefinitionByIdQuery getTestDefinitionByIdQuery) {
        return new TestConfigExecutionAdapter(getTestDefinitionByIdQuery);
    }

    @Bean
    PlcExecutionAdapter plcExecutionAdapter(GetPlcUseCase getPlcUseCase, ModbusTcpClientHelper modbusTcpClientHelper) {
        return new PlcExecutionAdapter(getPlcUseCase, modbusTcpClientHelper);
    }

    @Bean
    AuxiliaryExecutionAdapter auxiliaryExecutionAdapter(ListAuxiliariesUseCase listAuxiliariesUseCase) {
        return new AuxiliaryExecutionAdapter(listAuxiliariesUseCase);
    }

    @Bean
    StartTestExecutionUseCase startTestExecutionUseCase(
            LoadTestConfigPort loadTestConfigPort,
            LoadPlcPort loadPlcPort,
            LoadAuxiliaryPort loadAuxiliaryPort,
            SaveTestExecutionPort saveTestExecutionPort
    ) {
        return new StartTestExecutionService(loadTestConfigPort, loadPlcPort, loadAuxiliaryPort, saveTestExecutionPort, new ObjectMapper());
    }


    @Bean
    RecordCheckpointResultUseCase recordCheckpointResultUseCase(
            LoadTestExecutionPort loadTestExecutionPort,
            SaveTestExecutionPort saveTestExecutionPort
    ) {
        return new RecordCheckpointResultService(loadTestExecutionPort, saveTestExecutionPort);
    }

    @Bean
    CompleteTestExecutionUseCase completeTestExecutionUseCase(
            LoadTestExecutionPort loadTestExecutionPort,
            SaveTestExecutionPort saveTestExecutionPort
    ) {
        return new CompleteTestExecutionService(loadTestExecutionPort, saveTestExecutionPort);
    }

    @Bean
    AbortTestExecutionUseCase abortTestExecutionUseCase(
            LoadTestExecutionPort loadTestExecutionPort,
            SaveTestExecutionPort saveTestExecutionPort
    ) {
        return new AbortTestExecutionService(loadTestExecutionPort, saveTestExecutionPort);
    }

    @Bean
    TestPlcConnectionUseCase testPlcConnectionUseCase(TestPlcConnectionPort testPlcConnectionPort) {
        return new TestPlcConnectionService(testPlcConnectionPort);
    }

    @Bean
    ReadPlcVariableUseCase readPlcVariableUseCase(ReadPlcRegisterPort readPlcRegisterPort) {
        return new ReadPlcVariableService(readPlcRegisterPort);
    }

    @Bean
    ArchiveTestExecutionUseCase archiveTestExecutionUseCase(
            LoadTestExecutionPort loadTestExecutionPort,
            SaveTestExecutionPort saveTestExecutionPort
    ) {
        return new ArchiveTestExecutionService(loadTestExecutionPort, saveTestExecutionPort);
    }

    @Bean
    GetTestExecutionsUseCase getTestExecutionsUseCase(LoadTestExecutionPort loadTestExecutionPort) {
        return new GetTestExecutionsService(loadTestExecutionPort);
    }

    @Bean
    GetTestExecutionByIdUseCase getTestExecutionByIdUseCase(LoadTestExecutionPort loadTestExecutionPort) {
        return new GetTestExecutionByIdService(loadTestExecutionPort);
    }
}
