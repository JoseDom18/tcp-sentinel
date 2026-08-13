import { apiClient } from '../../../../../shared/api';
import type { TestDefinition } from '../../../domain/types';
import type { UpdateTestStatusApiPort } from '../../../application/port/out/UpdateTestStatusApiPort';

export class UpdateTestStatusApiClient implements UpdateTestStatusApiPort {
  async updateStatus(id: string, status: string): Promise<TestDefinition> {
    const response = await apiClient.patch<TestDefinition>(`/test-definitions/${id}/status`, { status });
    return response.data;
  }
}

export const updateTestStatusApiClient = new UpdateTestStatusApiClient();
