import type { TestExecution } from '../../../domain/types';

export interface AbortExecutionSessionUseCase {
  execute(executionId: string): Promise<TestExecution>;
}
