import type { TestDefinition } from '../../../domain/types';

export interface GetTestDefinitionsUseCase {
  execute(search?: string): Promise<TestDefinition[]>;
}
