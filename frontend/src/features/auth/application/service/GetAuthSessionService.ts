import type { AuthUser } from '../../domain/types';
import type { GetAuthSessionUseCase } from '../port/in/GetAuthSessionUseCase';
import type { GetAuthSessionApiPort } from '../port/out/GetAuthSessionApiPort';
import { getAuthSessionApiClient } from '../../adapter/out/api/GetAuthSessionApiClient';

export class GetAuthSessionService implements GetAuthSessionUseCase {
  private readonly apiPort: GetAuthSessionApiPort;

  constructor(apiPort: GetAuthSessionApiPort = getAuthSessionApiClient) {
    this.apiPort = apiPort;
  }

  async execute(): Promise<AuthUser> {
    return this.apiPort.getMe();
  }
}

export const getAuthSessionService = new GetAuthSessionService();
