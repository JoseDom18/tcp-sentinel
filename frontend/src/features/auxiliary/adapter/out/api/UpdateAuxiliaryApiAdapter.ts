import axios from "axios";
import { apiClient, getErrorMessage } from "../../../../../shared/api";
import type { Auxiliary, UpdateAuxiliaryPayload } from "../../../domain/Auxiliary";
import type { UpdateAuxiliaryApiPort } from "../../../application/port/out/UpdateAuxiliaryApiPort";

export class UpdateAuxiliaryApiAdapter implements UpdateAuxiliaryApiPort {
  async updateAuxiliary(id: string, payload: UpdateAuxiliaryPayload): Promise<Auxiliary> {
    try {
      const response = await apiClient.put<Auxiliary>(`/auxiliary/${id}`, payload);
      return response.data;
    } catch (err) {
      if (axios.isAxiosError(err)) {
        if (err.response?.status === 409) {
          throw new Error("Ya existe otro auxiliar con ese nombre.");
        }
        if (err.response?.status === 404) {
          throw new Error("El auxiliar no fue encontrado.");
        }
      }
      throw new Error(getErrorMessage(err, "Error al actualizar el auxiliar"));
    }
  }
}

export const updateAuxiliaryApiAdapter = new UpdateAuxiliaryApiAdapter();
