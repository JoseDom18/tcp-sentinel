package com.hefesto.tcpsentinel.auth.application.port.in;
public interface LoginUseCase {
    String login(LoginCommand command);
}
