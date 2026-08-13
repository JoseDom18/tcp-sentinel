import type { TestExecution } from '../../../domain/types';

export interface ListExecutionsApiPort {
  getExecutions(includeArchived?: boolean): Promise<TestExecution[]>;
}
