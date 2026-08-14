package com.hefesto.tcpsentinel.testexecutionmanagement.adapter.out.plcmanagement;

import com.hefesto.tcpsentinel.plcmanagement.application.port.in.GetPlcUseCase;
import com.hefesto.tcpsentinel.plcmanagement.domain.DataType;
import com.hefesto.tcpsentinel.plcmanagement.domain.Plc;
import com.hefesto.tcpsentinel.plcmanagement.domain.RegisterMapping;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class PlcExecutionAdapterTest {

    private GetPlcUseCase getPlcUseCase;
    private ModbusTcpClientHelper modbusTcpClientHelper;
    private PlcExecutionAdapter adapter;

    @BeforeEach
    void setUp() {
        getPlcUseCase = mock(GetPlcUseCase.class);
        modbusTcpClientHelper = mock(ModbusTcpClientHelper.class);
        adapter = new PlcExecutionAdapter(getPlcUseCase, modbusTcpClientHelper);
    }

    @Test
    @DisplayName("Should find mapping by UUID string and read variable value correctly")
    void readVariableValueByMappingUuid() {
        UUID plcId = UUID.randomUUID();
        UUID mappingId = UUID.randomUUID();
        RegisterMapping mapping = RegisterMapping.create(mappingId, "rpm", 2, DataType.INT16, null, "Motor RPM");
        Plc plc = Plc.create("simulador", "127.0.0.1", 5020, 10, List.of(mapping));

        when(getPlcUseCase.getPlc(plcId)).thenReturn(plc);
        when(modbusTcpClientHelper.readVariableValue("127.0.0.1", 5020, 2, DataType.INT16, null)).thenReturn("100");

        String result = adapter.readVariableValue(plcId, mappingId.toString());

        assertEquals("100", result);
        verify(modbusTcpClientHelper).readVariableValue("127.0.0.1", 5020, 2, DataType.INT16, null);
    }

    @Test
    @DisplayName("Should find mapping by variable name and read variable value correctly")
    void readVariableValueByName() {
        UUID plcId = UUID.randomUUID();
        RegisterMapping mapping = RegisterMapping.create(UUID.randomUUID(), "flujo", 6, DataType.FLOAT32, null, "Flujo");
        Plc plc = Plc.create("simulador", "127.0.0.1", 5020, 10, List.of(mapping));

        when(getPlcUseCase.getPlc(plcId)).thenReturn(plc);
        when(modbusTcpClientHelper.readVariableValue("127.0.0.1", 5020, 6, DataType.FLOAT32, null)).thenReturn("25.5");

        String result = adapter.readVariableValue(plcId, "flujo");

        assertEquals("25.5", result);
        verify(modbusTcpClientHelper).readVariableValue("127.0.0.1", 5020, 6, DataType.FLOAT32, null);
    }
}
