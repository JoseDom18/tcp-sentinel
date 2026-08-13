package com.hefesto.tcpsentinel.testexecutionmanagement.adapter.out.persistence;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface TestExecutionSpringDataRepository extends JpaRepository<TestExecutionJpaEntity, UUID> {

    @Query("SELECT e FROM TestExecutionJpaEntity e WHERE e.isArchived = false ORDER BY e.executionDate DESC")
    List<TestExecutionJpaEntity> findAllActive();

    @Query("SELECT e FROM TestExecutionJpaEntity e ORDER BY e.executionDate DESC")
    List<TestExecutionJpaEntity> findAllWithArchived();
}
