package com.hefesto.tcpsentinel.auxiliary.adapter.out.persistence;

import com.hefesto.tcpsentinel.auxiliary.application.port.out.CheckAuxiliaryNameUniquePort;
import com.hefesto.tcpsentinel.auxiliary.application.port.out.CheckAuxiliaryNameUniqueForUpdatePort;
import com.hefesto.tcpsentinel.auxiliary.application.port.out.LoadAuxiliariesPort;
import com.hefesto.tcpsentinel.auxiliary.application.port.out.LoadAuxiliaryPort;
import com.hefesto.tcpsentinel.auxiliary.application.port.out.SaveAuxiliaryPort;
import com.hefesto.tcpsentinel.auxiliary.domain.Auxiliary;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Persistence adapter for Auxiliary.
 * Maps between the domain entity and the JPA entity.
 */
@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class AuxiliaryPersistenceAdapter implements SaveAuxiliaryPort, LoadAuxiliariesPort, CheckAuxiliaryNameUniquePort, LoadAuxiliaryPort, CheckAuxiliaryNameUniqueForUpdatePort {

    private final AuxiliaryRepository repository;

    @Override
    public void saveAuxiliary(Auxiliary auxiliary) {
        AuxiliaryJpaEntity entity = new AuxiliaryJpaEntity(
                auxiliary.getId(),
                auxiliary.getFullName(),
                auxiliary.isActive(),
                auxiliary.getCreatedAt(),
                auxiliary.getModifiedAt()
        );
        repository.save(entity);
    }

    @Override
    public List<Auxiliary> loadAllAuxiliaries() {
        return repository.findAll().stream()
                .map(entity -> Auxiliary.reconstitute(
                        entity.getId(),
                        entity.getFullName(),
                        entity.isActive(),
                        entity.getCreatedAt(),
                        entity.getModifiedAt()
                ))
                .collect(Collectors.toList());
    }

    @Override
    public boolean isNameUnique(String fullName) {
        return !repository.existsByFullName(fullName);
    }

    @Override
    public java.util.Optional<Auxiliary> loadAuxiliary(java.util.UUID id) {
        return repository.findById(id).map(entity -> Auxiliary.reconstitute(
                entity.getId(),
                entity.getFullName(),
                entity.isActive(),
                entity.getCreatedAt(),
                entity.getModifiedAt()
        ));
    }

    @Override
    public boolean isNameUniqueForUpdate(String fullName, java.util.UUID currentId) {
        return !repository.existsByFullNameAndIdNot(fullName, currentId);
    }
}
