/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authService } from '../services/authService';
import { AuthUserResponse, UserRole, UserDTO } from '../types';
import { STORAGE_TOKEN_KEY, STORAGE_USER_KEY } from '../config/constants';

interface AuthContextType {
  user: AuthUserResponse | null;
  isAuthenticated: boolean;
  token: string | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<AuthUserResponse>;
  register: (userData: any) => Promise<AuthUserResponse>;
  logout: () => void;
  hasRole: (roles: UserRole[]) => boolean;
  updateCurrentUserState: (updatedUser: AuthUserResponse) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUserResponse | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Auto Login Check — refresh stored user from backend if possible
  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem(STORAGE_TOKEN_KEY);
      const storedUser = localStorage.getItem(STORAGE_USER_KEY);

      if (storedToken && storedUser) {
        try {
          setToken(storedToken);
          const parsed = JSON.parse(storedUser) as any;

          // optimistic set
          setUser(parsed as AuthUserResponse);

          // attempt to refresh user from backend (ensure token is used by axios interceptor)
          try {
            const { userService } = await import('../services/userService');
            const refreshed = await userService.getUserById(parsed.id);
            // normalize refreshed user shape into AuthUserResponse-like object
            const normalized: any = {
              id: String(refreshed.id),
              firstName: refreshed.firstName,
              lastName: refreshed.lastName,
              email: refreshed.email,
              age: refreshed.age,
              roleName: refreshed.roleName || refreshed.role,
            };
            setUser(normalized as AuthUserResponse);
            localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(normalized));
          } catch (inner) {
            // if refresh fails, keep optimistic parsed user but continue
            console.warn('Failed to refresh stored user from backend', inner);
          }
        } catch (err) {
          console.error('Auto login verification failed, clearing session', err);
          localStorage.removeItem(STORAGE_TOKEN_KEY);
          localStorage.removeItem(STORAGE_USER_KEY);
          setToken(null);
          setUser(null);
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (username: string, password: string): Promise<AuthUserResponse> => {
    setLoading(true);
    try {
      const res = await authService.login(username, password);
      // Backend returns { token, tokenType, user }
      const receivedToken = res.token;
      const rawUser = res.user as any;

      // normalize backend user shape (supports fullName or firstName/lastName)
      const normalized: any = {
        id: String(rawUser.id),
        firstName: rawUser.firstName || (rawUser.fullName ? rawUser.fullName.split(' ')[0] : ''),
        lastName: rawUser.lastName || (rawUser.fullName ? rawUser.fullName.split(' ').slice(1).join(' ') : ''),
        email: rawUser.email,
        age: rawUser.age,
        roleName: rawUser.roleName || rawUser.role,
      };

      setToken(receivedToken);
      setUser(normalized as AuthUserResponse);
      localStorage.setItem(STORAGE_TOKEN_KEY, receivedToken);
      localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(normalized));
      return normalized as AuthUserResponse;
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData: any): Promise<AuthUserResponse> => {
    setLoading(true);
    try {
      const res = await authService.register(userData);
      const receivedToken = res.token;
      const rawUser = res.user as any;
      const normalized: any = {
        id: String(rawUser.id),
        firstName: rawUser.firstName || (rawUser.fullName ? rawUser.fullName.split(' ')[0] : ''),
        lastName: rawUser.lastName || (rawUser.fullName ? rawUser.fullName.split(' ').slice(1).join(' ') : ''),
        email: rawUser.email,
        age: rawUser.age,
        roleName: rawUser.roleName || rawUser.role,
      };

      setToken(receivedToken);
      setUser(normalized as AuthUserResponse);
      localStorage.setItem(STORAGE_TOKEN_KEY, receivedToken);
      localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(normalized));
      return normalized as AuthUserResponse;
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem(STORAGE_TOKEN_KEY);
    localStorage.removeItem(STORAGE_USER_KEY);
  };

  const hasRole = (roles: UserRole[]): boolean => {
    if (!user) return false;
    const role = (user as any).roleName || (user as any).role || 'student';
    return roles.includes(role as UserRole);
  };

  const updateCurrentUserState = (updatedUser: AuthUserResponse) => {
    // normalize incoming update
    const normalized: any = {
      id: String((updatedUser as any).id),
      firstName: (updatedUser as any).firstName || (updatedUser as any).fullName?.split(' ')[0] || '',
      lastName: (updatedUser as any).lastName || (updatedUser as any).fullName?.split(' ').slice(1).join(' ') || '',
      email: (updatedUser as any).email,
      age: (updatedUser as any).age,
      roleName: (updatedUser as any).roleName || (updatedUser as any).role,
    };
    setUser(normalized as AuthUserResponse);
    localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(normalized));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!token,
        token,
        loading,
        login,
        register,
        logout,
        hasRole,
        updateCurrentUserState,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
