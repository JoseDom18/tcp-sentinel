import type { TestDefinition } from '../../../domain/types';

export interface UpdateTestStatusApiPort {
  updateStatus(id: string, status: string): Promise<TestDefinition>;
}
