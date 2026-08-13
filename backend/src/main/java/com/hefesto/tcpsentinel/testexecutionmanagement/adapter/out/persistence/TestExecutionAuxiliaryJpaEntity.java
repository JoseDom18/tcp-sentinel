package com.hefesto.tcpsentinel.testexecutionmanagement.adapter.out.persistence;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.MapsId;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.io.Serializable;
import java.util.UUID;

@Entity
@Table(name = "test_execution_auxiliaries")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class TestExecutionAuxiliaryJpaEntity {

    @EmbeddedId
    private TestExecutionAuxiliaryId id;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("testExecutionId")
    @JoinColumn(name = "test_execution_id")
    private TestExecutionJpaEntity testExecution;

    @Column(name = "auxiliary_name", nullable = false, length = 150)
    private String auxiliaryName;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @EqualsAndHashCode
    @Embeddable
    public static class TestExecutionAuxiliaryId implements Serializable {
        private UUID testExecutionId;
        private UUID auxiliaryId;
    }
}
