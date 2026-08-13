import type { Plc } from '../../../domain/types';

export interface CreatePlcUseCase {
  createPlc(plc: Plc): Promise<Plc>;
}
