import axios from "axios";
import { apiClient, getErrorMessage } from "../../../../../shared/api";
import type { DeleteAuxiliaryApiPort } from "../../../application/port/out/DeleteAuxiliaryApiPort";

export class DeleteAuxiliaryApiAdapter implements DeleteAuxiliaryApiPort {
  async deleteAuxiliary(id: string): Promise<void> {
    try {
      await apiClient.delete(`/auxiliary/${id}`);
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 404) {
        throw new Error("El auxiliar no fue encontrado.");
      }
      throw new Error(getErrorMessage(err, "Error al eliminar el auxiliar"));
    }
  }
}

export const deleteAuxiliaryApiAdapter = new DeleteAuxiliaryApiAdapter();
