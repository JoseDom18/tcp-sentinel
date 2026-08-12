import type { TestDefinition, ReorderCheckpointsDto } from '../../../domain/types';

export interface ReorderCheckpointsUseCase {
  execute(testId: string, dto: ReorderCheckpointsDto): Promise<TestDefinition>;
}
