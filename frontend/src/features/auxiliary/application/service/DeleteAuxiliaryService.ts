import type { DeleteAuxiliaryUseCase } from "../port/in/DeleteAuxiliaryUseCase";
import type { DeleteAuxiliaryApiPort } from "../port/out/DeleteAuxiliaryApiPort";
import { deleteAuxiliaryApiAdapter } from "../../adapter/out/api/DeleteAuxiliaryApiAdapter";

export class DeleteAuxiliaryService implements DeleteAuxiliaryUseCase {
  private readonly apiPort: DeleteAuxiliaryApiPort;
  constructor(apiPort: DeleteAuxiliaryApiPort) {
    this.apiPort = apiPort;
  }

  async execute(id: string): Promise<void> {
    return this.apiPort.deleteAuxiliary(id);
  }
}

export const deleteAuxiliaryService = new DeleteAuxiliaryService(deleteAuxiliaryApiAdapter);
