import type { LogoutUseCase } from '../port/in/LogoutUseCase';
import type { LogoutApiPort } from '../port/out/LogoutApiPort';
import { logoutApiClient } from '../../adapter/out/api/LogoutApiClient';

export class LogoutService implements LogoutUseCase {
  private readonly apiPort: LogoutApiPort;

  constructor(apiPort: LogoutApiPort = logoutApiClient) {
    this.apiPort = apiPort;
  }

  async execute(): Promise<void> {
    return this.apiPort.logout();
  }
}

export const logoutService = new LogoutService();
