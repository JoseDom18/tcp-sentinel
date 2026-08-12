import type { TestDefinition } from '../../../domain/types';

export interface GetTestDefinitionsApiPort {
  getTestDefinitions(search?: string): Promise<TestDefinition[]>;
}
