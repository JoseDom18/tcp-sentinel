package com.hefesto.tcpsentinel.auth.application.port.out;
import com.hefesto.tcpsentinel.auth.domain.AuthUser;
import java.util.Optional;

public interface LoadUserPort {
    Optional<AuthUser> loadUserByUsername(String username);
}
