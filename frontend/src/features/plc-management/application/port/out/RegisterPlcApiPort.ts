import type { Plc } from '../../../domain/types';

export interface RegisterPlcApiPort {
  registerPlc(plc: Plc): Promise<Plc>;
}
