import type { TestExecution, RecordResultDto } from '../../../domain/types';

export interface RecordResultApiPort {
  recordResult(executionId: string, dto: RecordResultDto): Promise<TestExecution>;
}
