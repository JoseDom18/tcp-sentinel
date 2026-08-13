import type { Plc } from '../../../domain/types';

export interface GetPlcUseCase {
  getPlc(id: string): Promise<Plc>;
}
