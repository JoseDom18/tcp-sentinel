package com.hefesto.tcpsentinel.plcmanagement.application.service;

import com.hefesto.tcpsentinel.plcmanagement.application.port.out.DeletePlcPort;
import com.hefesto.tcpsentinel.plcmanagement.application.port.out.ListPlcsPort;
import com.hefesto.tcpsentinel.plcmanagement.application.port.out.LoadPlcPort;
import com.hefesto.tcpsentinel.plcmanagement.application.port.out.SavePlcPort;
import com.hefesto.tcpsentinel.plcmanagement.application.port.out.UpdatePlcPort;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import com.hefesto.tcpsentinel.plcmanagement.application.port.out.CheckPlcTestAssociationPort;

@Configuration
class PlcManagementServiceConfig {

    @Bean
    RegisterPlcService registerPlcService(SavePlcPort savePlcPort, LoadPlcPort loadPlcPort) {
        return new RegisterPlcService(savePlcPort, loadPlcPort);
    }

    @Bean
    UpdatePlcService updatePlcService(LoadPlcPort loadPlcPort, UpdatePlcPort updatePlcPort) {
        return new UpdatePlcService(loadPlcPort, updatePlcPort);
    }

    @Bean
    GetPlcService getPlcService(LoadPlcPort loadPlcPort) {
        return new GetPlcService(loadPlcPort);
    }

    @Bean
    DeletePlcService deletePlcService(DeletePlcPort deletePlcPort, CheckPlcTestAssociationPort checkPlcTestAssociationPort) {
        return new DeletePlcService(deletePlcPort, checkPlcTestAssociationPort);
    }

    @Bean
    ListPlcsService listPlcsService(ListPlcsPort listPlcsPort) {
        return new ListPlcsService(listPlcsPort);
    }
}
