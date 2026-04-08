import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { AuthUser } from './authStore';
import { readSession, writeSession, clearSession } from './authStore';
import api from '../api/axiosClient';

type AuthContextValue = {
  user: AuthUser | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (data: Record<string, unknown>) => Promise<void>;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(() => readSession()?.user ?? null);

  const signIn = useCallback(async (email: string, password: string) => {
    try {
      const loginRes = await api.post('/auth/login', { email, password });
      const envelope = loginRes.data as {
        data?: { accessToken?: string; refreshToken?: string };
        meta?: { message?: string };
      };
      const accessToken = envelope?.data?.accessToken;
      if (!accessToken) {
        throw new Error(envelope?.meta?.message || 'No access token received');
      }

      const tempUser: AuthUser = { email, token: accessToken };
      writeSession(tempUser);

      try {
        const profileRes = await api.get('/profile/detail');
        const pen = profileRes.data as { data?: Record<string, unknown> };
        const profile = pen?.data ?? (profileRes.data as Record<string, unknown>);

        const authUser: AuthUser = {
          email: String(profile.email ?? email),
          name: `${String(profile.firstName ?? '')} ${String(profile.lastName ?? '')}`.trim(),
          role: (profile.userRoles as { role?: { name?: string } }[] | undefined)?.[0]?.role
            ?.name as AuthUser['role'],
          token: accessToken,
        };

        writeSession(authUser);
        setUser(authUser);
      } catch {
        const authUser: AuthUser = {
          email,
          name: email.split('@')[0],
          role: 'customer',
          token: accessToken,
        };
        writeSession(authUser);
        setUser(authUser);
      }

      localStorage.setItem('isLoggedIn', 'true');
    } catch (error: unknown) {
      const err = error as {
        response?: { data?: { meta?: { message?: string }; message?: string } };
        message?: string;
      };
      const message =
        err.response?.data?.meta?.message ||
        err.response?.data?.message ||
        err.message ||
        'Login failed';
      throw new Error(typeof message === 'string' ? message : 'Login failed');
    }
  }, []);

  const signUp = useCallback(async (data: Record<string, unknown>) => {
    try {
      await api.post('/auth/register', data);
    } catch (error: unknown) {
      const err = error as {
        response?: { data?: { meta?: { message?: unknown }; message?: unknown } };
      };
      const raw =
        err.response?.data?.meta?.message ?? err.response?.data?.message ?? 'Registration failed';
      const msg = typeof raw === 'string' ? raw : JSON.stringify(raw);
      throw new Error(msg);
    }
  }, []);

  const signOut = useCallback(() => {
    clearSession();
    setUser(null);
    localStorage.removeItem('isLoggedIn');
  }, []);

  const value = useMemo(() => ({ user, signIn, signUp, signOut }), [user, signIn, signUp, signOut]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}