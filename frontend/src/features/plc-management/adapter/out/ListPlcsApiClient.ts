import { apiClient, getErrorMessage } from '../../../../shared/api';
import type { Plc } from '../../domain/types';

export interface ListPlcsApiClient {
  listPlcs(): Promise<Plc[]>;
}

export class DefaultListPlcsApiClient implements ListPlcsApiClient {
  async listPlcs(): Promise<Plc[]> {
    try {
      const response = await apiClient.get<Plc[]>('/plcs');
      return response.data;
    } catch (err) {
      throw new Error(getErrorMessage(err, 'Error al listar los PLCs'));
    }
  }
}

export const listPlcsApiClient = new DefaultListPlcsApiClient();
