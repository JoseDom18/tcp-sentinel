import { apiClient } from '../../../../../shared/api';
import type { GetTestDefinitionByIdApiPort } from '../../../application/port/out/GetTestDefinitionByIdApiPort';
import type { TestDefinition } from '../../../domain/types';

export class GetTestDefinitionByIdApiClient implements GetTestDefinitionByIdApiPort {
  async getTestDefinitionById(id: string): Promise<TestDefinition> {
    const response = await apiClient.get<TestDefinition>(`/v1/test-definitions/${id}`);
    return response.data;
  }
}

export const getTestDefinitionByIdApiClient = new GetTestDefinitionByIdApiClient();
