package com.hefesto.tcpsentinel.testconfigmanagement.adapter.out.persistence;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

/**
 * JPA Entity for TestDefinition database table.
 */
@Entity
@Table(name = "test_definitions")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class TestDefinitionJpaEntity {

    @Id
    private UUID id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(length = 500)
    private String description;

    @Column(nullable = false)
    private int version;

    @Column(nullable = false, length = 20)
    private String status;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    @OneToMany(mappedBy = "testDefinition", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<TestPlcJpaEntity> assignedPlcs = new ArrayList<>();

    @OneToMany(mappedBy = "testDefinition", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<TestCheckpointJpaEntity> checkpoints = new ArrayList<>();
}
