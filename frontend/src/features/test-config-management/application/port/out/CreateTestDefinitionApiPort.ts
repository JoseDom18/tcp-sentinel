import type { TestDefinition, CreateTestDefinitionDto } from '../../../domain/types';

export interface CreateTestDefinitionApiPort {
  createTestDefinition(dto: CreateTestDefinitionDto): Promise<TestDefinition>;
}
