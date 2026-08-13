import { apiClient } from '../../../../../shared/api';
import type { LogoutApiPort } from '../../../application/port/out/LogoutApiPort';

export class LogoutApiClient implements LogoutApiPort {
  async logout(): Promise<void> {
    await apiClient.post('/auth/logout');
  }
}

export const logoutApiClient = new LogoutApiClient();
