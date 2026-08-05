package com.hefesto.tcpsentinel.users.adapter.in.web;

import com.hefesto.tcpsentinel.users.application.port.in.ActivateUserUseCase;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/api/users")
class ActivateUserController {

    private final ActivateUserUseCase activateUserUseCase;

    ActivateUserController(ActivateUserUseCase activateUserUseCase) {
        this.activateUserUseCase = activateUserUseCase;
    }

    @PatchMapping("/{id}/activate")
    ResponseEntity<Void> activateUser(@PathVariable UUID id) {
        activateUserUseCase.activateUser(id);
        return ResponseEntity.noContent().build();
    }
}
