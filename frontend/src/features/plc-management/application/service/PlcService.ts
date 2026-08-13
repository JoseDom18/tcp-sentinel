import type { Plc } from '../../domain/types';
import type { CreatePlcUseCase } from '../port/in/CreatePlcUseCase';
import type { RegisterPlcApiPort } from '../port/out/RegisterPlcApiPort';
import { registerPlcApiClient } from '../../adapter/out/RegisterPlcApiClient';

export class PlcService implements CreatePlcUseCase {
  private readonly apiPort: RegisterPlcApiPort;

  constructor(apiPort: RegisterPlcApiPort = registerPlcApiClient) {
    this.apiPort = apiPort;
  }

  async createPlc(plc: Plc): Promise<Plc> {
    if (plc.totalExpectedRegisters <= 0) {
      throw new Error('Total expected registers must be greater than 0');
    }
    return this.apiPort.registerPlc(plc);
  }
}

export const plcService = new PlcService();
