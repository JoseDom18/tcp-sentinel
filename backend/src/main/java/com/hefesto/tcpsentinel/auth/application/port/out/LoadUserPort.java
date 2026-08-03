package com.hefesto.tcpsentinel.auth.application.port.out;
import com.hefesto.tcpsentinel.auth.domain.User;
import java.util.Optional;
public interface LoadUserPort {
    Optional<User> loadUserByUsername(String username);
}
