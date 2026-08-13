import type { TestExecution, StartExecutionDto } from '../../../domain/types';

export interface StartExecutionSessionUseCase {
  execute(dto: StartExecutionDto): Promise<TestExecution>;
}
