package com.hefesto.tcpsentinel.users.domain;

import java.util.UUID;

public class User {
    private final UUID id;
    private final String name;
    private final String lastName;
    private final String userName;
    private final String password;
    private final String role;
    private final boolean isActive;

    public User(UUID id, String name, String lastName, String userName, String password, String role, boolean isActive) {
        this.id = id;
        this.name = name;
        this.lastName = lastName;
        this.userName = userName;
        this.password = password;
        this.role = role;
        this.isActive = isActive;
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
            false // Starts inactive
        );
    }

    public UUID getId() { return id; }
    public String getName() { return name; }
    public String getLastName() { return lastName; }
    public String getUserName() { return userName; }
    public String getPassword() { return password; }
    public String getRole() { return role; }
    public boolean isActive() { return isActive; }

    public User claimAccount(String name, String lastName, String encodedPassword) {
        if (this.isActive) {
            throw new IllegalStateException("Account is already claimed");
        }
        return new User(this.id, name, lastName, this.userName, encodedPassword, this.role, true);
    }
}
