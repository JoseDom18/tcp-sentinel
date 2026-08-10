import { deletePlcApiClient } from '../../adapter/out/DeletePlcApiClient';
import type { DeletePlcApiClient } from '../../adapter/out/DeletePlcApiClient';

export class DeletePlcService {
  private readonly apiClient: DeletePlcApiClient;

  constructor(apiClient: DeletePlcApiClient = deletePlcApiClient) {
    this.apiClient = apiClient;
  }

  async deletePlc(id: string): Promise<void> {
    return this.apiClient.deletePlc(id);
  }
}

export const deletePlcService = new DeletePlcService();
