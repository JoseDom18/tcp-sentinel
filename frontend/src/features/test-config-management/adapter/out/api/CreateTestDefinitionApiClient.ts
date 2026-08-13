import { apiClient } from '../../../../../shared/api';
import type { CreateTestDefinitionApiPort } from '../../../application/port/out/CreateTestDefinitionApiPort';
import type { TestDefinition, CreateTestDefinitionDto } from '../../../domain/types';

export class CreateTestDefinitionApiClient implements CreateTestDefinitionApiPort {
  async createTestDefinition(dto: CreateTestDefinitionDto): Promise<TestDefinition> {
    const response = await apiClient.post<TestDefinition>('/test-definitions', dto);
    return response.data;
  }
}

export const createTestDefinitionApiClient = new CreateTestDefinitionApiClient();
