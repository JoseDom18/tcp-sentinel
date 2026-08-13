import type { DeletePlcUseCase } from '../port/in/DeletePlcUseCase';
import type { DeletePlcApiPort } from '../port/out/DeletePlcApiPort';
import { deletePlcApiClient } from '../../adapter/out/DeletePlcApiClient';

export class DeletePlcService implements DeletePlcUseCase {
  private readonly apiPort: DeletePlcApiPort;

  constructor(apiPort: DeletePlcApiPort = deletePlcApiClient) {
    this.apiPort = apiPort;
  }

  async deletePlc(id: string): Promise<void> {
    return this.apiPort.deletePlc(id);
  }
}

export const deletePlcService = new DeletePlcService();
