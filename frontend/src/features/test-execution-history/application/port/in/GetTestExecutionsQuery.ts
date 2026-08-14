import type { TestExecutionRecord } from '../../../domain/TestExecutionRecord';

export interface GetTestExecutionsQuery {
  execute(includeArchived?: boolean): Promise<TestExecutionRecord[]>;
}
