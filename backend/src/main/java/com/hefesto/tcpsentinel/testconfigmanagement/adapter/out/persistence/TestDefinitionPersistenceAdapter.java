package com.hefesto.tcpsentinel.testconfigmanagement.adapter.out.persistence;

import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.CheckPlcAssignedToTestPort;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.CheckTestExecutionHistoryPort;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.DeleteTestDefinitionPort;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.LoadAllTestDefinitionsPort;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.LoadTestDefinitionPort;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.SaveTestDefinitionPort;
import com.hefesto.tcpsentinel.testconfigmanagement.application.port.out.UpdateTestDefinitionStatePort;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinition;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinitionStatus;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;

import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestCheckpoint;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

/**
 * Persistence adapter implementing all outbound ports for TestDefinition management.
 */
@RequiredArgsConstructor(access = AccessLevel.PACKAGE)
public class TestDefinitionPersistenceAdapter implements
        SaveTestDefinitionPort,
        LoadTestDefinitionPort,
        LoadAllTestDefinitionsPort,
        DeleteTestDefinitionPort,
        UpdateTestDefinitionStatePort,
        CheckTestExecutionHistoryPort,
        CheckPlcAssignedToTestPort {

    private final TestDefinitionSpringDataRepository repository;

    @Override
    public TestDefinition save(TestDefinition testDefinition) {
        Optional<TestDefinitionJpaEntity> existingOpt = repository.findById(testDefinition.getId());
        TestDefinitionJpaEntity entity;

        if (existingOpt.isPresent()) {
            entity = existingOpt.get();
            entity.setName(testDefinition.getName());
            entity.setDescription(testDefinition.getDescription());
            entity.setVersion(testDefinition.getVersion());
            entity.setStatus(testDefinition.getStatus().name());
            entity.setUpdatedAt(testDefinition.getUpdatedAt());

            // Update assigned PLCs in-place
            entity.getAssignedPlcs().clear();
            if (testDefinition.getAssignedPlcIds() != null) {
                for (UUID plcId : testDefinition.getAssignedPlcIds()) {
                    TestPlcJpaEntity tp = new TestPlcJpaEntity();
                    tp.setId(new TestPlcJpaEntity.TestPlcId(testDefinition.getId(), plcId));
                    tp.setTestDefinition(entity);
                    entity.getAssignedPlcs().add(tp);
                }
            }

            // Map existing checkpoints by ID for in-place updates
            Map<UUID, TestCheckpointJpaEntity> existingChks = entity.getCheckpoints().stream()
                    .collect(Collectors.toMap(TestCheckpointJpaEntity::getId, c -> c));

            List<TestCheckpointJpaEntity> updatedChks = new ArrayList<>();
            if (testDefinition.getCheckpoints() != null) {
                for (TestCheckpoint domainChk : testDefinition.getCheckpoints()) {
                    TestCheckpointJpaEntity chkJpa;
                    if (domainChk.getId() != null && existingChks.containsKey(domainChk.getId())) {
                        chkJpa = existingChks.get(domainChk.getId());
                    } else {
                        chkJpa = new TestCheckpointJpaEntity();
                        chkJpa.setId(domainChk.getId() != null ? domainChk.getId() : UUID.randomUUID());
                        chkJpa.setTestDefinition(entity);
                    }
                    chkJpa.setPrompt(domainChk.getPrompt());
                    chkJpa.setSequenceOrder(domainChk.getSequenceOrder());
                    chkJpa.setPlcRequired(domainChk.isPlcRequired());
                    chkJpa.setMappedPlcId(domainChk.getMappedPlcId());
                    chkJpa.setMappedPlcVariableId(domainChk.getMappedPlcVariableId());
                    if (domainChk.getEvaluationStandard() != null) {
                        chkJpa.setStandardType(domainChk.getEvaluationStandard().getStandardType().name());
                        chkJpa.setTargetValue1(domainChk.getEvaluationStandard().getTargetValue1());
                        chkJpa.setTargetValue2(domainChk.getEvaluationStandard().getTargetValue2());
                    } else {
                        chkJpa.setStandardType(null);
                        chkJpa.setTargetValue1(null);
                        chkJpa.setTargetValue2(null);
                    }
                    updatedChks.add(chkJpa);
                }
            }

            entity.getCheckpoints().clear();
            entity.getCheckpoints().addAll(updatedChks);
        } else {
            entity = TestDefinitionMapper.toJpa(testDefinition);
        }

        TestDefinitionJpaEntity savedEntity = repository.save(entity);
        return TestDefinitionMapper.toDomain(savedEntity);
    }

    @Override
    public Optional<TestDefinition> loadById(UUID id) {
        return repository.findById(id).map(TestDefinitionMapper::toDomain);
    }

    @Override
    public List<TestDefinition> loadAll(String search) {
        List<TestDefinitionJpaEntity> entities;
        if (search != null && !search.isBlank()) {
            entities = repository.findByNameContainingIgnoreCase(search.trim());
        } else {
            entities = repository.findAll();
        }
        return entities.stream()
                .map(TestDefinitionMapper::toDomain)
                .collect(Collectors.toList());
    }

    @Override
    public void deleteById(UUID id) {
        repository.deleteById(id);
    }

    @Override
    public void updateStatus(UUID id, TestDefinitionStatus status) {
        repository.findById(id).ifPresent(entity -> {
            entity.setStatus(status.name());
            repository.save(entity);
        });
    }

    @Override
    public boolean hasExecutionHistory(UUID testDefinitionId) {
        // Stub for execution history check; in the future when operator execution module exists,
        // this checks operator execution tables. Currently returns false for draft definitions.
        return false;
    }

    @Override
    public boolean isPlcAssignedToTest(UUID plcId) {
        return repository.existsByPlcId(plcId);
    }
}
