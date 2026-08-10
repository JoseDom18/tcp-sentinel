import type { Plc } from '../../domain/types';

export interface UpdatePlcApiClient {
  updatePlc(id: string, plc: Plc): Promise<Plc>;
}

export class DefaultUpdatePlcApiClient implements UpdatePlcApiClient {
  private readonly baseUrl = '/api/plcs';

  async updatePlc(id: string, plc: Plc): Promise<Plc> {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(plc),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Unknown error' }));
      throw new Error(error.message || `HTTP error! status: ${response.status}`);
    }

    return response.json();
  }
}

export const updatePlcApiClient = new DefaultUpdatePlcApiClient();
