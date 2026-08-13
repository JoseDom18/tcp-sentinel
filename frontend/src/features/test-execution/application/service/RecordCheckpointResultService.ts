import type { TestExecution, RecordResultDto } from '../../domain/types';
import type { RecordCheckpointResultUseCase } from '../port/in/RecordCheckpointResultUseCase';
import type { RecordResultApiPort } from '../port/out/RecordResultApiPort';
import { testExecutionApiClient } from '../../adapter/out/api/TestExecutionApiClient';

export class RecordCheckpointResultService implements RecordCheckpointResultUseCase {
  private readonly apiPort: RecordResultApiPort;

  constructor(apiPort: RecordResultApiPort = testExecutionApiClient) {
    this.apiPort = apiPort;
  }

  async execute(executionId: string, dto: RecordResultDto): Promise<TestExecution> {
    if (!executionId) {
      throw new Error('ExecutionId es requerido.');
    }
    return this.apiPort.recordResult(executionId, dto);
  }
}

export const recordCheckpointResultService = new RecordCheckpointResultService();
