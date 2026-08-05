package com.hefesto.tcpsentinel.users.application.port.in;

import com.hefesto.tcpsentinel.users.domain.User;
import java.util.Optional;

public interface FindUserUseCase {
    Optional<User> findByUserName(String username);
}
