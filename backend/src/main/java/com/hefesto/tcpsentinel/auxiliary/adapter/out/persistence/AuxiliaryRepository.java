package com.hefesto.tcpsentinel.auxiliary.adapter.out.persistence;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

/**
 * Spring Data JPA Repository for Auxiliary entities.
 */
@Repository
public interface AuxiliaryRepository extends JpaRepository<AuxiliaryJpaEntity, UUID> {
    boolean existsByFullName(String fullName);
    boolean existsByFullNameAndIdNot(String fullName, UUID id);
}
