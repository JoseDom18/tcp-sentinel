import axios from "axios";
import { apiClient, getErrorMessage } from "../../../../../shared/api";
import type { Auxiliary, CreateAuxiliaryPayload } from "../../../domain/Auxiliary";
import type { CreateAuxiliaryApiPort } from "../../../application/port/out/CreateAuxiliaryApiPort";

export class CreateAuxiliaryApiAdapter implements CreateAuxiliaryApiPort {
  async createAuxiliary(payload: CreateAuxiliaryPayload): Promise<Auxiliary> {
    try {
      const response = await apiClient.post<Auxiliary>("/auxiliary", payload);
      return response.data;
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 409) {
        throw new Error("An auxiliary with this name already exists");
      }
      throw new Error(getErrorMessage(err, "Failed to create auxiliary"));
    }
  }
}

export const createAuxiliaryApiAdapter = new CreateAuxiliaryApiAdapter();
