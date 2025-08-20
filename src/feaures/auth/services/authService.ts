import { apiClient } from '../../../shared/services/apiClient';
import type { LoginCredentials, User } from '../../../shared/types';
import type { LoginResponse } from '../types';

interface UserWithPassword extends User {
  password: string;
}

export const authService = {
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    try {
      const users = await apiClient.get<UserWithPassword[]>('/users');
      const user = users.find(
        (u) => u.email === credentials.email && u.password === credentials.password
      );

      if (!user) {
        throw new Error('Credenciales inválidas');
      }

      const token = `token_${user.id}_${Date.now()}`;

      return {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        },
        token,
      };
    } catch (error) {
      console.error('Error en el login:', error);
      throw new Error('Error en el login');
    }
  },

  validateToken: async (token: string): Promise<User> => {
    try {
      const tokenParts = token.split('_');
      if (tokenParts.length !== 3 || tokenParts[0] !== 'token') {
        throw new Error('Token inválido');
      }

      const userId = parseInt(tokenParts[1]);
      const users = await apiClient.get<UserWithPassword[]>('/users');
      const user = users.find((u) => u.id === userId);

      if (!user) {
        throw new Error('Usuario no encontrado');
      }

      return {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      };
    } catch (error) {
      console.error('Error al validar el token:', error);
      throw new Error('Token inválido');
    }
  },

  logout: (): void => {
    localStorage.removeItem('auth_token');
  },
};