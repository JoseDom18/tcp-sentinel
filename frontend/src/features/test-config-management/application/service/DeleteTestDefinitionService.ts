import type { DeleteTestDefinitionUseCase } from '../port/in/DeleteTestDefinitionUseCase';
import type { DeleteTestDefinitionApiPort } from '../port/out/DeleteTestDefinitionApiPort';
import { deleteTestDefinitionApiClient } from '../../adapter/out/api/DeleteTestDefinitionApiClient';

export class DeleteTestDefinitionService implements DeleteTestDefinitionUseCase {
  private readonly apiPort: DeleteTestDefinitionApiPort;

  constructor(apiPort: DeleteTestDefinitionApiPort = deleteTestDefinitionApiClient) {
    this.apiPort = apiPort;
  }

  async execute(id: string): Promise<void> {
    return this.apiPort.deleteTestDefinition(id);
  }
}

export const deleteTestDefinitionService = new DeleteTestDefinitionService();
