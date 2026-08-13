import type { TestExecution } from '../../domain/types';
import type { CompleteExecutionSessionUseCase } from '../port/in/CompleteExecutionSessionUseCase';
import type { CompleteExecutionApiPort } from '../port/out/CompleteExecutionApiPort';
import { testExecutionApiClient } from '../../adapter/out/api/TestExecutionApiClient';

export class CompleteExecutionSessionService implements CompleteExecutionSessionUseCase {
  private readonly apiPort: CompleteExecutionApiPort;

  constructor(apiPort: CompleteExecutionApiPort = testExecutionApiClient) {
    this.apiPort = apiPort;
  }

  async execute(executionId: string): Promise<TestExecution> {
    if (!executionId) {
      throw new Error('ExecutionId es requerido para completar la sesión.');
    }
    return this.apiPort.completeExecution(executionId);
  }
}

export const completeExecutionSessionService = new CompleteExecutionSessionService();
