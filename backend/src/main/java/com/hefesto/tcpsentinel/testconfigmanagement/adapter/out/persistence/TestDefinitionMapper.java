package com.hefesto.tcpsentinel.testconfigmanagement.adapter.out.persistence;

import com.hefesto.tcpsentinel.testconfigmanagement.domain.EvaluationStandard;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestCheckpoint;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinition;
import com.hefesto.tcpsentinel.testconfigmanagement.domain.TestDefinitionStatus;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

/**
 * Mapper between JPA Entities and TestDefinition Domain Models.
 */
public class TestDefinitionMapper {

    public static TestDefinition toDomain(TestDefinitionJpaEntity entity) {
        if (entity == null) {
            return null;
        }

        List<UUID> assignedPlcIds = entity.getAssignedPlcs() != null
                ? entity.getAssignedPlcs().stream()
                .map(tp -> tp.getId().getPlcId())
                .collect(Collectors.toList())
                : new ArrayList<>();

        List<TestCheckpoint> checkpoints = entity.getCheckpoints() != null
                ? entity.getCheckpoints().stream()
                .sorted(Comparator.comparingInt(cp -> cp.getSequenceOrder()))
                .map(TestDefinitionMapper::checkpointToDomain)
                .collect(Collectors.toList())
                : new ArrayList<>();

        return TestDefinition.reconstitute(
                entity.getId(),
                entity.getName(),
                entity.getDescription(),
                entity.getVersion(),
                TestDefinitionStatus.valueOf(entity.getStatus()),
                entity.getCreatedAt(),
                entity.getUpdatedAt(),
                assignedPlcIds,
                checkpoints
        );
    }

    public static TestCheckpoint checkpointToDomain(TestCheckpointJpaEntity entity) {
        if (entity == null) {
            return null;
        }
        EvaluationStandard std = entity.getStandardType() != null
                ? EvaluationStandard.reconstitute(
                EvaluationStandard.StandardType.valueOf(entity.getStandardType()),
                entity.getTargetValue1(),
                entity.getTargetValue2()
        )
                : null;

        return TestCheckpoint.reconstitute(
                entity.getId(),
                entity.getTestDefinition().getId(),
                entity.getPrompt(),
                entity.getSequenceOrder(),
                entity.isPlcRequired(),
                entity.getMappedPlcId(),
                entity.getMappedPlcVariableId(),
                std
        );
    }

    public static TestDefinitionJpaEntity toJpa(TestDefinition domain) {
        if (domain == null) {
            return null;
        }

        TestDefinitionJpaEntity entity = new TestDefinitionJpaEntity();
        entity.setId(domain.getId());
        entity.setName(domain.getName());
        entity.setDescription(domain.getDescription());
        entity.setVersion(domain.getVersion());
        entity.setStatus(domain.getStatus().name());
        entity.setCreatedAt(domain.getCreatedAt());
        entity.setUpdatedAt(domain.getUpdatedAt());

        List<TestPlcJpaEntity> plcs = new ArrayList<>();
        if (domain.getAssignedPlcIds() != null) {
            for (UUID plcId : domain.getAssignedPlcIds()) {
                TestPlcJpaEntity tp = new TestPlcJpaEntity();
                tp.setId(new TestPlcJpaEntity.TestPlcId(domain.getId(), plcId));
                tp.setTestDefinition(entity);
                plcs.add(tp);
            }
        }
        entity.setAssignedPlcs(plcs);

        List<TestCheckpointJpaEntity> checkpoints = new ArrayList<>();
        if (domain.getCheckpoints() != null) {
            for (TestCheckpoint chk : domain.getCheckpoints()) {
                TestCheckpointJpaEntity chkJpa = new TestCheckpointJpaEntity();
                chkJpa.setId(chk.getId());
                chkJpa.setTestDefinition(entity);
                chkJpa.setPrompt(chk.getPrompt());
                chkJpa.setSequenceOrder(chk.getSequenceOrder());
                chkJpa.setPlcRequired(chk.isPlcRequired());
                chkJpa.setMappedPlcId(chk.getMappedPlcId());
                chkJpa.setMappedPlcVariableId(chk.getMappedPlcVariableId());
                if (chk.getEvaluationStandard() != null) {
                    chkJpa.setStandardType(chk.getEvaluationStandard().getStandardType().name());
                    chkJpa.setTargetValue1(chk.getEvaluationStandard().getTargetValue1());
                    chkJpa.setTargetValue2(chk.getEvaluationStandard().getTargetValue2());
                }
                checkpoints.add(chkJpa);
            }
        }
        entity.setCheckpoints(checkpoints);

        return entity;
    }
}

