import { updateTestStatusApiClient } from '../../adapter/out/api/UpdateTestStatusApiClient';
import type { TestDefinition } from '../../domain/types';

export class UpdateTestStatusService {
  async execute(id: string, status: string): Promise<TestDefinition> {
    return await updateTestStatusApiClient.updateStatus(id, status);
  }
}

export const updateTestStatusService = new UpdateTestStatusService();
