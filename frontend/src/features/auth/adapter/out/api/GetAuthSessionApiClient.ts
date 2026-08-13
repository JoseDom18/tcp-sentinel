import { apiClient } from '../../../../../shared/api';
import type { AuthUser, LoginResponseDto } from '../../../domain/types';
import type { GetAuthSessionApiPort } from '../../../application/port/out/GetAuthSessionApiPort';

export class GetAuthSessionApiClient implements GetAuthSessionApiPort {
  async getMe(): Promise<AuthUser> {
    const response = await apiClient.get<LoginResponseDto>('/auth/me');
    const data = response.data;
    return {
      id: data.id,
      username: data.username,
      fullName: data.fullName || data.username,
      role: data.role,
    };
  }
}

export const getAuthSessionApiClient = new GetAuthSessionApiClient();
