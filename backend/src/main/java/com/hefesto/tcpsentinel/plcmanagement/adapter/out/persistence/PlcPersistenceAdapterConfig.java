package com.hefesto.tcpsentinel.plcmanagement.adapter.out.persistence;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class PlcPersistenceAdapterConfig {

    @Bean
    public PlcPersistenceAdapter plcPersistenceAdapter(
            PlcRepository plcRepository,
            PlcMapper plcMapper
    ) {
        return new PlcPersistenceAdapter(plcRepository, plcMapper);
    }

}
