package com.hefesto.tcpsentinel.users.application.port.out;

import com.hefesto.tcpsentinel.users.domain.User;
import java.util.List;

public interface LoadUsersPort {
    List<User> loadAllUsers();
}
