package com.hefesto.tcpsentinel.plcmanagement.adapter.in.web;

import com.hefesto.tcpsentinel.plcmanagement.application.port.in.DeletePlcUseCase;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/api/plcs")
@RequiredArgsConstructor
public class DeletePlcController {

    private final DeletePlcUseCase deletePlcUseCase;

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePlc(@PathVariable UUID id) {
        deletePlcUseCase.deletePlc(id);
        return ResponseEntity.noContent().build();
    }
}
