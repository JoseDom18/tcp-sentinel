import type { Auxiliary, UpdateAuxiliaryPayload } from "../../../domain/Auxiliary";

export interface UpdateAuxiliaryUseCase {
  execute(id: string, payload: UpdateAuxiliaryPayload): Promise<Auxiliary>;
}
