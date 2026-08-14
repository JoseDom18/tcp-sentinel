import type { TestExecutionRecord } from '../../../domain/TestExecutionRecord';

export interface GetTestExecutionByIdQuery {
  execute(id: string): Promise<TestExecutionRecord>;
}
