package com.hefesto.tcpsentinel.users.application.port.in;

public record AccountClaimCommand(
    String userName,
    String name,
    String lastName,
    String password
) {
}
