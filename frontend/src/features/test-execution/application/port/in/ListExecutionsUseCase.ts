import type { TestExecution } from '../../../domain/types';

export interface ListExecutionsUseCase {
  execute(includeArchived?: boolean): Promise<TestExecution[]>;
}
