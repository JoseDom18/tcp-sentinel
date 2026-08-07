package com.hefesto.tcpsentinel.auxiliary.adapter.out.persistence;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
class AuxiliaryPersistenceConfig {

    @Bean
    AuxiliaryPersistenceAdapter auxiliaryPersistenceAdapter(AuxiliaryRepository repository) {
        return new AuxiliaryPersistenceAdapter(repository);
    }
}
