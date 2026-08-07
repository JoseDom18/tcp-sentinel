import type { Auxiliary, UpdateAuxiliaryPayload } from "../../../domain/Auxiliary";
import type { UpdateAuxiliaryApiPort } from "../../../application/port/out/UpdateAuxiliaryApiPort";

export class UpdateAuxiliaryApiAdapter implements UpdateAuxiliaryApiPort {
  async updateAuxiliary(id: string, payload: UpdateAuxiliaryPayload): Promise<Auxiliary> {
    const response = await fetch(`/api/auxiliary/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      if (response.status === 409) {
        throw new Error("Ya existe otro auxiliar con ese nombre.");
      }
      if (response.status === 404) {
        throw new Error("El auxiliar no fue encontrado.");
      }
      throw new Error(`Error al actualizar el auxiliar: ${response.statusText}`);
    }

    return response.json();
  }
}

export const updateAuxiliaryApiAdapter = new UpdateAuxiliaryApiAdapter();
