import type { TestExecution } from '../../../domain/types';

export interface CompleteExecutionApiPort {
  completeExecution(executionId: string): Promise<TestExecution>;
}
