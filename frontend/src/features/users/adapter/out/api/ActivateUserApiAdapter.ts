import { apiClient } from '../../../../../shared/api';
import type { ActivateUserApiPort } from '../../../application/port/out/ActivateUserApiPort';

export class ActivateUserApiAdapter implements ActivateUserApiPort {
  async activateUser(id: string): Promise<void> {
    await apiClient.patch(`/users/${id}/activate`);
  }
}
export const activateUserApiAdapter = new ActivateUserApiAdapter();
