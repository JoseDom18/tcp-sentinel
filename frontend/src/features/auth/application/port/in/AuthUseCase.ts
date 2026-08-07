export interface AuthUseCase {
  isAuthenticated: boolean;
  username: string | null;
  role: string | null;
  login: (u: string, p: string) => Promise<void>;
  logout: () => Promise<void>;
}
