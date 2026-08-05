package com.hefesto.tcpsentinel.users.application.port.out;

import com.hefesto.tcpsentinel.users.domain.User;

public interface SaveUserPort {
    void save(User user);
}
