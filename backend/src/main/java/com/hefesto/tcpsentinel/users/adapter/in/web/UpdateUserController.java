package com.hefesto.tcpsentinel.users.adapter.in.web;

import com.hefesto.tcpsentinel.users.application.port.in.UpdateUserCommand;
import com.hefesto.tcpsentinel.users.application.port.in.UpdateUserUseCase;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.UUID;

@RestController
@RequestMapping("/api/users")
class UpdateUserController {

    private final UpdateUserUseCase updateUserUseCase;

    UpdateUserController(UpdateUserUseCase updateUserUseCase) {
        this.updateUserUseCase = updateUserUseCase;
    }

    @PutMapping("/{id}")
    ResponseEntity<Void> updateUser(@PathVariable UUID id, @RequestBody UpdateUserRequest request) {
        UpdateUserCommand command = new UpdateUserCommand(id, request.name(), request.lastName(), request.role(), request.isActive());
        updateUserUseCase.updateUser(command);
        return ResponseEntity.noContent().build();
    }

    public record UpdateUserRequest(String name, String lastName, String role, boolean isActive) {}
}
