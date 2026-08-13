package com.hefesto.tcpsentinel.plcmanagement.domain;

import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Getter
@AllArgsConstructor(access = AccessLevel.PRIVATE)
public class Plc {
    private UUID id;
    private String name;
    private String ipAddress;
    private int port;
    private int totalExpectedRegisters;
    private LocalDateTime creationDate;
    private LocalDateTime modifiedAt;
    private List<RegisterMapping> mappings;

    public static Plc create(String name, String ipAddress, int port, int totalExpectedRegisters, List<RegisterMapping> mappings) {
        return new Plc(
                UUID.randomUUID(),
                name,
                ipAddress,
                port,
                totalExpectedRegisters,
                LocalDateTime.now(),
                LocalDateTime.now(),
                mappings != null ? new ArrayList<>(mappings) : new ArrayList<>()
        );
    }

    public static Plc reconstitute(UUID id, String name, String ipAddress, int port, int totalExpectedRegisters, LocalDateTime creationDate, LocalDateTime modifiedAt, List<RegisterMapping> mappings) {
        return new Plc(
                id,
                name,
                ipAddress,
                port,
                totalExpectedRegisters,
                creationDate,
                modifiedAt,
                mappings != null ? mappings : new ArrayList<>()
        );
    }

    public void updateDetails(String name, String ipAddress, int port, int totalExpectedRegisters, List<RegisterMapping> newMappings) {
        this.name = name;
        this.ipAddress = ipAddress;
        this.port = port;
        this.totalExpectedRegisters = totalExpectedRegisters;
        
        this.mappings.clear();
        if (newMappings != null) {
            this.mappings.addAll(newMappings);
        }
        
        this.modifiedAt = LocalDateTime.now();
    }

    public void validateMappings() {
        if (this.mappings == null) {
            return;
        }

        for (int i = 0; i < this.mappings.size(); i++) {
            RegisterMapping m1 = this.mappings.get(i);
            int length1 = m1.getDataType().getLength();
            int start1 = m1.getRegisterNumber();
            int end1 = start1 + length1 - 1;

            if (start1 < 0 || start1 + length1 > this.totalExpectedRegisters) {
                throw new IllegalArgumentException(String.format(
                        "Register %d with length %d is out of bounds, max allowed is %d",
                        start1, length1, this.totalExpectedRegisters));
            }

            for (int j = i + 1; j < this.mappings.size(); j++) {
                RegisterMapping m2 = this.mappings.get(j);
                int length2 = m2.getDataType().getLength();
                int start2 = m2.getRegisterNumber();
                int end2 = start2 + length2 - 1;

                boolean overlaps = (start1 <= end2 && end1 >= start2);
                if (overlaps) {
                    // Exception: allow multiple BOOLEANs on the same register if they have distinct bitNumbers
                    if (m1.getDataType() == DataType.BOOLEAN && m2.getDataType() == DataType.BOOLEAN
                            && start1 == start2
                            && m1.getBitNumber() != null && m2.getBitNumber() != null
                            && !m1.getBitNumber().equals(m2.getBitNumber())) {
                        continue;
                    }

                    throw new IllegalArgumentException(String.format(
                            "Register overlap detected: '%s' (reg %d-%d) conflicts with '%s' (reg %d-%d)",
                            m1.getName(), start1, end1, m2.getName(), start2, end2));
                }
            }
        }
    }
}
