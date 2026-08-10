import type { Plc } from '../../domain/types';

export interface ListPlcsApiClient {
  listPlcs(): Promise<Plc[]>;
}

export class DefaultListPlcsApiClient implements ListPlcsApiClient {
  private readonly baseUrl = '/api/plcs';

  async listPlcs(): Promise<Plc[]> {
    const response = await fetch(this.baseUrl);

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Unknown error' }));
      throw new Error(error.message || `HTTP error! status: ${response.status}`);
    }

    return response.json();
  }
}

export const listPlcsApiClient = new DefaultListPlcsApiClient();
