package com.hefesto.tcpsentinel.users.application.service;

import com.hefesto.tcpsentinel.users.application.port.in.UpdateUserCommand;
import com.hefesto.tcpsentinel.users.application.port.in.UpdateUserUseCase;
import com.hefesto.tcpsentinel.users.application.port.out.FindUserPort;
import com.hefesto.tcpsentinel.users.application.port.out.UpdateUserPort;
import com.hefesto.tcpsentinel.users.domain.User;
import java.time.LocalDateTime;

class UpdateUserService implements UpdateUserUseCase {

    private final FindUserPort findUserPort;
    private final UpdateUserPort updateUserPort;

    UpdateUserService(FindUserPort findUserPort, UpdateUserPort updateUserPort) {
        this.findUserPort = findUserPort;
        this.updateUserPort = updateUserPort;
    }

    @Override
    public void updateUser(UpdateUserCommand command) {
        User existing = findUserPort.findById(command.id())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        
        // Ensure username is not changed (or if it is, ensure unique constraint elsewhere)
        User updated = new User(
                existing.getId(),
                command.name(),
                command.lastName(),
                existing.getUserName(),
                existing.getPassword(),
                command.role(),
                command.isActive(),
                existing.getCreateAt(),
                LocalDateTime.now()
        );

        updateUserPort.update(updated);
    }
}
