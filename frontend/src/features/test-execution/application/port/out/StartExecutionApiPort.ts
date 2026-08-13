import type { TestExecution, StartExecutionDto } from '../../../domain/types';

export interface StartExecutionApiPort {
  startExecution(dto: StartExecutionDto): Promise<TestExecution>;
}
