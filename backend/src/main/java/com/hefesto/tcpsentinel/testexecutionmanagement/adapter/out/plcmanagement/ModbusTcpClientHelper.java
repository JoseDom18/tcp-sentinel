package com.hefesto.tcpsentinel.testexecutionmanagement.adapter.out.plcmanagement;

import com.digitalpetri.modbus.client.ModbusTcpClient;
import com.digitalpetri.modbus.pdu.ReadCoilsRequest;
import com.digitalpetri.modbus.pdu.ReadCoilsResponse;
import com.digitalpetri.modbus.pdu.ReadHoldingRegistersRequest;
import com.digitalpetri.modbus.pdu.ReadHoldingRegistersResponse;
import com.digitalpetri.modbus.tcp.client.NettyTcpClientTransport;
import com.hefesto.tcpsentinel.plcmanagement.domain.DataType;
import io.netty.buffer.ByteBuf;
import io.netty.buffer.Unpooled;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.time.Duration;

@Slf4j
@Component
public class ModbusTcpClientHelper {

    private static final int DEFAULT_UNIT_ID = 1;
    private static final int TIMEOUT_SECONDS = 3;

    public boolean testConnection(String ipAddress, int port) {
        if (ipAddress == null || ipAddress.isBlank() || port <= 0) {
            return false;
        }
        ModbusTcpClient client = createClient(ipAddress, port);
        try {
            client.connect();
            log.info("Successfully connected via Modbus TCP to {}:{}", ipAddress, port);
            client.disconnect();
            return true;
        } catch (Exception e) {
            log.warn("Failed to connect via Modbus TCP to {}:{}: {}", ipAddress, port, e.getMessage());
            try {
                client.disconnect();
            } catch (Exception ignored) {
            }
            return false;
        }
    }

    public String readVariableValue(String ipAddress, int port, int registerNumber, DataType dataType, Integer bitNumber) {
        if (ipAddress == null || ipAddress.isBlank() || port <= 0 || dataType == null) {
            return null;
        }

        ModbusTcpClient client = createClient(ipAddress, port);
        try {
            client.connect();
            String value = readFromConnectedClient(client, registerNumber, dataType, bitNumber);
            client.disconnect();
            return value;
        } catch (Exception e) {
            log.error("Failed to read variable at register {} from {}:{}: {}", registerNumber, ipAddress, port, e.getMessage(), e);
            try {
                client.disconnect();
            } catch (Exception ignored) {
            }
            return null;
        }
    }

    private String readFromConnectedClient(ModbusTcpClient client, int registerNumber, DataType dataType, Integer bitNumber) throws Exception {
        if (dataType == DataType.BOOLEAN && bitNumber == null) {
            // Read discrete Coil (FC 01)
            ReadCoilsRequest request = new ReadCoilsRequest(registerNumber, 1);
            ReadCoilsResponse response = client.readCoils(DEFAULT_UNIT_ID, request);
            byte[] coils = response.coils();
            if (coils != null && coils.length > 0) {
                boolean bitVal = (coils[0] & 0x01) != 0;
                return String.valueOf(bitVal);
            }
            return "false";
        }

        // Holding Register Reads (FC 03) for INT16, INT32, FLOAT32, or BOOLEAN with bitNumber
        int quantity = dataType.getLength();
        ReadHoldingRegistersRequest request = new ReadHoldingRegistersRequest(registerNumber, quantity);
        ReadHoldingRegistersResponse response = client.readHoldingRegisters(DEFAULT_UNIT_ID, request);

        byte[] registers = response.registers();
        if (registers == null || registers.length < quantity * 2) {
            log.warn("Insufficient bytes returned for register {} and data type {}", registerNumber, dataType);
            return null;
        }

        ByteBuf buf = Unpooled.wrappedBuffer(registers);
        try {
            switch (dataType) {
                case BOOLEAN:
                    int word = buf.readUnsignedShort();
                    int shift = (bitNumber != null && bitNumber >= 0 && bitNumber < 16) ? bitNumber : 0;
                    boolean isBitSet = (word & (1 << shift)) != 0;
                    return String.valueOf(isBitSet);

                case INT16:
                    short shortVal = buf.readShort();
                    return String.valueOf(shortVal);

                case INT32:
                    int intVal = buf.readInt();
                    return String.valueOf(intVal);

                case FLOAT32:
                    float floatVal = buf.readFloat();
                    return String.valueOf(floatVal);

                default:
                    return null;
            }
        } finally {
            buf.release();
        }
    }

    protected ModbusTcpClient createClient(String ipAddress, int port) {
        NettyTcpClientTransport transport = NettyTcpClientTransport.create(builder -> {
            builder.hostname = ipAddress;
            builder.port = port;
            builder.connectTimeout = Duration.ofSeconds(TIMEOUT_SECONDS);
        });
        return ModbusTcpClient.create(transport);
    }
}

