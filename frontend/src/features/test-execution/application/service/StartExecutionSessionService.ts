import type { TestExecution, StartExecutionDto } from '../../domain/types';
import type { StartExecutionSessionUseCase } from '../port/in/StartExecutionSessionUseCase';
import type { StartExecutionApiPort } from '../port/out/StartExecutionApiPort';
import { testExecutionApiClient } from '../../adapter/out/api/TestExecutionApiClient';

export class StartExecutionSessionService implements StartExecutionSessionUseCase {
  private readonly apiPort: StartExecutionApiPort;

  constructor(apiPort: StartExecutionApiPort = testExecutionApiClient) {
    this.apiPort = apiPort;
  }

  async execute(dto: StartExecutionDto): Promise<TestExecution> {
    if (!dto.testDefinitionId) {
      throw new Error('TestDefinitionId es requerido para iniciar la sesión de prueba.');
    }
    return this.apiPort.startExecution(dto);
  }
}

export const startExecutionSessionService = new StartExecutionSessionService();
