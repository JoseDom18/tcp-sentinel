package com.hefesto.tcpsentinel.auth.adapter.out.persistence;

import com.hefesto.tcpsentinel.auth.application.port.out.LoadUserPort;
import com.hefesto.tcpsentinel.auth.domain.User;

import java.util.Optional;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
class UserPersistenceAdapter implements LoadUserPort {

    private final UserRepository userRepository;

    @Override
    public Optional<User> loadUserByUsername(String username) {
        return userRepository.findByUserName(username)
                .map(entity -> new User(
                        entity.getId(),
                        entity.getName(),
                        entity.getLastName(),
                        entity.getUserName(),
                        entity.getPassword(),
                        entity.getRol(),
                        entity.isActive(),
                        entity.getCreateAt(),
                        entity.getModifiedAt()
                ));
    }
}
