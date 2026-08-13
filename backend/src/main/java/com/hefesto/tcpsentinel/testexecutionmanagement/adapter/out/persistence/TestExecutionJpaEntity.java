package com.hefesto.tcpsentinel.testexecutionmanagement.adapter.out.persistence;


import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "test_executions")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class TestExecutionJpaEntity {

    @Id
    private UUID id;

    @Column(name = "test_definition_id", nullable = false)
    private UUID testDefinitionId;

    @Column(name = "test_definition_version", nullable = false)
    private int testDefinitionVersion;

    @Column(nullable = false, length = 30)
    private String status;

    @Column(name = "overall_result", length = 30)
    private String overallResult;

    @Column(name = "execution_date", nullable = false)
    private LocalDateTime executionDate;

    @Column(name = "operator_id", nullable = false)
    private UUID operatorId;

    @Column(name = "operator_name", nullable = false, length = 150)
    private String operatorName;

    @Column(name = "total_checkpoints", nullable = false)
    private int totalCheckpoints;

    @Column(name = "passed_count", nullable = false)
    private int passedCount;

    @Column(name = "failed_count", nullable = false)
    private int failedCount;

    @Column(name = "skipped_count", nullable = false)
    private int skippedCount;

    @Column(name = "execution_duration_seconds")
    private Integer executionDurationSeconds;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "config_snapshot", nullable = false, columnDefinition = "jsonb")
    private String configSnapshot;

    @Column(name = "is_archived", nullable = false)
    private boolean isArchived;

    @Column(name = "archived_at")
    private LocalDateTime archivedAt;

    @Column(name = "started_at", nullable = false)
    private LocalDateTime startedAt;

    @Column(name = "completed_at")
    private LocalDateTime completedAt;

    @OneToMany(mappedBy = "testExecution", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private List<ExecutionCheckpointResultJpaEntity> checkpointResults = new ArrayList<>();

    @OneToMany(mappedBy = "testExecution", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private List<TestExecutionAuxiliaryJpaEntity> auxiliaries = new ArrayList<>();
}
