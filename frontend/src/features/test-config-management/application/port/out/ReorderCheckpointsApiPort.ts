import type { TestDefinition, ReorderCheckpointsDto } from '../../../domain/types';

export interface ReorderCheckpointsApiPort {
  reorderCheckpoints(testId: string, dto: ReorderCheckpointsDto): Promise<TestDefinition>;
}
