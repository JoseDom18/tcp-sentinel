import type { Plc } from '../../domain/types';
import { registerPlcApiClient } from '../../adapter/out/RegisterPlcApiClient';
import type { RegisterPlcApiClient } from '../../adapter/out/RegisterPlcApiClient';

export class PlcService {
  private readonly apiClient: RegisterPlcApiClient;

  constructor(apiClient: RegisterPlcApiClient = registerPlcApiClient) {
    this.apiClient = apiClient;
  }

  async createPlc(plc: Plc): Promise<Plc> {
    // We could add business validations here before sending
    if (plc.totalExpectedRegisters <= 0) {
      throw new Error('Total expected registers must be greater than 0');
    }
    
    return this.apiClient.registerPlc(plc);
  }
}

export const plcService = new PlcService();
