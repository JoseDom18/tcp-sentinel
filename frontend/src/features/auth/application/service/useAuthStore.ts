import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AuthUser, LoginCredentials } from '../../domain/types';
import { loginService } from './LoginService';
import { logoutService } from './LogoutService';
import { getAuthSessionService } from './GetAuthSessionService';

export interface AuthState {
  isAuthenticated: boolean;
  userId: string | null;
  username: string | null;
  fullName: string | null;
  role: string | null;
  user: AuthUser | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  checkAuthSession: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      userId: null,
      username: null,
      fullName: null,
      role: null,
      user: null,

      login: async (credentials: LoginCredentials) => {
        const authUser = await loginService.execute(credentials);
        set({
          isAuthenticated: true,
          userId: authUser.id,
          username: authUser.username,
          fullName: authUser.fullName,
          role: authUser.role,
          user: authUser,
        });
      },

      logout: async () => {
        try {
          await logoutService.execute();
        } finally {
          set({
            isAuthenticated: false,
            userId: null,
            username: null,
            fullName: null,
            role: null,
            user: null,
          });
        }
      },

      checkAuthSession: async () => {
        try {
          const authUser = await getAuthSessionService.execute();
          set({
            isAuthenticated: true,
            userId: authUser.id,
            username: authUser.username,
            fullName: authUser.fullName,
            role: authUser.role,
            user: authUser,
          });
        } catch {
          // If 401 or not authenticated, clear session
          set({
            isAuthenticated: false,
            userId: null,
            username: null,
            fullName: null,
            role: null,
            user: null,
          });
        }
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);
