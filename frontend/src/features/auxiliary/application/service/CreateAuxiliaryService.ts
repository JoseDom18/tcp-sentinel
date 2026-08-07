import type { Auxiliary, CreateAuxiliaryPayload } from "../../domain/Auxiliary";
import type { CreateAuxiliaryUseCase } from "../port/in/CreateAuxiliaryUseCase";
import type { CreateAuxiliaryApiPort } from "../port/out/CreateAuxiliaryApiPort";
import { createAuxiliaryApiAdapter } from "../../adapter/out/api/CreateAuxiliaryApiAdapter";

export class CreateAuxiliaryService implements CreateAuxiliaryUseCase {
  private readonly apiPort: CreateAuxiliaryApiPort;
  constructor(apiPort: CreateAuxiliaryApiPort) {
    this.apiPort = apiPort;
  }

  async execute(payload: CreateAuxiliaryPayload): Promise<Auxiliary> {
    if (!payload.fullName || payload.fullName.trim() === "") {
      throw new Error("Full name cannot be empty");
    }
    return this.apiPort.createAuxiliary(payload);
  }
}

export const createAuxiliaryService = new CreateAuxiliaryService(createAuxiliaryApiAdapter);
