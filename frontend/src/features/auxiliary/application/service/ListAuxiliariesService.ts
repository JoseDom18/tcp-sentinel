import type { Auxiliary } from "../../domain/Auxiliary";
import type { ListAuxiliariesUseCase } from "../port/in/ListAuxiliariesUseCase";
import type { ListAuxiliariesApiPort } from "../port/out/ListAuxiliariesApiPort";
import { listAuxiliariesApiAdapter } from "../../adapter/out/api/ListAuxiliariesApiAdapter";

export class ListAuxiliariesService implements ListAuxiliariesUseCase {
  private readonly apiPort: ListAuxiliariesApiPort;
  constructor(apiPort: ListAuxiliariesApiPort) {
    this.apiPort = apiPort;
  }

  async execute(): Promise<Auxiliary[]> {
    return this.apiPort.listAuxiliaries();
  }
}

export const listAuxiliariesService = new ListAuxiliariesService(listAuxiliariesApiAdapter);
