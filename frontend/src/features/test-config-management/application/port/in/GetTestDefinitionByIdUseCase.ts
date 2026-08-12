import type { TestDefinition } from '../../../domain/types';

export interface GetTestDefinitionByIdUseCase {
  execute(id: string): Promise<TestDefinition>;
}
