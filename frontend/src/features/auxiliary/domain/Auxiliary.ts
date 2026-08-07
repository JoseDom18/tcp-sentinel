/**
 * Domain entity representing an Auxiliary in the TCP Sentinel frontend.
 */
export interface Auxiliary {
  id: string;
  fullName: string;
  isActive: boolean;
  createdAt: string;
  modifiedAt: string;
}

/**
 * Type for creating a new Auxiliary.
 * The backend handles id, isActive, and timestamps.
 */
export interface CreateAuxiliaryPayload {
  fullName: string;
}

/**
 * Type for updating an existing Auxiliary.
 */
export interface UpdateAuxiliaryPayload {
  fullName: string;
  isActive: boolean;
}
