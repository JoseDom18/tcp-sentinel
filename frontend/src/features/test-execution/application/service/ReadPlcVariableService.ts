import type { ReadPlcVariableUseCase } from '../port/in/ReadPlcVariableUseCase';
import type { ReadPlcVariableApiPort } from '../port/out/ReadPlcVariableApiPort';
import { testExecutionApiClient } from '../../adapter/out/api/TestExecutionApiClient';

export class ReadPlcVariableService implements ReadPlcVariableUseCase {
  private readonly apiPort: ReadPlcVariableApiPort;

  constructor(apiPort: ReadPlcVariableApiPort = testExecutionApiClient) {
    this.apiPort = apiPort;
  }

  async execute(plcId: string, variableAddress: string): Promise<{ value: string; timestamp: string }> {
    if (!plcId || !variableAddress) {
      throw new Error('PlcId y dirección de variable son requeridos.');
    }
    return this.apiPort.readPlcVariable(plcId, variableAddress);
  }
}

export const readPlcVariableService = new ReadPlcVariableService();
