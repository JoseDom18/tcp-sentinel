import axios from 'axios';
import { apiClient, getErrorMessage } from '../../../../shared/api';

export interface DeletePlcApiClient {
  deletePlc(id: string): Promise<void>;
}

export class DefaultDeletePlcApiClient implements DeletePlcApiClient {
  async deletePlc(id: string): Promise<void> {
    try {
      await apiClient.delete(`/plcs/${id}`);
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 409) {
        throw new Error('No se puede eliminar el PLC porque está siendo usado en una configuración de prueba.');
      }
      throw new Error(getErrorMessage(err, 'Error al eliminar el PLC'));
    }
  }
}

export const deletePlcApiClient = new DefaultDeletePlcApiClient();
