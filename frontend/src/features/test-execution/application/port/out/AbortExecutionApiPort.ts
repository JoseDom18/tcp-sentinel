import type { TestExecution } from '../../../domain/types';

export interface AbortExecutionApiPort {
  abortExecution(executionId: string): Promise<TestExecution>;
}
