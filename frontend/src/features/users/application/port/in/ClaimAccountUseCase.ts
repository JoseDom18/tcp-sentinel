export interface ClaimAccountUseCase {
  execute(payload: any): Promise<void>;
}
