import type { TestDefinition } from '../../../domain/types';

export interface GetTestDefinitionByIdApiPort {
  getTestDefinitionById(id: string): Promise<TestDefinition>;
}
