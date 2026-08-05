package com.hefesto.tcpsentinel.users.application.port.in;

import java.util.UUID;

public interface ActivateUserUseCase {
    void activateUser(UUID id);
}
