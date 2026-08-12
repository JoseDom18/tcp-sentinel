package com.hefesto.tcpsentinel.testconfigmanagement.adapter.out.persistence;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.UUID;

/**
 * Spring Data JPA Repository for TestDefinitionJpaEntity.
 */
public interface TestDefinitionSpringDataRepository extends JpaRepository<TestDefinitionJpaEntity, UUID> {

    List<TestDefinitionJpaEntity> findByNameContainingIgnoreCase(String name);

    @Query("SELECT CASE WHEN COUNT(tp) > 0 THEN true ELSE false END FROM TestPlcJpaEntity tp WHERE tp.id.plcId = :plcId")
    boolean existsByPlcId(@Param("plcId") UUID plcId);
}
