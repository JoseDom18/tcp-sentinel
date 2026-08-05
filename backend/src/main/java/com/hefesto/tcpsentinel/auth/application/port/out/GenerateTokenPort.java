package com.hefesto.tcpsentinel.auth.application.port.out;
import com.hefesto.tcpsentinel.auth.domain.User;

public interface GenerateTokenPort {
    String generateToken(User user);
}
