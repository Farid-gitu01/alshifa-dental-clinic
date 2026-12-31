import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { useClinicData } from './ClinicDataContext.jsx';

const AUTH_STORAGE_KEY = 'alshifa-portal-auth-v1';
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const { state, recordLoginEvent, addActivity } = useClinicData();

  const [sessionUser, setSessionUser] = useState(() => {
    try {
      const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  // Always resolve against live staffUsers so account deactivation takes effect immediately
  const currentUser = useMemo(() => {
    if (!sessionUser) return null;
    const found = state.staffUsers.find((u) => u.id === sessionUser.id);
    if (!found || found.status !== 'active') return null;
    return {
      id: found.id,
      name: found.name,
      email: found.email,
      role: found.role,
      doctorId: found.doctorId || null,
      assignedDoctorId: found.assignedDoctorId || null,
    };
  }, [sessionUser, state.staffUsers]);

  const login = useCallback(
    (email, password) => {
      const normalizedEmail = String(email || '').trim().toLowerCase();
      const user = state.staffUsers.find(
        (entry) => entry.email.toLowerCase() === normalizedEmail
      );

      if (!user || user.password !== password) {
        recordLoginEvent(normalizedEmail || 'unknown', 'unknown', 'Failed — Invalid Credentials');
        return {
          ok: false,
          error: 'Invalid email or password. Please check your demo credentials and try again.',
        };
      }

      if (user.status !== 'active') {
        recordLoginEvent(user.email, user.role, 'Blocked — Account Inactive');
        return {
          ok: false,
          error: 'This demo account is currently deactivated. Please contact the clinic admin.',
        };
      }

      const publicUser = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        doctorId: user.doctorId || null,
        assignedDoctorId: user.assignedDoctorId || null,
      };

      setSessionUser(publicUser);
      try {
        window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(publicUser));
      } catch {
        // Ignore storage restrictions
      }

      recordLoginEvent(user.email, user.role, 'Success');
      addActivity(user.name, user.role, `Signed in to ${user.role} dashboard.`);

      return { ok: true, user: publicUser };
    },
    [state.staffUsers, recordLoginEvent, addActivity]
  );

  const logout = useCallback(() => {
    if (currentUser) {
      addActivity(currentUser.name, currentUser.role, 'Signed out of management portal.');
    }
    setSessionUser(null);
    try {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // Ignore storage restrictions
    }
  }, [currentUser, addActivity]);

  const value = useMemo(
    () => ({
      currentUser,
      isAuthenticated: Boolean(currentUser),
      login,
      logout,
    }),
    [currentUser, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
