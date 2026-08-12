import { apiClient } from '../../../../../shared/api';
import type { ReorderCheckpointsApiPort } from '../../../application/port/out/ReorderCheckpointsApiPort';
import type { TestDefinition, ReorderCheckpointsDto } from '../../../domain/types';

export class ReorderCheckpointsApiClient implements ReorderCheckpointsApiPort {
  async reorderCheckpoints(testId: string, dto: ReorderCheckpointsDto): Promise<TestDefinition> {
    const response = await apiClient.put<TestDefinition>(`/v1/test-definitions/${testId}/checkpoints/reorder`, dto);
    return response.data;
  }
}

export const reorderCheckpointsApiClient = new ReorderCheckpointsApiClient();
