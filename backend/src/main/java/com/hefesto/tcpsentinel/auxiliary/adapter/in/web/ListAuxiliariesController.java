package com.hefesto.tcpsentinel.auxiliary.adapter.in.web;

import com.hefesto.tcpsentinel.auxiliary.application.port.in.ListAuxiliariesQuery;
import com.hefesto.tcpsentinel.auxiliary.application.port.in.ListAuxiliariesUseCase;
import com.hefesto.tcpsentinel.auxiliary.domain.Auxiliary;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/auxiliary")
@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class ListAuxiliariesController {

    private final ListAuxiliariesUseCase listAuxiliariesUseCase;

    @GetMapping
    public ResponseEntity<List<ListAuxiliaryResponse>> listAuxiliaries() {
        ListAuxiliariesQuery query = new ListAuxiliariesQuery();
        List<ListAuxiliaryResponse> responses = listAuxiliariesUseCase.listAuxiliaries(query).stream()
                .map(ListAuxiliaryResponse::fromDomain)
                .collect(Collectors.toList());
        return ResponseEntity.ok(responses);
    }

    public record ListAuxiliaryResponse(
            UUID id,
            String fullName,
            boolean isActive,
            Instant createdAt,
            Instant modifiedAt
    ) {
        public static ListAuxiliaryResponse fromDomain(Auxiliary auxiliary) {
            return new ListAuxiliaryResponse(
                    auxiliary.getId(),
                    auxiliary.getFullName(),
                    auxiliary.isActive(),
                    auxiliary.getCreatedAt(),
                    auxiliary.getModifiedAt()
            );
        }
    }
}
