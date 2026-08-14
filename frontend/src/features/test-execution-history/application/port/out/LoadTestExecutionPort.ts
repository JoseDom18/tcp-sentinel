import type { TestExecutionRecord } from '../../../domain/TestExecutionRecord';

export interface LoadTestExecutionPort {
  getTestExecutions(includeArchived?: boolean): Promise<TestExecutionRecord[]>;
  getTestExecutionById(id: string): Promise<TestExecutionRecord>;
}
