import type { TestDefinition, CreateTestDefinitionDto } from '../../../domain/types';

export interface CreateTestDefinitionUseCase {
  execute(dto: CreateTestDefinitionDto): Promise<TestDefinition>;
}
