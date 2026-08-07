import type { ClaimAccountUseCase } from '../port/in/ClaimAccountUseCase';
import type { ClaimAccountApiPort } from '../port/out/ClaimAccountApiPort';
import { claimAccountApiAdapter } from '../../adapter/out/api/ClaimAccountApiAdapter';

export class ClaimAccountService implements ClaimAccountUseCase {
  private readonly apiPort: ClaimAccountApiPort;
  constructor(apiPort: ClaimAccountApiPort) {
    this.apiPort = apiPort;
  }
  async execute(payload: any): Promise<void> {
    return this.apiPort.claimAccount(payload);
  }
}
export const claimAccountService = new ClaimAccountService(claimAccountApiAdapter);
