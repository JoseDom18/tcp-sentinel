package com.hefesto.tcpsentinel.auth.adapter.out.persistence;

import com.hefesto.tcpsentinel.auth.application.port.out.LoadUserPort;
import com.hefesto.tcpsentinel.users.application.port.in.FindUserUseCase;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
class UserPersistenceConfig {

    @Bean
    public LoadUserPort loadUserPort(FindUserUseCase findUserUseCase) {
        return new UserPersistenceAdapter(findUserUseCase);
    }
}
