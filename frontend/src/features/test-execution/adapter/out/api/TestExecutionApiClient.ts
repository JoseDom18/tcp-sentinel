import { apiClient } from '../../../../../shared/api';
import type { TestExecutionApiPort } from '../../../application/port/out/TestExecutionApiPort';
import type {
  TestExecution,
  StartExecutionDto,
  RecordResultDto,
  PlcConnectionStatus,
} from '../../../domain/types';

const API_BASE = '/test-executions';

export class TestExecutionApiClient implements TestExecutionApiPort {
  async startExecution(dto: StartExecutionDto): Promise<TestExecution> {
    const response = await apiClient.post<TestExecution>(API_BASE, dto);
    return response.data;
  }

  async recordResult(executionId: string, dto: RecordResultDto): Promise<TestExecution> {
    const response = await apiClient.post<TestExecution>(`${API_BASE}/${executionId}/checkpoint-results`, dto);
    return response.data;
  }

  async completeExecution(executionId: string): Promise<TestExecution> {
    const response = await apiClient.post<TestExecution>(`${API_BASE}/${executionId}/complete`);
    return response.data;
  }

  async abortExecution(executionId: string): Promise<TestExecution> {
    const response = await apiClient.post<TestExecution>(`${API_BASE}/${executionId}/abort`);
    return response.data;
  }

  async testPlcConnection(plcId: string): Promise<PlcConnectionStatus> {
    const response = await apiClient.post<PlcConnectionStatus>(`${API_BASE}/plc/${plcId}/test-connection`);
    return response.data;
  }

  async readPlcVariable(plcId: string, variableAddress: string): Promise<{ value: string; timestamp: string }> {
    const response = await apiClient.post<{ value: string; timestamp: string }>(`${API_BASE}/plc/${plcId}/read-variable`, {
      variableAddress,
    });
    return response.data;
  }

  async archiveExecution(executionId: string): Promise<void> {
    await apiClient.delete(`${API_BASE}/${executionId}`);
  }

  async getExecutions(includeArchived = false): Promise<TestExecution[]> {
    const response = await apiClient.get<TestExecution[]>(API_BASE, {
      params: { includeArchived },
    });
    return response.data;
  }

  async getExecutionById(executionId: string): Promise<TestExecution> {
    const response = await apiClient.get<TestExecution>(`${API_BASE}/${executionId}`);
    return response.data;
  }
}

export const testExecutionApiClient = new TestExecutionApiClient();
