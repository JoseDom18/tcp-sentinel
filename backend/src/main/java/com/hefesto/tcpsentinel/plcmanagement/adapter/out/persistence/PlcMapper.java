package com.hefesto.tcpsentinel.plcmanagement.adapter.out.persistence;

import com.hefesto.tcpsentinel.plcmanagement.domain.Plc;
import com.hefesto.tcpsentinel.plcmanagement.domain.RegisterMapping;
import org.springframework.stereotype.Component;

import java.util.stream.Collectors;

@Component
public class PlcMapper {

    public PlcJpaEntity toJpaEntity(Plc domain) {
        if (domain == null) return null;

        PlcJpaEntity entity = PlcJpaEntity.builder()
                .id(domain.getId())
                .name(domain.getName())
                .ipAddress(domain.getIpAddress())
                .port(domain.getPort())
                .totalExpectedRegisters(domain.getTotalExpectedRegisters())
                .creationDate(domain.getCreationDate())
                .modifiedAt(domain.getModifiedAt())
                .build();

        if (domain.getMappings() != null) {
            domain.getMappings().forEach(mappingDomain -> {
                RegisterMappingJpaEntity mappingEntity = RegisterMappingJpaEntity.builder()
                        .id(mappingDomain.getId())
                        .name(mappingDomain.getName())
                        .registerNumber(mappingDomain.getRegisterNumber())
                        .dataType(mappingDomain.getDataType())
                        .bitNumber(mappingDomain.getBitNumber())
                        .description(mappingDomain.getDescription())
                        .build();
                entity.addMapping(mappingEntity);
            });
        }

        return entity;
    }

    public Plc toDomain(PlcJpaEntity entity) {
        if (entity == null) {
            return null;
        }

        return Plc.reconstitute(
                entity.getId(),
                entity.getName(),
                entity.getIpAddress(),
                entity.getPort(),
                entity.getTotalExpectedRegisters(),
                entity.getCreationDate(),
                entity.getModifiedAt(),
                entity.getMappings() != null ? entity.getMappings().stream()
                        .map(this::toDomain)
                        .collect(Collectors.toList()) : null
        );
    }

    public RegisterMapping toDomain(RegisterMappingJpaEntity entity) {
        if (entity == null) {
            return null;
        }

        return RegisterMapping.reconstitute(
                entity.getId(),
                entity.getName(),
                entity.getRegisterNumber(),
                entity.getDataType(),
                entity.getBitNumber(),
                entity.getDescription()
        );
    }
}
