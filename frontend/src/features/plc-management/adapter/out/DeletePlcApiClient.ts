export interface DeletePlcApiClient {
  deletePlc(id: string): Promise<void>;
}

export class DefaultDeletePlcApiClient implements DeletePlcApiClient {
  private readonly baseUrl = '/api/plcs';

  async deletePlc(id: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      if (response.status === 409) {
          throw new Error('No se puede eliminar el PLC porque está siendo usado en una configuración de prueba.');
      }
      const error = await response.json().catch(() => ({ message: 'Unknown error' }));
      throw new Error(error.message || `HTTP error! status: ${response.status}`);
    }
  }
}

export const deletePlcApiClient = new DefaultDeletePlcApiClient();
