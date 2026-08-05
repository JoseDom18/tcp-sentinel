package com.hefesto.tcpsentinel.auth.application.port.out;
import com.hefesto.tcpsentinel.auth.domain.AuthUser;

public interface GenerateTokenPort {
    String generateToken(AuthUser user);
}
