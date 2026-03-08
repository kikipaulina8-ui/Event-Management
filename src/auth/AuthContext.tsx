import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

// 1. Import tipe data
import type { AuthUser } from "./authStore";
// 2. Import fungsi-fungsi dari authStore (INI YANG MEMBUAT ERROR MERAH HILANG)
import { readSession, writeSession, clearSession } from "./authStore";

type AuthContextValue = {
  user: AuthUser | null;
  signIn: (user: AuthUser) => void;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<AuthUser | null>(
    () => readSession()?.user ?? null,
  );

  const signIn = useCallback((u: AuthUser) => {
    writeSession(u);
    setUser(u);
  }, []);

  const signOut = useCallback(() => {
    clearSession();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, signIn, signOut }),
    [user, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}