package com.hefesto.tcpsentinel.testconfigmanagement.adapter.out.plcmanagement;

import com.hefesto.tcpsentinel.plcmanagement.application.port.in.GetPlcUseCase;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class PlcAdapterConfig {

    @Bean
    public PlcAdapter plcAdapter(GetPlcUseCase getPlcUseCase) {
        return new PlcAdapter(getPlcUseCase);
    }
}
