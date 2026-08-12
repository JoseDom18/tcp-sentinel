import type { TestDefinition, ReorderCheckpointsDto } from '../../domain/types';
import type { ReorderCheckpointsUseCase } from '../port/in/ReorderCheckpointsUseCase';
import type { ReorderCheckpointsApiPort } from '../port/out/ReorderCheckpointsApiPort';
import { reorderCheckpointsApiClient } from '../../adapter/out/api/ReorderCheckpointsApiClient';

export class ReorderCheckpointsService implements ReorderCheckpointsUseCase {
  private readonly apiPort: ReorderCheckpointsApiPort;

  constructor(apiPort: ReorderCheckpointsApiPort = reorderCheckpointsApiClient) {
    this.apiPort = apiPort;
  }

  async execute(testId: string, dto: ReorderCheckpointsDto): Promise<TestDefinition> {
    return this.apiPort.reorderCheckpoints(testId, dto);
  }
}

export const reorderCheckpointsService = new ReorderCheckpointsService();
