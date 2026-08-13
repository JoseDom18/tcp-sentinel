import { apiClient, getErrorMessage } from '../../../../shared/api';
import type { Plc } from '../../domain/types';
import type { ListPlcsApiPort } from '../../application/port/out/ListPlcsApiPort';

export class DefaultListPlcsApiClient implements ListPlcsApiPort {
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
