import { apiClient } from '../../../../../shared/api';
import type { ClaimAccountApiPort } from '../../../application/port/out/ClaimAccountApiPort';

export class ClaimAccountApiAdapter implements ClaimAccountApiPort {
  async claimAccount(payload: any): Promise<void> {
    await apiClient.post('/users/claim', payload);
  }
}
export const claimAccountApiAdapter = new ClaimAccountApiAdapter();
