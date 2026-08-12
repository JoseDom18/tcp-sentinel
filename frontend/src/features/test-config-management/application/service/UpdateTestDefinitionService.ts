import type { TestDefinition, UpdateTestDefinitionDto } from '../../domain/types';
import type { UpdateTestDefinitionUseCase } from '../port/in/UpdateTestDefinitionUseCase';
import type { UpdateTestDefinitionApiPort } from '../port/out/UpdateTestDefinitionApiPort';
import { updateTestDefinitionApiClient } from '../../adapter/out/api/UpdateTestDefinitionApiClient';

export class UpdateTestDefinitionService implements UpdateTestDefinitionUseCase {
  private readonly apiPort: UpdateTestDefinitionApiPort;

  constructor(apiPort: UpdateTestDefinitionApiPort = updateTestDefinitionApiClient) {
    this.apiPort = apiPort;
  }

  async execute(id: string, dto: UpdateTestDefinitionDto): Promise<TestDefinition> {
    return this.apiPort.updateTestDefinition(id, dto);
  }
}

export const updateTestDefinitionService = new UpdateTestDefinitionService();
