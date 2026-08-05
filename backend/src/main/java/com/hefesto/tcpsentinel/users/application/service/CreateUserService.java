package com.hefesto.tcpsentinel.users.application.service;

import com.hefesto.tcpsentinel.users.application.port.in.CreateUserCommand;
import com.hefesto.tcpsentinel.users.application.port.in.CreateUserUseCase;
import com.hefesto.tcpsentinel.users.application.port.out.SaveUserPort;
import com.hefesto.tcpsentinel.users.domain.User;

class CreateUserService implements CreateUserUseCase {

    private final SaveUserPort saveUserPort;

    CreateUserService(SaveUserPort saveUserPort) {
        this.saveUserPort = saveUserPort;
    }

    @Override
    public void createUser(CreateUserCommand command) {
        // Validation could be added here
        User user = User.createPreliminary(command.userName(), command.role());
        saveUserPort.save(user);
    }
}
