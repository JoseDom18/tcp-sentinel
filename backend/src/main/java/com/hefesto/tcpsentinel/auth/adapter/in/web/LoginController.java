package com.hefesto.tcpsentinel.auth.adapter.in.web;

import com.hefesto.tcpsentinel.auth.application.port.in.LoginUseCase;
import com.hefesto.tcpsentinel.auth.application.port.in.LoginCommand;
import com.hefesto.tcpsentinel.auth.application.port.in.LoginResult;
import com.hefesto.tcpsentinel.auth.application.port.out.LoadUserPort;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;

import java.util.UUID;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class LoginController {

    private final LoginUseCase loginUseCase;
    private final LoadUserPort loadUserPort;
    
    private final int jwtExpirationSeconds = 28800; // 8 hours

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest request) {
        LoginResult result = loginUseCase.login(new LoginCommand(request.username(), request.password()));
        
        ResponseCookie cookie = ResponseCookie.from("jwt", result.token())
                .httpOnly(true)
                .secure(false) // Change to true in production with HTTPS
                .path("/")
                .maxAge(jwtExpirationSeconds)
                .build();
                
        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body(new LoginResponse(result.userId(), result.username(), result.fullName(), result.role()));
    }

    @GetMapping("/me")
    public ResponseEntity<LoginResponse> me(Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        return loadUserPort.loadUserByUsername(authentication.getName())
                .map(user -> ResponseEntity.ok(new LoginResponse(user.getId(), user.getUserName(), user.getFullName(), user.getRol().name())))
                .orElseGet(() -> ResponseEntity.status(HttpStatus.UNAUTHORIZED).build());
    }

    
    public record LoginRequest(
        @NotBlank(message = "El nombre de usuario es requerido") String username,
        @NotBlank(message = "La contraseña es requerida") String password
    ) {}
    
    public record LoginResponse(UUID id, String username, String fullName, String role) {}
}

