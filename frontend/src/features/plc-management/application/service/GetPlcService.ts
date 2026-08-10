import type { Plc } from '../../domain/types';
import { getPlcApiClient } from '../../adapter/out/GetPlcApiClient';
import type { GetPlcApiClient } from '../../adapter/out/GetPlcApiClient';

export class GetPlcService {
  private readonly apiClient: GetPlcApiClient;

  constructor(apiClient: GetPlcApiClient = getPlcApiClient) {
    this.apiClient = apiClient;
  }

  async getPlc(id: string): Promise<Plc> {
    return this.apiClient.getPlc(id);
  }
}

export const getPlcService = new GetPlcService();
