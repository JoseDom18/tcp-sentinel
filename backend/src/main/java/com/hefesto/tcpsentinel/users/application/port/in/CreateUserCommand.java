package com.hefesto.tcpsentinel.users.application.port.in;

public record CreateUserCommand(
    String userName,
    String role
) {
}
