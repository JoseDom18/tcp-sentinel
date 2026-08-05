package com.hefesto.tcpsentinel.users.application.port.out;

import com.hefesto.tcpsentinel.users.domain.User;

public interface UpdateUserPort {
    void update(User user);
}
