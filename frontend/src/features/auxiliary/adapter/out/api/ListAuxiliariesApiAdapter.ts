import type { Auxiliary } from "../../../domain/Auxiliary";
import type { ListAuxiliariesApiPort } from "../../../application/port/out/ListAuxiliariesApiPort";

export class ListAuxiliariesApiAdapter implements ListAuxiliariesApiPort {
  async listAuxiliaries(): Promise<Auxiliary[]> {
    const response = await fetch("/api/auxiliary");
    
    if (!response.ok) {
      throw new Error(`Failed to list auxiliaries: ${response.statusText}`);
    }
    
    return response.json();
  }
}

export const listAuxiliariesApiAdapter = new ListAuxiliariesApiAdapter();
