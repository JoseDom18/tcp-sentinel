import { apiClient } from '../../../../../shared/api';
import type { User } from '../../../domain/User';
import type { ListUsersApiPort } from '../../../application/port/out/ListUsersApiPort';

export class ListUsersApiAdapter implements ListUsersApiPort {
  async listUsers(): Promise<User[]> {
    const response = await apiClient.get<User[]>('/users');
    return response.data;
  }
}
export const listUsersApiAdapter = new ListUsersApiAdapter();
