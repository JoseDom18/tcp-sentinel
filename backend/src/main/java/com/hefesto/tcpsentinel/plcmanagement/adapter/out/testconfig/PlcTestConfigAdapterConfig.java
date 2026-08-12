package com.hefesto.tcpsentinel.plcmanagement.adapter.out.testconfig;

import com.hefesto.tcpsentinel.testconfigmanagement.application.port.in.CheckPlcAssignedToTestQuery;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class PlcTestConfigAdapterConfig {

    @Bean
    public CheckPlcTestAssociationAdapter checkPlcTestAssociationAdapter(CheckPlcAssignedToTestQuery checkPlcAssignedToTestQuery) {
        return new CheckPlcTestAssociationAdapter(checkPlcAssignedToTestQuery);
    }
}
