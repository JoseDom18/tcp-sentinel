package com.hefesto.tcpsentinel.users.application.port.in;

import java.util.UUID;

public record UpdateUserCommand(
    UUID id,
    String name,
    String lastName,
    String role,
    boolean isActive
) {
}
