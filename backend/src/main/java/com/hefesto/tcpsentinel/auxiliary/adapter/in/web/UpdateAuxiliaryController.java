package com.hefesto.tcpsentinel.auxiliary.adapter.in.web;

import com.hefesto.tcpsentinel.auxiliary.application.port.in.UpdateAuxiliaryCommand;
import com.hefesto.tcpsentinel.auxiliary.application.port.in.UpdateAuxiliaryUseCase;
import com.hefesto.tcpsentinel.auxiliary.domain.Auxiliary;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.UUID;

@RestController
@RequestMapping("/api/auxiliary")
@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class UpdateAuxiliaryController {

    private final UpdateAuxiliaryUseCase updateAuxiliaryUseCase;

    @PutMapping("/{id}")
    public ResponseEntity<UpdateAuxiliaryResponse> updateAuxiliary(
            @PathVariable UUID id,
            @RequestBody UpdateAuxiliaryRequest request) {
        
        UpdateAuxiliaryCommand command = new UpdateAuxiliaryCommand(
                id,
                request.fullName(),
                request.isActive()
        );
        
        Auxiliary updated = updateAuxiliaryUseCase.updateAuxiliary(command);
        return ResponseEntity.ok(UpdateAuxiliaryResponse.fromDomain(updated));
    }

    public record UpdateAuxiliaryRequest(String fullName, boolean isActive) {}

    public record UpdateAuxiliaryResponse(
            UUID id,
            String fullName,
            boolean isActive,
            Instant createdAt,
            Instant modifiedAt
    ) {
        public static UpdateAuxiliaryResponse fromDomain(Auxiliary auxiliary) {
            return new UpdateAuxiliaryResponse(
                    auxiliary.getId(),
                    auxiliary.getFullName(),
                    auxiliary.isActive(),
                    auxiliary.getCreatedAt(),
                    auxiliary.getModifiedAt()
            );
        }
    }
}
