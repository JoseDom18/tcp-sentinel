import { apiClient, getErrorMessage } from "../../../../../shared/api";
import type { Auxiliary } from "../../../domain/Auxiliary";
import type { ListAuxiliariesApiPort } from "../../../application/port/out/ListAuxiliariesApiPort";

export class ListAuxiliariesApiAdapter implements ListAuxiliariesApiPort {
  async listAuxiliaries(): Promise<Auxiliary[]> {
    try {
      const response = await apiClient.get<Auxiliary[]>("/auxiliary");
      return response.data;
    } catch (err) {
      throw new Error(getErrorMessage(err, "Failed to list auxiliaries"));
    }
  }
}

export const listAuxiliariesApiAdapter = new ListAuxiliariesApiAdapter();
