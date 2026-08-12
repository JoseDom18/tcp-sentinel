import type { TestDefinition, CreateTestDefinitionDto } from '../../domain/types';
import type { CreateTestDefinitionUseCase } from '../port/in/CreateTestDefinitionUseCase';
import type { CreateTestDefinitionApiPort } from '../port/out/CreateTestDefinitionApiPort';
import { createTestDefinitionApiClient } from '../../adapter/out/api/CreateTestDefinitionApiClient';

export class CreateTestDefinitionService implements CreateTestDefinitionUseCase {
  private readonly apiPort: CreateTestDefinitionApiPort;

  constructor(apiPort: CreateTestDefinitionApiPort = createTestDefinitionApiClient) {
    this.apiPort = apiPort;
  }

  async execute(dto: CreateTestDefinitionDto): Promise<TestDefinition> {
    return this.apiPort.createTestDefinition(dto);
  }
}

export const createTestDefinitionService = new CreateTestDefinitionService();
