package com.hefesto.tcpsentinel.auth.adapter.config;

import com.hefesto.tcpsentinel.auth.adapter.out.persistence.UserJpaEntity;
import com.hefesto.tcpsentinel.auth.adapter.out.persistence.UserRepository;
import com.hefesto.tcpsentinel.auth.domain.Role;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDateTime;
import java.util.UUID;

@Configuration
public class DatabaseSeeder {

    @Bean
    public CommandLineRunner seedDatabase(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            if (userRepository.findByUserName("iscjosedomingo@gmail.com").isEmpty()) {
                UserJpaEntity admin = new UserJpaEntity(
                        UUID.randomUUID(),
                        "jose domingo",
                        "hernandez",
                        "iscjosedomingo@gmail.com",
                        passwordEncoder.encode("admin123"),
                        Role.ADMINISTRADOR,
                        true,
                        LocalDateTime.now(),
                        LocalDateTime.now()
                );
                userRepository.save(admin);
            }
        };
    }
}
