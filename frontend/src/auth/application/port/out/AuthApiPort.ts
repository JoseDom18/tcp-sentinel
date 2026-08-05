export interface AuthApiPort {
  login(username: string, password: string): Promise<{ username: string; role: string }>;
  logout(): Promise<void>;
}
