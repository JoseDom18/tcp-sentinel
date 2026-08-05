package com.hefesto.tcpsentinel.users.application.service;

import com.hefesto.tcpsentinel.users.application.port.in.FindUserUseCase;
import com.hefesto.tcpsentinel.users.application.port.out.FindUserPort;
import com.hefesto.tcpsentinel.users.domain.User;

import lombok.RequiredArgsConstructor;

import java.util.Optional;

@RequiredArgsConstructor
class FindUserService implements FindUserUseCase {

    private final FindUserPort findUserPort;

    @Override
    public Optional<User> findByUserName(String username) {
        return findUserPort.findByUserName(username);
    }
}
