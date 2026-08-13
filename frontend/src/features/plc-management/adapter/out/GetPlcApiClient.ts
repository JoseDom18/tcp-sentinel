import { apiClient, getErrorMessage } from '../../../../shared/api';
import type { Plc } from '../../domain/types';
import type { GetPlcApiPort } from '../../application/port/out/GetPlcApiPort';

export class DefaultGetPlcApiClient implements GetPlcApiPort {
  async getPlc(id: string): Promise<Plc> {
    try {
      const response = await apiClient.get<Plc>(`/plcs/${id}`);
      return response.data;
    } catch (err) {
      throw new Error(getErrorMessage(err, 'Error al obtener el PLC'));
    }
  }
}

export const getPlcApiClient = new DefaultGetPlcApiClient();
