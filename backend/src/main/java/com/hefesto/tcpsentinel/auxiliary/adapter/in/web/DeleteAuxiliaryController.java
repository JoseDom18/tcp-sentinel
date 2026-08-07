package com.hefesto.tcpsentinel.auxiliary.adapter.in.web;

import com.hefesto.tcpsentinel.auxiliary.application.port.in.DeleteAuxiliaryCommand;
import com.hefesto.tcpsentinel.auxiliary.application.port.in.DeleteAuxiliaryUseCase;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/auxiliary")
@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class DeleteAuxiliaryController {

    private final DeleteAuxiliaryUseCase deleteAuxiliaryUseCase;

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAuxiliary(@PathVariable UUID id) {
        DeleteAuxiliaryCommand command = new DeleteAuxiliaryCommand(id);
        deleteAuxiliaryUseCase.deleteAuxiliary(command);
        return ResponseEntity.noContent().build();
    }
}
