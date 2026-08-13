package com.hefesto.tcpsentinel.testexecutionmanagement.adapter.out.persistence;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "execution_checkpoint_results")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ExecutionCheckpointResultJpaEntity {

    @Id
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "test_execution_id", nullable = false)
    private TestExecutionJpaEntity testExecution;

    @Column(name = "sequence_order", nullable = false)
    private int sequenceOrder;

    @Column(name = "checkpoint_id", nullable = false)
    private UUID checkpointId;

    @Column(name = "checkpoint_prompt", nullable = false, length = 300)
    private String checkpointPrompt;

    @Column(name = "is_plc_required", nullable = false)
    private boolean isPlcRequired;

    @Column(name = "mapped_plc_id")
    private UUID mappedPlcId;

    @Column(name = "plc_name", length = 150)
    private String plcName;

    @Column(name = "variable_address", length = 100)
    private String variableAddress;

    @Column(name = "result_status", nullable = false, length = 30)
    private String resultStatus;

    @Column(name = "user_comment")
    private String userComment;

    @Column(name = "measured_value", length = 100)
    private String measuredValue;

    @Column(name = "target_standard_type", length = 30)
    private String targetStandardType;

    @Column(name = "target_value1", length = 100)
    private String targetValue1;

    @Column(name = "target_value2", length = 100)
    private String targetValue2;

    @Column(name = "read_timestamp")
    private LocalDateTime readTimestamp;

    @Column(name = "retry_count", nullable = false)
    private int retryCount;
}
