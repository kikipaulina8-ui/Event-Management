export type AuthUser = {
  email: string;
  name?: string;
  role?: "organizer" | "staff" | "user" | "customer" | "admin";
  token?: string;
};

type AuthSession = {
  user: AuthUser;
  accessToken?: string;
  refreshToken?: string;
  createdAt: number;
};

const STORAGE_KEY = "eventgate_session_v1";

export function readSession(): AuthSession | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthSession;
    if (!parsed?.user?.email) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function writeSession(user: AuthUser) {
  const session: AuthSession = { user, createdAt: Date.now() };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
}

export function clearSession() {
  localStorage.removeItem(STORAGE_KEY);
}
