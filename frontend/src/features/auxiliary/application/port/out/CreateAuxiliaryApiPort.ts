import type { Auxiliary, CreateAuxiliaryPayload } from "../../../domain/Auxiliary";

export interface CreateAuxiliaryApiPort {
  createAuxiliary(payload: CreateAuxiliaryPayload): Promise<Auxiliary>;
}
