import { apiClient, getErrorMessage } from '../../../../shared/api';
import type { Plc } from '../../domain/types';
import type { UpdatePlcApiPort } from '../../application/port/out/UpdatePlcApiPort';

export class DefaultUpdatePlcApiClient implements UpdatePlcApiPort {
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
