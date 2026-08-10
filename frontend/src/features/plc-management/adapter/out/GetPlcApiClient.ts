import type { Plc } from '../../domain/types';

export interface GetPlcApiClient {
  getPlc(id: string): Promise<Plc>;
}

export class DefaultGetPlcApiClient implements GetPlcApiClient {
  private readonly baseUrl = '/api/plcs';

  async getPlc(id: string): Promise<Plc> {
    const response = await fetch(`${this.baseUrl}/${id}`);

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Unknown error' }));
      throw new Error(error.message || `HTTP error! status: ${response.status}`);
    }

    return response.json();
  }
}

export const getPlcApiClient = new DefaultGetPlcApiClient();
