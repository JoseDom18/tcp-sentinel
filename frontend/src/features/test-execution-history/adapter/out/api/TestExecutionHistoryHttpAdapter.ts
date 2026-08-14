import { apiClient, getErrorMessage } from '../../../../../shared/api';
import type { LoadTestExecutionPort } from '../../../application/port/out/LoadTestExecutionPort';
import type { ArchiveTestExecutionPort } from '../../../application/port/out/ArchiveTestExecutionPort';
import type { TestExecutionRecord } from '../../../domain/TestExecutionRecord';

export class TestExecutionHistoryHttpAdapter implements LoadTestExecutionPort, ArchiveTestExecutionPort {
  async getTestExecutions(includeArchived = false): Promise<TestExecutionRecord[]> {
    try {
      const response = await apiClient.get<TestExecutionRecord[]>('/test-executions', {
        params: { includeArchived }
      });
      return response.data;
    } catch (err: unknown) {
      throw new Error(getErrorMessage(err, 'Error al obtener el historial de ejecuciones de test'));
    }
  }

  async getTestExecutionById(id: string): Promise<TestExecutionRecord> {
    try {
      const response = await apiClient.get<TestExecutionRecord>(`/test-executions/${id}`);
      return response.data;
    } catch (err: unknown) {
      throw new Error(getErrorMessage(err, `Error al obtener el detalle de la ejecución con ID ${id}`));
    }
  }

  async archiveTestExecution(id: string): Promise<void> {
    try {
      await apiClient.delete(`/test-executions/${id}`);
    } catch (err: unknown) {
      throw new Error(getErrorMessage(err, `Error al archivar la ejecución de test ${id}`));
    }
  }
}

export const testExecutionHistoryHttpAdapter = new TestExecutionHistoryHttpAdapter();
