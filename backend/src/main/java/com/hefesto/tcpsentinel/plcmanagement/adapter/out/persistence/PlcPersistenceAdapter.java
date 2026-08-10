package com.hefesto.tcpsentinel.plcmanagement.adapter.out.persistence;

import com.hefesto.tcpsentinel.plcmanagement.application.port.out.DeletePlcPort;
import com.hefesto.tcpsentinel.plcmanagement.application.port.out.ListPlcsPort;
import com.hefesto.tcpsentinel.plcmanagement.application.port.out.LoadPlcPort;
import com.hefesto.tcpsentinel.plcmanagement.application.port.out.SavePlcPort;
import com.hefesto.tcpsentinel.plcmanagement.application.port.out.UpdatePlcPort;
import com.hefesto.tcpsentinel.plcmanagement.domain.Plc;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
class PlcPersistenceAdapter implements SavePlcPort, LoadPlcPort, DeletePlcPort, ListPlcsPort, UpdatePlcPort {

    private final PlcRepository plcRepository;
    private final PlcMapper plcMapper;

    @Override
    public Plc savePlc(Plc plc) {
        PlcJpaEntity entity = plcMapper.toJpaEntity(plc);
        PlcJpaEntity saved = plcRepository.save(entity);
        return plcMapper.toDomain(saved);
    }

    @Override
    public Optional<Plc> loadPlc(UUID id) {
        return plcRepository.findById(id).map(entity -> plcMapper.toDomain(entity));
    }

    @Override
    public Optional<Plc> loadPlcByName(String name) {
        return plcRepository.findByName(name).map(entity -> plcMapper.toDomain(entity));
    }

    @Override
    public boolean existsByName(String name) {
        return plcRepository.existsByName(name);
    }

    @Override
    public void deletePlc(UUID id) {
        plcRepository.deleteById(id);
    }

    @Override
    public List<Plc> listAllPlcs() {
        return plcRepository.findAll().stream()
                .map(entity -> plcMapper.toDomain(entity))
                .collect(Collectors.toList());
    }

    @Override
    public Plc updatePlc(Plc plc) {
        PlcJpaEntity entity = plcMapper.toJpaEntity(plc);
        PlcJpaEntity updated = plcRepository.save(entity);
        return plcMapper.toDomain(updated);
    }
}
