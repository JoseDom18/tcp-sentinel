import type { TestDefinition } from '../../domain/types';
import type { GetTestDefinitionByIdUseCase } from '../port/in/GetTestDefinitionByIdUseCase';
import type { GetTestDefinitionByIdApiPort } from '../port/out/GetTestDefinitionByIdApiPort';
import { getTestDefinitionByIdApiClient } from '../../adapter/out/api/GetTestDefinitionByIdApiClient';

export class GetTestDefinitionByIdService implements GetTestDefinitionByIdUseCase {
  private readonly apiPort: GetTestDefinitionByIdApiPort;

  constructor(apiPort: GetTestDefinitionByIdApiPort = getTestDefinitionByIdApiClient) {
    this.apiPort = apiPort;
  }

  async execute(id: string): Promise<TestDefinition> {
    return this.apiPort.getTestDefinitionById(id);
  }
}

export const getTestDefinitionByIdService = new GetTestDefinitionByIdService();
