import type { ArchiveExecutionUseCase } from '../port/in/ArchiveExecutionUseCase';
import type { ArchiveExecutionApiPort } from '../port/out/ArchiveExecutionApiPort';
import { testExecutionApiClient } from '../../adapter/out/api/TestExecutionApiClient';

export class ArchiveExecutionService implements ArchiveExecutionUseCase {
  private readonly apiPort: ArchiveExecutionApiPort;

  constructor(apiPort: ArchiveExecutionApiPort = testExecutionApiClient) {
    this.apiPort = apiPort;
  }

  async execute(executionId: string): Promise<void> {
    if (!executionId) {
      throw new Error('ExecutionId es requerido.');
    }
    return this.apiPort.archiveExecution(executionId);
  }
}

export const archiveExecutionService = new ArchiveExecutionService();
