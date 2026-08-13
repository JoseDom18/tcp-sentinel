package com.hefesto.tcpsentinel.auth.application.port.in;

import java.util.UUID;

public record LoginResult(String token, UUID userId, String username, String fullName, String role) {}

