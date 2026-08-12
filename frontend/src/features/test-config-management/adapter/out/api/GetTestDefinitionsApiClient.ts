import { apiClient } from '../../../../../shared/api';
import type { GetTestDefinitionsApiPort } from '../../../application/port/out/GetTestDefinitionsApiPort';
import type { TestDefinition } from '../../../domain/types';

export class GetTestDefinitionsApiClient implements GetTestDefinitionsApiPort {
  async getTestDefinitions(search?: string): Promise<TestDefinition[]> {
    const params = search ? { search } : {};
    const response = await apiClient.get<TestDefinition[]>('/v1/test-definitions', { params });
    return response.data;
  }
}

export const getTestDefinitionsApiClient = new GetTestDefinitionsApiClient();
