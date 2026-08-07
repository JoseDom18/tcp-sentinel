package com.hefesto.tcpsentinel.auxiliary.adapter.in.web;

import com.hefesto.tcpsentinel.auxiliary.application.port.in.CreateAuxiliaryCommand;
import com.hefesto.tcpsentinel.auxiliary.application.port.in.CreateAuxiliaryUseCase;
import com.hefesto.tcpsentinel.auxiliary.domain.Auxiliary;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;
import java.util.UUID;

@RestController
@RequestMapping("/api/auxiliary")
@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class CreateAuxiliaryController {

    private final CreateAuxiliaryUseCase createAuxiliaryUseCase;

    @PostMapping
    public ResponseEntity<CreateAuxiliaryResponse> createAuxiliary(@RequestBody CreateAuxiliaryRequest request) {
        CreateAuxiliaryCommand command = new CreateAuxiliaryCommand(request.fullName());
        Auxiliary auxiliary = createAuxiliaryUseCase.createAuxiliary(command);
        return ResponseEntity.status(HttpStatus.CREATED).body(CreateAuxiliaryResponse.fromDomain(auxiliary));
    }

    public record CreateAuxiliaryRequest(String fullName) {}

    public record CreateAuxiliaryResponse(
            UUID id,
            String fullName,
            boolean isActive,
            Instant createdAt,
            Instant modifiedAt
    ) {
        public static CreateAuxiliaryResponse fromDomain(Auxiliary auxiliary) {
            return new CreateAuxiliaryResponse(
                    auxiliary.getId(),
                    auxiliary.getFullName(),
                    auxiliary.isActive(),
                    auxiliary.getCreatedAt(),
                    auxiliary.getModifiedAt()
            );
        }
    }
}
