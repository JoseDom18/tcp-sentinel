import type { TestExecution } from '../../domain/types';
import type { AbortExecutionSessionUseCase } from '../port/in/AbortExecutionSessionUseCase';
import type { AbortExecutionApiPort } from '../port/out/AbortExecutionApiPort';
import { testExecutionApiClient } from '../../adapter/out/api/TestExecutionApiClient';

export class AbortExecutionSessionService implements AbortExecutionSessionUseCase {
  private readonly apiPort: AbortExecutionApiPort;

  constructor(apiPort: AbortExecutionApiPort = testExecutionApiClient) {
    this.apiPort = apiPort;
  }

  async execute(executionId: string): Promise<TestExecution> {
    if (!executionId) {
      throw new Error('ExecutionId es requerido para abortar la sesión.');
    }
    return this.apiPort.abortExecution(executionId);
  }
}

export const abortExecutionSessionService = new AbortExecutionSessionService();
