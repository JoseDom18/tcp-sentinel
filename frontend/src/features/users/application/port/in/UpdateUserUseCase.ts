import type { UpdateUserPayload } from '../../../domain/User';
export interface UpdateUserUseCase {
  execute(id: string, payload: UpdateUserPayload): Promise<void>;
}
