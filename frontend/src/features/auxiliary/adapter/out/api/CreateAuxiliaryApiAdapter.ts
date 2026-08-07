import type { Auxiliary, CreateAuxiliaryPayload } from "../../../domain/Auxiliary";
import type { CreateAuxiliaryApiPort } from "../../../application/port/out/CreateAuxiliaryApiPort";

export class CreateAuxiliaryApiAdapter implements CreateAuxiliaryApiPort {
  async createAuxiliary(payload: CreateAuxiliaryPayload): Promise<Auxiliary> {
    const response = await fetch("/api/auxiliary", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      if (response.status === 409) {
        throw new Error("An auxiliary with this name already exists");
      }
      throw new Error(`Failed to create auxiliary: ${response.statusText}`);
    }

    return response.json();
  }
}

export const createAuxiliaryApiAdapter = new CreateAuxiliaryApiAdapter();
