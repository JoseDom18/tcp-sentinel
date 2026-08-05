import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AuthUseCase } from '../port/in/AuthUseCase';
import { AuthApiClient } from '../../adapter/out/AuthApiClient';

export const useAuthStore = create<AuthUseCase>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      username: null,
      role: null,

      login: async (u: string, p: string) => {
        const result = await AuthApiClient.login(u, p);
        set({
          isAuthenticated: true,
          username: result.username,
          role: result.role,
        });
      },

      logout: async () => {
        try {
          await AuthApiClient.logout();
        } finally {
          set({
            isAuthenticated: false,
            username: null,
            role: null,
          });
        }
      },
    }),
    {
      name: 'auth-storage', // name of the item in the storage (must be unique)
      // by default, it uses localStorage
    }
  )
);
