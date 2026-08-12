import type { TestDefinition } from '../../domain/types';
import type { GetTestDefinitionsUseCase } from '../port/in/GetTestDefinitionsUseCase';
import type { GetTestDefinitionsApiPort } from '../port/out/GetTestDefinitionsApiPort';
import { getTestDefinitionsApiClient } from '../../adapter/out/api/GetTestDefinitionsApiClient';

export class GetTestDefinitionsService implements GetTestDefinitionsUseCase {
  private readonly apiPort: GetTestDefinitionsApiPort;

  constructor(apiPort: GetTestDefinitionsApiPort = getTestDefinitionsApiClient) {
    this.apiPort = apiPort;
  }

  async execute(search?: string): Promise<TestDefinition[]> {
    return this.apiPort.getTestDefinitions(search);
  }
}

export const getTestDefinitionsService = new GetTestDefinitionsService();
