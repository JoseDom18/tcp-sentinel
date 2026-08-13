import type { Plc } from '../../domain/types';
import type { UpdatePlcUseCase } from '../port/in/UpdatePlcUseCase';
import type { UpdatePlcApiPort } from '../port/out/UpdatePlcApiPort';
import { updatePlcApiClient } from '../../adapter/out/UpdatePlcApiClient';

export class UpdatePlcService implements UpdatePlcUseCase {
  private readonly apiPort: UpdatePlcApiPort;

  constructor(apiPort: UpdatePlcApiPort = updatePlcApiClient) {
    this.apiPort = apiPort;
  }

  async updatePlc(id: string, plc: Plc): Promise<Plc> {
    if (plc.totalExpectedRegisters <= 0) {
      throw new Error('Total expected registers must be greater than 0');
    }
    return this.apiPort.updatePlc(id, plc);
  }
}

export const updatePlcService = new UpdatePlcService();
