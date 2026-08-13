import type { Plc } from '../../domain/types';
import type { ListPlcsUseCase } from '../port/in/ListPlcsUseCase';
import type { ListPlcsApiPort } from '../port/out/ListPlcsApiPort';
import { listPlcsApiClient } from '../../adapter/out/ListPlcsApiClient';

export class ListPlcsService implements ListPlcsUseCase {
  private readonly apiPort: ListPlcsApiPort;

  constructor(apiPort: ListPlcsApiPort = listPlcsApiClient) {
    this.apiPort = apiPort;
  }

  async listPlcs(): Promise<Plc[]> {
    return this.apiPort.listPlcs();
  }
}

export const listPlcsService = new ListPlcsService();
