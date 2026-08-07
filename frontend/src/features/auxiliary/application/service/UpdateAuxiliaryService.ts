import type { Auxiliary, UpdateAuxiliaryPayload } from "../../domain/Auxiliary";
import type { UpdateAuxiliaryUseCase } from "../port/in/UpdateAuxiliaryUseCase";
import type { UpdateAuxiliaryApiPort } from "../port/out/UpdateAuxiliaryApiPort";
import { updateAuxiliaryApiAdapter } from "../../adapter/out/api/UpdateAuxiliaryApiAdapter";

export class UpdateAuxiliaryService implements UpdateAuxiliaryUseCase {
  private readonly apiPort: UpdateAuxiliaryApiPort;
  constructor(apiPort: UpdateAuxiliaryApiPort) {
    this.apiPort = apiPort;
  }

  async execute(id: string, payload: UpdateAuxiliaryPayload): Promise<Auxiliary> {
    if (!payload.fullName || payload.fullName.trim() === "") {
      throw new Error("El nombre completo es obligatorio.");
    }
    return this.apiPort.updateAuxiliary(id, payload);
  }
}

export const updateAuxiliaryService = new UpdateAuxiliaryService(updateAuxiliaryApiAdapter);
