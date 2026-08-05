package com.hefesto.tcpsentinel.auth.adapter.out.jwt;

import com.hefesto.tcpsentinel.auth.application.port.out.GenerateTokenPort;
import com.hefesto.tcpsentinel.auth.domain.AuthUser;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;

class JwtServiceAdapter implements GenerateTokenPort {

    private final SecretKey key;
    private final long expirationMs;

    JwtServiceAdapter(String secret, long expirationMs) { // 8 hours
        this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
        this.expirationMs = expirationMs;
    }

    @Override
    public String generateToken(AuthUser user) {
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + expirationMs);

        return Jwts.builder()
                .subject(user.getUserName())
                .claim("role", user.getRol().name())
                .claim("id", user.getId().toString())
                .issuedAt(now)
                .expiration(expiryDate)
                .signWith(key)
                .compact();
    }
}
