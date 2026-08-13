import type { TestExecution } from '../../../domain/types';

export interface GetExecutionByIdUseCase {
  execute(executionId: string): Promise<TestExecution>;
}
