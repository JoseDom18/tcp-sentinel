import type { ActivateUserUseCase } from '../port/in/ActivateUserUseCase';
import type { ActivateUserApiPort } from '../port/out/ActivateUserApiPort';
import { activateUserApiAdapter } from '../../adapter/out/api/ActivateUserApiAdapter';

export class ActivateUserService implements ActivateUserUseCase {
  private readonly apiPort: ActivateUserApiPort;
  constructor(apiPort: ActivateUserApiPort) {
    this.apiPort = apiPort;
  }
  async execute(id: string): Promise<void> {
    return this.apiPort.activateUser(id);
  }
}
export const activateUserService = new ActivateUserService(activateUserApiAdapter);
