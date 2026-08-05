package com.hefesto.tcpsentinel.users.application.service;

import com.hefesto.tcpsentinel.users.application.port.in.ActivateUserUseCase;
import com.hefesto.tcpsentinel.users.application.port.out.FindUserPort;
import com.hefesto.tcpsentinel.users.application.port.out.UpdateUserPort;
import com.hefesto.tcpsentinel.users.domain.User;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
class ActivateUserService implements ActivateUserUseCase {

    private final FindUserPort findUserPort;
    private final UpdateUserPort updateUserPort;

    ActivateUserService(FindUserPort findUserPort, UpdateUserPort updateUserPort) {
        this.findUserPort = findUserPort;
        this.updateUserPort = updateUserPort;
    }

    @Override
    @Transactional
    public void activateUser(UUID id) {
        User user = findUserPort.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        User activatedUser = user.activate();
        updateUserPort.update(activatedUser);
    }
}
