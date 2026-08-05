import { apiClient } from '../../../../shared/api';
import type { UserResponse, UpdateUserRequest } from './UsersApiTypes';

export interface CreateUserRequest {
  userName: string;
  role: string;
}

export const UsersApi = {
  createUser: async (request: CreateUserRequest): Promise<void> => {
    await apiClient.post('/users', request);
  },

  claimAccount: async (request: any): Promise<void> => {
    await apiClient.post('/users/claim', request);
  },

  listUsers: async (): Promise<UserResponse[]> => {
    const response = await apiClient.get<UserResponse[]>('/users');
    return response.data;
  },

  updateUser: async (id: string, request: UpdateUserRequest): Promise<void> => {
    await apiClient.put(`/users/${id}`, request);
  },

  deleteUser: async (id: string): Promise<void> => {
    await apiClient.delete(`/users/${id}`);
  },

  activateUser: async (id: string): Promise<void> => {
    await apiClient.patch(`/users/${id}/activate`);
  },
};
