package com.hefesto.tcpsentinel.users.application.port.in;

import com.hefesto.tcpsentinel.users.domain.User;
import java.util.List;

public interface ListUsersQuery {
    List<User> listUsers();
}
