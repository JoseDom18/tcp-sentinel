import { updateTestStatusApiClient } from '../../adapter/out/api/UpdateTestStatusApiClient';
import type { UpdateTestStatusApiPort } from '../port/out/UpdateTestStatusApiPort';
import type { UpdateTestStatusUseCase } from '../port/in/UpdateTestStatusUseCase';
import type { TestDefinition } from '../../domain/types';

export class UpdateTestStatusService implements UpdateTestStatusUseCase {
  private readonly apiPort: UpdateTestStatusApiPort;

  constructor(apiPort: UpdateTestStatusApiPort = updateTestStatusApiClient) {
    this.apiPort = apiPort;
  }

  async execute(id: string, status: string): Promise<TestDefinition> {
    return await this.apiPort.updateStatus(id, status);
  }
}

export const updateTestStatusService = new UpdateTestStatusService();
