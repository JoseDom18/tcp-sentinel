package com.hefesto.tcpsentinel.auth.adapter.config;

import com.hefesto.tcpsentinel.users.adapter.out.persistence.UserJpaEntity;
import com.hefesto.tcpsentinel.users.adapter.out.persistence.UserRepository;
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
                UserJpaEntity admin = new UserJpaEntity();
                admin.setId(UUID.randomUUID());
                admin.setName("jose domingo");
                admin.setLastName("hernandez");
                admin.setUserName("iscjosedomingo@gmail.com");
                admin.setPassword(passwordEncoder.encode("admin123"));
                admin.setRol("ADMINISTRADOR");
                admin.setActive(true);
                admin.setCreateAt(LocalDateTime.now());
                admin.setModifiedAt(LocalDateTime.now());
                userRepository.save(admin);
            }
        };
    }
}
