package com.hefesto.tcpsentinel.plcmanagement.domain;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

class PlcTest {

    @Test
    @DisplayName("Should validate successfully when mappings do not overlap and fit within registers")
    void shouldValidateValidMappings() {
        RegisterMapping m1 = RegisterMapping.create("Sensor1", 0, DataType.INT16, null, "Desc 1");
        RegisterMapping m2 = RegisterMapping.create("Sensor2", 1, DataType.INT32, null, "Desc 2");

        Plc plc = Plc.create("PLC 1", "192.168.1.10", 502, 3, List.of(m1, m2));

        assertDoesNotThrow(plc::validateMappings);
    }

    @Test
    @DisplayName("Should throw exception when INT32 overlaps with another register mapping")
    void shouldThrowWhenInt32Overlaps() {
        // Reg 0: INT16 (uses 0)
        // Reg 1: INT32 (uses 1 and 2)
        // Reg 2: BOOLEAN (uses 2) -> Overlaps with INT32 on register 2!
        RegisterMapping m1 = RegisterMapping.create("Val16", 0, DataType.INT16, null, null);
        RegisterMapping m2 = RegisterMapping.create("Val32", 1, DataType.INT32, null, null);
        RegisterMapping m3 = RegisterMapping.create("BoolVal", 2, DataType.BOOLEAN, 0, null);

        Plc plc = Plc.create("PLC 1", "192.168.1.10", 502, 3, List.of(m1, m2, m3));

        IllegalArgumentException ex = assertThrows(IllegalArgumentException.class, plc::validateMappings);
        assertTrue(ex.getMessage().contains("Register overlap detected"));
        assertTrue(ex.getMessage().contains("Val32"));
        assertTrue(ex.getMessage().contains("BoolVal"));
    }

    @Test
    @DisplayName("Should allow multiple BOOLEAN mappings on the same register if bitNumbers are distinct")
    void shouldAllowMultipleBooleansWithDifferentBitsOnSameRegister() {
        RegisterMapping b0 = RegisterMapping.create("Alarm1", 0, DataType.BOOLEAN, 0, null);
        RegisterMapping b1 = RegisterMapping.create("Alarm2", 0, DataType.BOOLEAN, 1, null);

        Plc plc = Plc.create("PLC 1", "192.168.1.10", 502, 1, List.of(b0, b1));

        assertDoesNotThrow(plc::validateMappings);
    }

    @Test
    @DisplayName("Should throw exception when multiple BOOLEAN mappings share the same bitNumber on the same register")
    void shouldThrowWhenBooleansHaveSameBitNumberOnSameRegister() {
        RegisterMapping b0 = RegisterMapping.create("Alarm1", 0, DataType.BOOLEAN, 0, null);
        RegisterMapping b1 = RegisterMapping.create("Alarm2", 0, DataType.BOOLEAN, 0, null);

        Plc plc = Plc.create("PLC 1", "192.168.1.10", 502, 1, List.of(b0, b1));

        IllegalArgumentException ex = assertThrows(IllegalArgumentException.class, plc::validateMappings);
        assertTrue(ex.getMessage().contains("Register overlap detected"));
    }

    @Test
    @DisplayName("Should throw exception when INT32 starts on the last register and exceeds totalExpectedRegisters")
    void shouldThrowWhenMappingExceedsTotalExpectedRegisters() {
        // totalExpectedRegisters = 3 (indices 0, 1, 2). INT32 at reg 2 needs reg 2 and 3.
        RegisterMapping m1 = RegisterMapping.create("Val32", 2, DataType.INT32, null, null);

        Plc plc = Plc.create("PLC 1", "192.168.1.10", 502, 3, List.of(m1));

        IllegalArgumentException ex = assertThrows(IllegalArgumentException.class, plc::validateMappings);
        assertTrue(ex.getMessage().contains("out of bounds"));
    }
}
