import type { DeleteAuxiliaryApiPort } from "../../../application/port/out/DeleteAuxiliaryApiPort";

export class DeleteAuxiliaryApiAdapter implements DeleteAuxiliaryApiPort {
  async deleteAuxiliary(id: string): Promise<void> {
    const response = await fetch(`/api/auxiliary/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("El auxiliar no fue encontrado.");
      }
      throw new Error(`Error al eliminar el auxiliar: ${response.statusText}`);
    }
  }
}

export const deleteAuxiliaryApiAdapter = new DeleteAuxiliaryApiAdapter();
