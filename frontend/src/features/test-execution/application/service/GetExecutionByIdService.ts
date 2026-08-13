import type { TestExecution } from '../../domain/types';
import type { GetExecutionByIdUseCase } from '../port/in/GetExecutionByIdUseCase';
import type { GetExecutionByIdApiPort } from '../port/out/GetExecutionByIdApiPort';
import { testExecutionApiClient } from '../../adapter/out/api/TestExecutionApiClient';

export class GetExecutionByIdService implements GetExecutionByIdUseCase {
  private readonly apiPort: GetExecutionByIdApiPort;

  constructor(apiPort: GetExecutionByIdApiPort = testExecutionApiClient) {
    this.apiPort = apiPort;
  }

  async execute(executionId: string): Promise<TestExecution> {
    if (!executionId) {
      throw new Error('ExecutionId es requerido.');
    }
    return this.apiPort.getExecutionById(executionId);
  }
}

export const getExecutionByIdService = new GetExecutionByIdService();
