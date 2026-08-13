import type { Plc } from '../../../domain/types';

export interface ListPlcsUseCase {
  listPlcs(): Promise<Plc[]>;
}
