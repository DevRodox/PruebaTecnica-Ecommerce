import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../../../app/store';
import { loginUser, logout, clearError, restoreSession } from '../store/authSlice';
import type { LoginCredentials } from '../../../shared/types';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, token, isAuthenticated, loading, error } = useAppSelector(
    (state) => state.auth
  );

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      const result = await dispatch(loginUser(credentials));
      return result.type === 'auth/login/fulfilled';
    },
    [dispatch]
  );

  const logoutUser = useCallback(() => {
    dispatch(logout());
  }, [dispatch]);

  const clearAuthError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  const checkAuthStatus = useCallback(async () => {
    if (token && !isAuthenticated) {
      await dispatch(restoreSession());
    }
  }, [dispatch, token, isAuthenticated]);

  return {
    user,
    token,
    isAuthenticated,
    loading,
    error,
    
    login,
    logout: logoutUser,
    clearError: clearAuthError,
    checkAuthStatus,
  };
};