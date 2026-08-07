import { apiClient } from '../../../../../shared/api';
import type { DeleteUserApiPort } from '../../../application/port/out/DeleteUserApiPort';

export class DeleteUserApiAdapter implements DeleteUserApiPort {
  async deleteUser(id: string): Promise<void> {
    await apiClient.delete(`/users/${id}`);
  }
}
export const deleteUserApiAdapter = new DeleteUserApiAdapter();
