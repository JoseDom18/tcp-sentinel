import { apiClient } from '../../../../shared/api';
import type { AuthApiPort } from '../../application/port/out/AuthApiPort';
import { useAuthStore } from '../../application/service/useAuthStore';

export const AuthApiClient: AuthApiPort = {
  login: async (username: string, password: string): Promise<{ username: string; role: string }> => {
    const response = await apiClient.post('/auth/login', { username, password });
    return response.data;
  },
  
  logout: async (): Promise<void> => {
    await apiClient.post('/auth/logout');
  },
  
  // Future method for getting the current user if needed, or decoding JWT
  // But since JWT is in HttpOnly cookie, we usually need an endpoint like /auth/me
  // For MVP, we will assume login succeeds and we just track auth state in context.
};

// Global interceptor for 401 Unauthorized
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Usar store de zustand para logout en lugar de evento global
      const store = useAuthStore.getState();
      if (store.isAuthenticated) {
        store.logout();
      }
    }
    return Promise.reject(error);
  }
);
