package com.hefesto.tcpsentinel.testconfigmanagement.adapter.out.persistence;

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
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.io.Serializable;
import java.util.UUID;

/**
 * JPA Entity for TestPLC junction table.
 */
@Entity
@Table(name = "test_plcs")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class TestPlcJpaEntity {

    @EmbeddedId
    private TestPlcId id;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("testDefinitionId")
    @JoinColumn(name = "test_definition_id")
    private TestDefinitionJpaEntity testDefinition;

    @Embeddable
    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @EqualsAndHashCode
    public static class TestPlcId implements Serializable {

        @Column(name = "test_definition_id")
        private UUID testDefinitionId;

        @Column(name = "plc_id")
        private UUID plcId;
    }
}
