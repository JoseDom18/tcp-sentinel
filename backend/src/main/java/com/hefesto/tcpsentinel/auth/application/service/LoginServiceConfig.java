package com.hefesto.tcpsentinel.auth.application.service;

import com.hefesto.tcpsentinel.auth.application.port.in.LoginUseCase;
import com.hefesto.tcpsentinel.auth.application.port.out.GenerateTokenPort;
import com.hefesto.tcpsentinel.auth.application.port.out.LoadUserPort;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
class LoginServiceConfig {

    @Bean
    public LoginUseCase loginUseCase(LoadUserPort loadUserPort, GenerateTokenPort generateTokenPort, PasswordEncoder passwordEncoder) {
        return new LoginService(loadUserPort, generateTokenPort, passwordEncoder);
    }
}
