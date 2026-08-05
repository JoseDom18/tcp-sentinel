package com.hefesto.tcpsentinel.users.application.service;

import com.hefesto.tcpsentinel.users.application.port.in.DeleteUserUseCase;
import com.hefesto.tcpsentinel.users.application.port.out.FindUserPort;
import com.hefesto.tcpsentinel.users.application.port.out.UpdateUserPort;
import com.hefesto.tcpsentinel.users.domain.User;
import java.time.LocalDateTime;
import java.util.UUID;

class DeleteUserService implements DeleteUserUseCase {

    private final FindUserPort findUserPort;
    private final UpdateUserPort updateUserPort;

    DeleteUserService(FindUserPort findUserPort, UpdateUserPort updateUserPort) {
        this.findUserPort = findUserPort;
        this.updateUserPort = updateUserPort;
    }

    @Override
    public void deleteUser(UUID id) {
        User existing = findUserPort.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        
        // Soft delete: set isActive to false
        User deleted = new User(
                existing.getId(),
                existing.getName(),
                existing.getLastName(),
                existing.getUserName(),
                existing.getPassword(),
                existing.getRole(),
                false, // soft delete
                existing.getCreateAt(),
                LocalDateTime.now()
        );

        updateUserPort.update(deleted);
    }
}
