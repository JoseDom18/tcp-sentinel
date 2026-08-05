package com.hefesto.tcpsentinel.auth.application.port.in;
public interface LoginUseCase {
    LoginResult login(LoginCommand command);
}
