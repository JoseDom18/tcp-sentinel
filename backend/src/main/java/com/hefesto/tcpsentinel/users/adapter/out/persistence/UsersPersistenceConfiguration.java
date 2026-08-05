package com.hefesto.tcpsentinel.users.adapter.out.persistence;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
class UsersPersistenceConfiguration {

    @Bean
    SaveUserPersistenceAdapter userPersistenceAdapter(UserRepository userRepository) {
        return new SaveUserPersistenceAdapter(userRepository);
    }
}
