import type { Auxiliary } from "../../../domain/Auxiliary";

export interface ListAuxiliariesUseCase {
  execute(): Promise<Auxiliary[]>;
}
