import type { TestExecution } from '../../../domain/types';

export interface CompleteExecutionSessionUseCase {
  execute(executionId: string): Promise<TestExecution>;
}
