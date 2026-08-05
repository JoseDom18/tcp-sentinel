package com.hefesto.tcpsentinel.users.application.service;

import com.hefesto.tcpsentinel.users.application.port.in.CreateUserUseCase;
import com.hefesto.tcpsentinel.users.application.port.in.AccountClaimUseCase;
import com.hefesto.tcpsentinel.users.application.port.out.SaveUserPort;
import com.hefesto.tcpsentinel.users.application.port.out.FindUserPort;
import com.hefesto.tcpsentinel.users.application.port.out.UpdateUserPort;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
class UsersServiceConfiguration {

    @Bean
    CreateUserUseCase createUserUseCase(SaveUserPort saveUserPort) {
        return new CreateUserService(saveUserPort);
    }

    @Bean
    AccountClaimUseCase accountClaimUseCase(FindUserPort findUserPort, UpdateUserPort updateUserPort, org.springframework.security.crypto.password.PasswordEncoder passwordEncoder) {
        return new AccountClaimService(findUserPort, updateUserPort, passwordEncoder);
    }

    @Bean
    com.hefesto.tcpsentinel.users.application.port.in.ListUsersQuery listUsersQuery(com.hefesto.tcpsentinel.users.application.port.out.LoadUsersPort loadUsersPort) {
        return new ListUsersService(loadUsersPort);
    }

    @Bean
    com.hefesto.tcpsentinel.users.application.port.in.UpdateUserUseCase updateUserUseCase(FindUserPort findUserPort, UpdateUserPort updateUserPort) {
        return new UpdateUserService(findUserPort, updateUserPort);
    }

    @Bean
    com.hefesto.tcpsentinel.users.application.port.in.DeleteUserUseCase deleteUserUseCase(FindUserPort findUserPort, UpdateUserPort updateUserPort) {
        return new DeleteUserService(findUserPort, updateUserPort);
    }
}
