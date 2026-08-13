package com.hefesto.tcpsentinel.auth.application.service;

import com.hefesto.tcpsentinel.auth.application.port.in.LoginCommand;
import com.hefesto.tcpsentinel.auth.application.port.in.LoginUseCase;
import com.hefesto.tcpsentinel.auth.application.port.out.GenerateTokenPort;
import com.hefesto.tcpsentinel.auth.application.port.out.LoadUserPort;
import com.hefesto.tcpsentinel.auth.application.port.in.LoginResult;

import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.crypto.password.PasswordEncoder;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
class LoginService implements LoginUseCase {
    private final LoadUserPort loadUserPort;
    private final GenerateTokenPort generateTokenPort;
    private final PasswordEncoder passwordEncoder;


    @Override
    public LoginResult login(LoginCommand command) {
        var user = loadUserPort.loadUserByUsername(command.username())
            .orElseThrow(() -> new BadCredentialsException("Credenciales inválidas"));
            
        if (!passwordEncoder.matches(command.password(), user.getPassword())) {
            throw new BadCredentialsException("Credenciales inválidas");
        }
        
        if (!user.isActive()) {
            throw new DisabledException("Usuario inactivo");
        }
        
        return new LoginResult(
            generateTokenPort.generateToken(user),
            user.getId(),
            user.getUserName(),
            user.getFullName(),
            user.getRol().name()
        );
    }
}

