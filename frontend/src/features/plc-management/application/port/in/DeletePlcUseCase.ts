export interface DeletePlcUseCase {
  deletePlc(id: string): Promise<void>;
}
