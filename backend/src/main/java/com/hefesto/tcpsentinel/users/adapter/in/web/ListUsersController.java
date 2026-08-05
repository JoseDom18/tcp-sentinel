package com.hefesto.tcpsentinel.users.adapter.in.web;

import com.hefesto.tcpsentinel.users.application.port.in.ListUsersQuery;
import com.hefesto.tcpsentinel.users.domain.User;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;
import java.util.stream.Collectors;
import java.util.UUID;
import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/users")
class ListUsersController {

    private final ListUsersQuery listUsersQuery;

    ListUsersController(ListUsersQuery listUsersQuery) {
        this.listUsersQuery = listUsersQuery;
    }

    @GetMapping
    ResponseEntity<List<UserResponse>> listUsers() {
        List<UserResponse> responses = listUsersQuery.listUsers().stream()
                .map(u -> new UserResponse(u.getId(), u.getUserName(), u.getName(), u.getLastName(), u.getRole(), u.isActive(), u.getCreateAt(), u.getModifiedAt()))
                .collect(Collectors.toList());
        return ResponseEntity.ok(responses);
    }

    public record UserResponse(UUID id, String userName, String name, String lastName, String role, boolean isActive, LocalDateTime createdAt, LocalDateTime modifiedAt) {}
}
