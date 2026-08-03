package com.hefesto.tcpsentinel.auth.adapter.out.persistence;

import com.hefesto.tcpsentinel.auth.application.port.out.LoadUserPort;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
class UserPersistenceConfig {

    @Bean
    public LoadUserPort loadUserPort(UserRepository userRepository) {
        return new UserPersistenceAdapter(userRepository);
    }
}
