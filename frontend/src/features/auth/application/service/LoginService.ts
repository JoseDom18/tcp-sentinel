import type { AuthUser, LoginCredentials } from '../../domain/types';
import type { LoginUseCase } from '../port/in/LoginUseCase';
import type { LoginApiPort } from '../port/out/LoginApiPort';
import { loginApiClient } from '../../adapter/out/api/LoginApiClient';

export class LoginService implements LoginUseCase {
  private readonly apiPort: LoginApiPort;

  constructor(apiPort: LoginApiPort = loginApiClient) {
    this.apiPort = apiPort;
  }

  async execute(credentials: LoginCredentials): Promise<AuthUser> {
    if (!credentials.username || !credentials.username.trim()) {
      throw new Error('El nombre de usuario es requerido.');
    }
    if (!credentials.password || !credentials.password.trim()) {
      throw new Error('La contraseña es requerida.');
    }
    return this.apiPort.login(credentials);
  }
}

export const loginService = new LoginService();
