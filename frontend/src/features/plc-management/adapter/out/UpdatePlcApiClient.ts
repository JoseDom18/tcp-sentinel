import { apiClient, getErrorMessage } from '../../../../shared/api';
import type { Plc } from '../../domain/types';

export interface UpdatePlcApiClient {
  updatePlc(id: string, plc: Plc): Promise<Plc>;
}

export class DefaultUpdatePlcApiClient implements UpdatePlcApiClient {
  async updatePlc(id: string, plc: Plc): Promise<Plc> {
    try {
      const response = await apiClient.put<Plc>(`/plcs/${id}`, plc);
      return response.data;
    } catch (err) {
      throw new Error(getErrorMessage(err, 'Error al actualizar el PLC'));
    }
  }
}

export const updatePlcApiClient = new DefaultUpdatePlcApiClient();
