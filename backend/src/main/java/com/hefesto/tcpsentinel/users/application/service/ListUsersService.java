package com.hefesto.tcpsentinel.users.application.service;

import com.hefesto.tcpsentinel.users.application.port.in.ListUsersQuery;
import com.hefesto.tcpsentinel.users.application.port.out.LoadUsersPort;
import com.hefesto.tcpsentinel.users.domain.User;
import java.util.List;

class ListUsersService implements ListUsersQuery {

    private final LoadUsersPort loadUsersPort;

    ListUsersService(LoadUsersPort loadUsersPort) {
        this.loadUsersPort = loadUsersPort;
    }

    @Override
    public List<User> listUsers() {
        return loadUsersPort.loadAllUsers();
    }
}
