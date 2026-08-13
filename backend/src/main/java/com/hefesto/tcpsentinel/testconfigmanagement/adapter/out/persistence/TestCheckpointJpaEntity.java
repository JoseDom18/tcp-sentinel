package com.hefesto.tcpsentinel.testconfigmanagement.adapter.out.persistence;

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

import java.util.UUID;

/**
 * JPA Entity for TestCheckpoint database table.
 */
@Entity
@Table(name = "test_checkpoints")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class TestCheckpointJpaEntity {

    @Id
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "test_definition_id", nullable = false)
    private TestDefinitionJpaEntity testDefinition;

    @Column(nullable = false, length = 300)
    private String prompt;

    @Column(name = "sequence_order", nullable = false)
    private int sequenceOrder;

    @Column(name = "is_plc_required", nullable = false)
    private boolean isPlcRequired;

    @Column(name = "mapped_plc_id")
    private UUID mappedPlcId;

    @Column(name = "mapped_plc_variable_id")
    private UUID mappedPlcVariableId;

    @Column(name = "standard_type", length = 30)
    private String standardType;

    @Column(name = "target_value1", length = 100)
    private String targetValue1;

    @Column(name = "target_value2", length = 100)
    private String targetValue2;
}

