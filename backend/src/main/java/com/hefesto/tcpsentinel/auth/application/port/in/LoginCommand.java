package com.hefesto.tcpsentinel.auth.application.port.in;
public record LoginCommand(String username, String password) {
    public LoginCommand {
        if (username == null || username.isBlank()) {
            throw new IllegalArgumentException("Username is required");
        }
        if (password == null || password.isBlank()) {
            throw new IllegalArgumentException("Password is required");
        }
    }
}
