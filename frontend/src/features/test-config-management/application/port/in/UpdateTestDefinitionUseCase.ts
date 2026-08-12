import type { TestDefinition, UpdateTestDefinitionDto } from '../../../domain/types';

export interface UpdateTestDefinitionUseCase {
  execute(id: string, dto: UpdateTestDefinitionDto): Promise<TestDefinition>;
}
