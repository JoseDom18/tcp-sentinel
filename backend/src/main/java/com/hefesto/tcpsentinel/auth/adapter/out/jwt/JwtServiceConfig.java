package com.hefesto.tcpsentinel.auth.adapter.out.jwt;

import com.hefesto.tcpsentinel.auth.application.port.out.GenerateTokenPort;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
class JwtServiceConfig {

    @Bean
    public GenerateTokenPort generateTokenPort(
            @Value("${jwt.secret:default-secret-key-that-is-at-least-256-bits-long-for-hs256!}") String secret,
            @Value("${jwt.expirationMs:28800000}") long expirationMs) {
        return new JwtServiceAdapter(secret, expirationMs);
    }
}
