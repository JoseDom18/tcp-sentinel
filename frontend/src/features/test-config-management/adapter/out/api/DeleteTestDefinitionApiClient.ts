import { apiClient } from '../../../../../shared/api';
import type { DeleteTestDefinitionApiPort } from '../../../application/port/out/DeleteTestDefinitionApiPort';

export class DeleteTestDefinitionApiClient implements DeleteTestDefinitionApiPort {
  async deleteTestDefinition(id: string): Promise<void> {
    await apiClient.delete(`/v1/test-definitions/${id}`);
  }
}

export const deleteTestDefinitionApiClient = new DeleteTestDefinitionApiClient();
