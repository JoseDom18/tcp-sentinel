package com.hefesto.tcpsentinel.plcmanagement.adapter.out.persistence;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "plc")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PlcJpaEntity {

    @Id
    private UUID id;

    @Column(nullable = false, unique = true)
    private String name;

    @Column(name = "ip_address", nullable = false, length = 45)
    private String ipAddress;

    @Column(nullable = false)
    private int port;

    @Column(name = "total_expected_registers", nullable = false)
    private int totalExpectedRegisters;

    @Column(name = "creation_date", nullable = false)
    private LocalDateTime creationDate;

    @Column(name = "modified_at", nullable = false)
    private LocalDateTime modifiedAt;

    @Builder.Default
    @OneToMany(mappedBy = "plc", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<RegisterMappingJpaEntity> mappings = new ArrayList<>();

    public void addMapping(RegisterMappingJpaEntity mapping) {
        mappings.add(mapping);
        mapping.setPlc(this);
    }
}
