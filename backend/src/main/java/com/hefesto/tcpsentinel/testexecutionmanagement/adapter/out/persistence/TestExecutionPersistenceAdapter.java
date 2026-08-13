package com.hefesto.tcpsentinel.testexecutionmanagement.adapter.out.persistence;

import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.LoadTestExecutionPort;
import com.hefesto.tcpsentinel.testexecutionmanagement.application.port.out.SaveTestExecutionPort;
import com.hefesto.tcpsentinel.testexecutionmanagement.domain.ExecutionCheckpointResult;
import com.hefesto.tcpsentinel.testexecutionmanagement.domain.ExecutionStatus;
import com.hefesto.tcpsentinel.testexecutionmanagement.domain.TestExecution;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@RequiredArgsConstructor(access = AccessLevel.PUBLIC)
public class TestExecutionPersistenceAdapter implements LoadTestExecutionPort, SaveTestExecutionPort {


    private final TestExecutionSpringDataRepository repository;

    @Override
    public Optional<TestExecution> loadById(UUID id) {
        if (id == null) {
            return Optional.empty();
        }
        return repository.findById(id).map(this::toDomain);
    }

    @Override
    public List<TestExecution> loadAll(boolean includeArchived) {
        List<TestExecutionJpaEntity> entities = includeArchived ? repository.findAllWithArchived() : repository.findAllActive();
        return entities.stream().map(this::toDomain).collect(Collectors.toList());
    }

    @Override
    public TestExecution save(TestExecution testExecution) {
        if (testExecution == null) {
            return null;
        }
        TestExecutionJpaEntity entity = toJpa(testExecution);
        TestExecutionJpaEntity saved = repository.save(entity);
        return toDomain(saved);
    }

    private TestExecution toDomain(TestExecutionJpaEntity entity) {
        if (entity == null) {
            return null;
        }

        List<TestExecution.AuxiliaryInfo> auxes = entity.getAuxiliaries() != null
                ? entity.getAuxiliaries().stream()
                .map(a -> new TestExecution.AuxiliaryInfo(a.getId().getAuxiliaryId(), a.getAuxiliaryName()))
                .collect(Collectors.toList())
                : new ArrayList<>();

        List<ExecutionCheckpointResult> chks = entity.getCheckpointResults() != null
                ? entity.getCheckpointResults().stream()
                .sorted(Comparator.comparingInt(ExecutionCheckpointResultJpaEntity::getSequenceOrder))
                .map(c -> ExecutionCheckpointResult.reconstitute(
                        c.getId(),
                        c.getTestExecution().getId(),
                        c.getSequenceOrder(),
                        c.getCheckpointId(),
                        c.getCheckpointPrompt(),
                        c.isPlcRequired(),
                        c.getMappedPlcId(),
                        c.getPlcName(),
                        c.getVariableAddress(),
                        ExecutionCheckpointResult.ResultStatus.valueOf(c.getResultStatus()),
                        c.getUserComment(),
                        c.getMeasuredValue(),
                        c.getTargetStandardType(),
                        c.getTargetValue1(),
                        c.getTargetValue2(),
                        c.getReadTimestamp(),
                        c.getRetryCount()
                ))
                .collect(Collectors.toList())
                : new ArrayList<>();

        TestExecution.OverallResult result = entity.getOverallResult() != null ? TestExecution.OverallResult.valueOf(entity.getOverallResult()) : null;

        return TestExecution.reconstitute(
                entity.getId(),
                entity.getTestDefinitionId(),
                entity.getTestDefinitionVersion(),
                ExecutionStatus.valueOf(entity.getStatus()),
                result,
                entity.getExecutionDate(),
                entity.getOperatorId(),
                entity.getOperatorName(),
                entity.getTotalCheckpoints(),
                entity.getPassedCount(),
                entity.getFailedCount(),
                entity.getSkippedCount(),
                entity.getExecutionDurationSeconds(),
                entity.getConfigSnapshot(),
                entity.isArchived(),
                entity.getArchivedAt(),
                entity.getStartedAt(),
                entity.getCompletedAt(),
                auxes,
                chks
        );
    }

    private TestExecutionJpaEntity toJpa(TestExecution domain) {
        if (domain == null) {
            return null;
        }

        TestExecutionJpaEntity entity = new TestExecutionJpaEntity();
        entity.setId(domain.getId());
        entity.setTestDefinitionId(domain.getTestDefinitionId());
        entity.setTestDefinitionVersion(domain.getTestDefinitionVersion());
        entity.setStatus(domain.getStatus().name());
        entity.setOverallResult(domain.getOverallResult() != null ? domain.getOverallResult().name() : null);
        entity.setExecutionDate(domain.getExecutionDate());
        entity.setOperatorId(domain.getOperatorId());
        entity.setOperatorName(domain.getOperatorName());
        entity.setTotalCheckpoints(domain.getTotalCheckpoints());
        entity.setPassedCount(domain.getPassedCount());
        entity.setFailedCount(domain.getFailedCount());
        entity.setSkippedCount(domain.getSkippedCount());
        entity.setExecutionDurationSeconds(domain.getExecutionDurationSeconds());
        entity.setConfigSnapshot(domain.getConfigSnapshot());
        entity.setArchived(domain.isArchived());
        entity.setArchivedAt(domain.getArchivedAt());
        entity.setStartedAt(domain.getStartedAt());
        entity.setCompletedAt(domain.getCompletedAt());

        List<TestExecutionAuxiliaryJpaEntity> auxList = new ArrayList<>();
        if (domain.getAuxiliaries() != null) {
            for (TestExecution.AuxiliaryInfo aux : domain.getAuxiliaries()) {
                TestExecutionAuxiliaryJpaEntity auxJpa = new TestExecutionAuxiliaryJpaEntity();
                auxJpa.setId(new TestExecutionAuxiliaryJpaEntity.TestExecutionAuxiliaryId(domain.getId(), aux.getAuxiliaryId()));
                auxJpa.setTestExecution(entity);
                auxJpa.setAuxiliaryName(aux.getAuxiliaryName());
                auxList.add(auxJpa);
            }
        }
        entity.setAuxiliaries(auxList);

        List<ExecutionCheckpointResultJpaEntity> chkList = new ArrayList<>();
        if (domain.getCheckpointResults() != null) {
            for (ExecutionCheckpointResult chk : domain.getCheckpointResults()) {
                ExecutionCheckpointResultJpaEntity chkJpa = new ExecutionCheckpointResultJpaEntity();
                chkJpa.setId(chk.getId());
                chkJpa.setTestExecution(entity);
                chkJpa.setSequenceOrder(chk.getSequenceOrder());
                chkJpa.setCheckpointId(chk.getCheckpointId());
                chkJpa.setCheckpointPrompt(chk.getCheckpointPrompt());
                chkJpa.setPlcRequired(chk.isPlcRequired());
                chkJpa.setMappedPlcId(chk.getMappedPlcId());
                chkJpa.setPlcName(chk.getPlcName());
                chkJpa.setVariableAddress(chk.getVariableAddress());
                chkJpa.setResultStatus(chk.getResultStatus().name());
                chkJpa.setUserComment(chk.getUserComment());
                chkJpa.setMeasuredValue(chk.getMeasuredValue());
                chkJpa.setTargetStandardType(chk.getTargetStandardType());
                chkJpa.setTargetValue1(chk.getTargetValue1());
                chkJpa.setTargetValue2(chk.getTargetValue2());
                chkJpa.setReadTimestamp(chk.getReadTimestamp());
                chkJpa.setRetryCount(chk.getRetryCount());
                chkList.add(chkJpa);
            }
        }
        entity.setCheckpointResults(chkList);

        return entity;
    }
}
