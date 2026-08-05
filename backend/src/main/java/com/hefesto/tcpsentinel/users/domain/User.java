package com.hefesto.tcpsentinel.users.domain;

import java.time.LocalDateTime;
import java.util.UUID;

public class User {
    private final UUID id;
    private final String name;
    private final String lastName;
    private final String userName;
    private final String password;
    private final String role;
    private final boolean isActive;
    private final LocalDateTime createAt;
    private final LocalDateTime modifiedAt;

    public User(UUID id, String name, String lastName, String userName, String password, String role, boolean isActive, LocalDateTime createAt, LocalDateTime modifiedAt) {
        this.id = id;
        this.name = name;
        this.lastName = lastName;
        this.userName = userName;
        this.password = password;
        this.role = role;
        this.isActive = isActive;
        this.createAt = createAt;
        this.modifiedAt = modifiedAt;
    }

    public static User createPreliminary(String userName, String role) {
        // Placeholders for initial creation
        return new User(
            UUID.randomUUID(),
            "Por definir",
            "Por definir",
            userName,
            UUID.randomUUID().toString(), // Random unused password
            role,
            false, // Starts inactive
            LocalDateTime.now(),
            LocalDateTime.now()
        );
    }

    public UUID getId() { return id; }
    public String getName() { return name; }
    public String getLastName() { return lastName; }
    public String getUserName() { return userName; }
    public String getPassword() { return password; }
    public String getRole() { return role; }
    public boolean isActive() { return isActive; }
    public LocalDateTime getCreateAt() { return createAt; }
    public LocalDateTime getModifiedAt() { return modifiedAt; }

    public User claimAccount(String name, String lastName, String encodedPassword) {
        if (this.isActive) {
            throw new IllegalStateException("Account is already claimed");
        }
        return new User(this.id, name, lastName, this.userName, encodedPassword, this.role, true, this.createAt, LocalDateTime.now());
    }

    public User activate() {
        return new User(this.id, this.name, this.lastName, this.userName, this.password, this.role, true, this.createAt, LocalDateTime.now());
    }
}
