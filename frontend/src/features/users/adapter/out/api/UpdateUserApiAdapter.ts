import { apiClient } from '../../../../../shared/api';
import type { UpdateUserPayload } from '../../../domain/User';
import type { UpdateUserApiPort } from '../../../application/port/out/UpdateUserApiPort';

export class UpdateUserApiAdapter implements UpdateUserApiPort {
  async updateUser(id: string, payload: UpdateUserPayload): Promise<void> {
    await apiClient.put(`/users/${id}`, payload);
  }
}
export const updateUserApiAdapter = new UpdateUserApiAdapter();
