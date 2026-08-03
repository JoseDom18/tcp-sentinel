import { apiClient } from '../../../shared/api';


export const AuthApiClient = {
  login: async (username: string, password: string): Promise<void> => {
    await apiClient.post('/auth/login', { username, password });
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
      // Disparar evento global para desloguear al usuario
      window.dispatchEvent(new Event('auth:unauthorized'));
    }
    return Promise.reject(error);
  }
);
