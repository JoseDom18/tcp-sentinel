import type { CreateUserPayload } from '../../domain/User';
import type { CreateUserUseCase } from '../port/in/CreateUserUseCase';
import type { CreateUserApiPort } from '../port/out/CreateUserApiPort';
import { createUserApiAdapter } from '../../adapter/out/api/CreateUserApiAdapter';

export class CreateUserService implements CreateUserUseCase {
  private readonly apiPort: CreateUserApiPort;
  constructor(apiPort: CreateUserApiPort) {
    this.apiPort = apiPort;
  }
  async execute(payload: CreateUserPayload): Promise<void> {
    return this.apiPort.createUser(payload);
  }
}
export const createUserService = new CreateUserService(createUserApiAdapter);
