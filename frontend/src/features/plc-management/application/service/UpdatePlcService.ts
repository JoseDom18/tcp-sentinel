import type { Plc } from '../../domain/types';
import { updatePlcApiClient } from '../../adapter/out/UpdatePlcApiClient';
import type { UpdatePlcApiClient } from '../../adapter/out/UpdatePlcApiClient';

export class UpdatePlcService {
  private readonly apiClient: UpdatePlcApiClient;

  constructor(apiClient: UpdatePlcApiClient = updatePlcApiClient) {
    this.apiClient = apiClient;
  }

  async updatePlc(id: string, plc: Plc): Promise<Plc> {
    if (plc.totalExpectedRegisters <= 0) {
      throw new Error('Total expected registers must be greater than 0');
    }
    
    return this.apiClient.updatePlc(id, plc);
  }
}

export const updatePlcService = new UpdatePlcService();
