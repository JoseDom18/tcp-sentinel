import { apiClient, getErrorMessage } from '../../../../shared/api';
import type { Plc } from '../../domain/types';
import type { RegisterPlcApiPort } from '../../application/port/out/RegisterPlcApiPort';

export class DefaultRegisterPlcApiClient implements RegisterPlcApiPort {
  async registerPlc(plc: Plc): Promise<Plc> {
    try {
      const response = await apiClient.post<Plc>('/plcs', plc);
      return response.data;
    } catch (err) {
      throw new Error(getErrorMessage(err, 'Error al registrar el PLC'));
    }
  }
}

export const registerPlcApiClient = new DefaultRegisterPlcApiClient();
