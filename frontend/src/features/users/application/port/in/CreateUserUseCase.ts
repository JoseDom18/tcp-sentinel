import type { CreateUserPayload } from '../../../domain/User';
export interface CreateUserUseCase {
  execute(payload: CreateUserPayload): Promise<void>;
}
