package com.hefesto.tcpsentinel.auth.adapter.out.persistence;

import com.hefesto.tcpsentinel.auth.application.port.out.LoadUserPort;
import com.hefesto.tcpsentinel.auth.domain.Role;
import com.hefesto.tcpsentinel.auth.domain.AuthUser;
import com.hefesto.tcpsentinel.users.application.port.in.FindUserUseCase;
import java.util.Optional;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
class UserPersistenceAdapter implements LoadUserPort {

    private final FindUserUseCase findUserUseCase;

    @Override
    public Optional<AuthUser> loadUserByUsername(String username) {
        return findUserUseCase.findByUserName(username)
                .map(user -> new AuthUser(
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
