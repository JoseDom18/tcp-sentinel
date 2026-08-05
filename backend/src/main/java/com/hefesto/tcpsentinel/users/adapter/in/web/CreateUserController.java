package com.hefesto.tcpsentinel.users.adapter.in.web;

import com.hefesto.tcpsentinel.users.application.port.in.CreateUserCommand;
import com.hefesto.tcpsentinel.users.application.port.in.CreateUserUseCase;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
class CreateUserController {

    private final CreateUserUseCase createUserUseCase;

    CreateUserController(CreateUserUseCase createUserUseCase) {
        this.createUserUseCase = createUserUseCase;
    }

    @PostMapping
    ResponseEntity<CreateUserResponse> createUser(@RequestBody CreateUserRequest request) {
        CreateUserCommand command = new CreateUserCommand(request.userName(), request.role());
        createUserUseCase.createUser(command);
        return ResponseEntity.status(HttpStatus.CREATED).body(new CreateUserResponse("User created successfully."));
    }

    public record CreateUserRequest(String userName, String role) {}
    public record CreateUserResponse(String message) {}
}
