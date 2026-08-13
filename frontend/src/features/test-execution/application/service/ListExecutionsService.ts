import type { TestExecution } from '../../domain/types';
import type { ListExecutionsUseCase } from '../port/in/ListExecutionsUseCase';
import type { ListExecutionsApiPort } from '../port/out/ListExecutionsApiPort';
import { testExecutionApiClient } from '../../adapter/out/api/TestExecutionApiClient';

export class ListExecutionsService implements ListExecutionsUseCase {
  private readonly apiPort: ListExecutionsApiPort;

  constructor(apiPort: ListExecutionsApiPort = testExecutionApiClient) {
    this.apiPort = apiPort;
  }

  async execute(includeArchived = false): Promise<TestExecution[]> {
    return this.apiPort.getExecutions(includeArchived);
  }
}

export const listExecutionsService = new ListExecutionsService();
