package com.hefesto.tcpsentinel.auth.adapter.out.persistence;

import com.hefesto.tcpsentinel.auth.application.port.out.LoadUserPort;
import com.hefesto.tcpsentinel.auth.domain.Role;
import com.hefesto.tcpsentinel.auth.domain.User;
import com.hefesto.tcpsentinel.users.application.port.out.FindUserPort;

import java.util.Optional;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
class UserPersistenceAdapter implements LoadUserPort {

    private final FindUserPort findUserPort;

    @Override
    public Optional<User> loadUserByUsername(String username) {
        return findUserPort.findByUserName(username)
                .map(user -> new User(
                        user.getId(),
                        user.getName(),
                        user.getLastName(),
                        user.getUserName(),
                        user.getPassword(),
                        Role.valueOf(user.getRole()),
                        user.isActive(),
                        null,
                        null
                ));
    }
}
