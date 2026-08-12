import { apiClient } from '../../../../../shared/api';
import type { UpdateTestDefinitionApiPort } from '../../../application/port/out/UpdateTestDefinitionApiPort';
import type { TestDefinition, UpdateTestDefinitionDto } from '../../../domain/types';

export class UpdateTestDefinitionApiClient implements UpdateTestDefinitionApiPort {
  async updateTestDefinition(id: string, dto: UpdateTestDefinitionDto): Promise<TestDefinition> {
    const response = await apiClient.put<TestDefinition>(`/v1/test-definitions/${id}`, dto);
    return response.data;
  }
}

export const updateTestDefinitionApiClient = new UpdateTestDefinitionApiClient();
