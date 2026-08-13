import type { TestExecution, RecordResultDto } from '../../../domain/types';

export interface RecordCheckpointResultUseCase {
  execute(executionId: string, dto: RecordResultDto): Promise<TestExecution>;
}
