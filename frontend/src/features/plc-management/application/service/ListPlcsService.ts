import type { Plc } from '../../domain/types';
import { listPlcsApiClient } from '../../adapter/out/ListPlcsApiClient';
import type { ListPlcsApiClient } from '../../adapter/out/ListPlcsApiClient';

export class ListPlcsService {
  private readonly apiClient: ListPlcsApiClient;

  constructor(apiClient: ListPlcsApiClient = listPlcsApiClient) {
    this.apiClient = apiClient;
  }

  async listPlcs(): Promise<Plc[]> {
    return this.apiClient.listPlcs();
  }
}

export const listPlcsService = new ListPlcsService();
