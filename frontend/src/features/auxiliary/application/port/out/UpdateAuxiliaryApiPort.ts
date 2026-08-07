import type { Auxiliary, UpdateAuxiliaryPayload } from "../../../domain/Auxiliary";

export interface UpdateAuxiliaryApiPort {
  updateAuxiliary(id: string, payload: UpdateAuxiliaryPayload): Promise<Auxiliary>;
}
