import type { Auxiliary, CreateAuxiliaryPayload } from "../../../domain/Auxiliary";

export interface CreateAuxiliaryUseCase {
  execute(payload: CreateAuxiliaryPayload): Promise<Auxiliary>;
}
