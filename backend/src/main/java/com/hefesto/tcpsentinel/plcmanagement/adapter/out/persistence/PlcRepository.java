package com.hefesto.tcpsentinel.plcmanagement.adapter.out.persistence;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface PlcRepository extends JpaRepository<PlcJpaEntity, UUID> {
    Optional<PlcJpaEntity> findByName(String name);
    boolean existsByName(String name);
}
