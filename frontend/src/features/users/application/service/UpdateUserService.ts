import type { UpdateUserPayload } from '../../domain/User';
import type { UpdateUserUseCase } from '../port/in/UpdateUserUseCase';
import type { UpdateUserApiPort } from '../port/out/UpdateUserApiPort';
import { updateUserApiAdapter } from '../../adapter/out/api/UpdateUserApiAdapter';

export class UpdateUserService implements UpdateUserUseCase {
  private readonly apiPort: UpdateUserApiPort;
  constructor(apiPort: UpdateUserApiPort) {
    this.apiPort = apiPort;
  }
  async execute(id: string, payload: UpdateUserPayload): Promise<void> {
    return this.apiPort.updateUser(id, payload);
  }
}
export const updateUserService = new UpdateUserService(updateUserApiAdapter);
