import type { Plc } from '../../domain/types';
import type { GetPlcUseCase } from '../port/in/GetPlcUseCase';
import type { GetPlcApiPort } from '../port/out/GetPlcApiPort';
import { getPlcApiClient } from '../../adapter/out/GetPlcApiClient';

export class GetPlcService implements GetPlcUseCase {
  private readonly apiPort: GetPlcApiPort;

  constructor(apiPort: GetPlcApiPort = getPlcApiClient) {
    this.apiPort = apiPort;
  }

  async getPlc(id: string): Promise<Plc> {
    return this.apiPort.getPlc(id);
  }
}

export const getPlcService = new GetPlcService();
