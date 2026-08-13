import type { TestExecution } from '../../../domain/types';

export interface GetExecutionByIdApiPort {
  getExecutionById(executionId: string): Promise<TestExecution>;
}
