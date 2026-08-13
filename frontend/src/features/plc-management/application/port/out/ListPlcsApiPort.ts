import type { Plc } from '../../../domain/types';

export interface ListPlcsApiPort {
  listPlcs(): Promise<Plc[]>;
}
