package com.hefesto.tcpsentinel.users.application.service;

import com.hefesto.tcpsentinel.users.application.port.in.CreateUserCommand;
import com.hefesto.tcpsentinel.users.application.port.in.CreateUserUseCase;
import com.hefesto.tcpsentinel.users.application.port.out.SaveUserPort;
import com.hefesto.tcpsentinel.users.domain.User;
import com.hefesto.tcpsentinel.users.domain.exceptions.UserAlreadyExistsException;
import com.hefesto.tcpsentinel.users.application.port.out.FindUserPort;

import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
class CreateUserService implements CreateUserUseCase {

    private final SaveUserPort saveUserPort;
    private final FindUserPort findUserPort;

    @Override
    public void createUser(CreateUserCommand command) {
        if (findUserPort.findByUserName(command.userName()).isPresent()) {
            throw new UserAlreadyExistsException("El nombre de usuario ya está en uso");
        }
        User user = User.createPreliminary(command.userName(), command.role());
        saveUserPort.save(user);
    }
}
