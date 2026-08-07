import { apiClient } from '../../../../../shared/api';
import type { CreateUserPayload } from '../../../domain/User';
import type { CreateUserApiPort } from '../../../application/port/out/CreateUserApiPort';

export class CreateUserApiAdapter implements CreateUserApiPort {
  async createUser(payload: CreateUserPayload): Promise<void> {
    await apiClient.post('/users', payload);
  }
}
export const createUserApiAdapter = new CreateUserApiAdapter();
