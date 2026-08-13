import type { PlcConnectionStatus } from '../../domain/types';
import type { TestPlcConnectionsUseCase } from '../port/in/TestPlcConnectionsUseCase';
import type { TestPlcConnectionApiPort } from '../port/out/TestPlcConnectionApiPort';
import { testExecutionApiClient } from '../../adapter/out/api/TestExecutionApiClient';

export class TestPlcConnectionsService implements TestPlcConnectionsUseCase {
  private readonly apiPort: TestPlcConnectionApiPort;

  constructor(apiPort: TestPlcConnectionApiPort = testExecutionApiClient) {
    this.apiPort = apiPort;
  }

  async execute(plcId: string): Promise<PlcConnectionStatus> {
    if (!plcId) {
      throw new Error('PlcId es requerido para probar conexión.');
    }
    return this.apiPort.testPlcConnection(plcId);
  }
}

export const testPlcConnectionsService = new TestPlcConnectionsService();
