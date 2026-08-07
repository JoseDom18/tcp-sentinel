import type { Auxiliary } from "../../../domain/Auxiliary";

export interface ListAuxiliariesApiPort {
  listAuxiliaries(): Promise<Auxiliary[]>;
}
