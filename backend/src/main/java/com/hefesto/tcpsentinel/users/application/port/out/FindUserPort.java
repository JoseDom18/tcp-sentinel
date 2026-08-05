package com.hefesto.tcpsentinel.users.application.port.out;

import com.hefesto.tcpsentinel.users.domain.User;
import java.util.Optional;
import java.util.UUID;

public interface FindUserPort {
    Optional<User> findByUserName(String userName);
    Optional<User> findById(UUID id);
}
