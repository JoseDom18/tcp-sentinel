import { apiClient } from '../../../../../shared/api';
import type { AuthUser, LoginCredentials, LoginResponseDto } from '../../../domain/types';
import type { LoginApiPort } from '../../../application/port/out/LoginApiPort';

export class LoginApiClient implements LoginApiPort {
  async login(credentials: LoginCredentials): Promise<AuthUser> {
    const response = await apiClient.post<LoginResponseDto>('/auth/login', credentials);
    const data = response.data;
    return {
      id: data.id,
      username: data.username,
      fullName: data.fullName || data.username,
      role: data.role,
    };
  }
}

export const loginApiClient = new LoginApiClient();
