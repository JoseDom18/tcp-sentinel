package com.hefesto.tcpsentinel.auth.domain;

import java.time.LocalDateTime;
import java.util.UUID;

import lombok.Getter;

@Getter
public class AuthUser {
    private final UUID id;
    private final String name;
    private final String lastName;
    private final String userName;
    private final String password;
    private final Role rol;
    private final boolean isActive;
    private final LocalDateTime createAt;
    private final LocalDateTime modifiedAt;

    public AuthUser(UUID id, String name, String lastName, String userName, String password, Role rol, boolean isActive, LocalDateTime createAt, LocalDateTime modifiedAt) {
        if (userName == null || userName.isBlank() || userName.length() > 50) {
            throw new IllegalArgumentException("Invalid username");
        }
        if (rol == null) {
            throw new IllegalArgumentException("Role cannot be null");
        }
        this.id = id;
        this.name = name;
        this.lastName = lastName;
        this.userName = userName;
        this.password = password;
        this.rol = rol;
        this.isActive = isActive;
        this.createAt = createAt;
        this.modifiedAt = modifiedAt;
    }

    public String getFullName() {
        if (name == null || name.isBlank()) {
            return userName;
        }
        if (lastName == null || lastName.isBlank()) {
            return name.trim();
        }
        return (name.trim() + " " + lastName.trim()).trim();
    }
}

