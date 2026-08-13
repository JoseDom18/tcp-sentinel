import type { TestDefinition } from '../../../domain/types';

export interface UpdateTestStatusUseCase {
  execute(id: string, status: string): Promise<TestDefinition>;
}
