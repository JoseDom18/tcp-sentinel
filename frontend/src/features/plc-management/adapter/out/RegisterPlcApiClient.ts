import type { Plc } from '../../domain/types';

export interface RegisterPlcApiClient {
  registerPlc(plc: Plc): Promise<Plc>;
}

export class DefaultRegisterPlcApiClient implements RegisterPlcApiClient {
  private readonly baseUrl = '/api/plcs';

  async registerPlc(plc: Plc): Promise<Plc> {
    const response = await fetch(this.baseUrl, {
      method: 'POST',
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

export const registerPlcApiClient = new DefaultRegisterPlcApiClient();
