import type { TestDefinition, UpdateTestDefinitionDto } from '../../../domain/types';

export interface UpdateTestDefinitionApiPort {
  updateTestDefinition(id: string, dto: UpdateTestDefinitionDto): Promise<TestDefinition>;
}
