package com.hefesto.tcpsentinel.testconfigmanagement.adapter.out.persistence;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
class TestConfigManagementPersistenceConfig {

    @Bean
    TestDefinitionPersistenceAdapter testDefinitionPersistenceAdapter(
            TestDefinitionSpringDataRepository repository
    ) {
        return new TestDefinitionPersistenceAdapter(repository);
    }
}
